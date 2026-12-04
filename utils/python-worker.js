// Module worker that runs Python with Pyodide, loaded from a pinned CDN version on first use.
// Every message in both directions is plain data and carries the request id.
const PYODIDE_VERSION = '314.0.8';
const PYODIDE_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
// Output beyond this is dropped, so a printing loop cannot flood the page
const OUTPUT_LIMIT = 20000;
const FLUSH_SIZE = 2000;
const FLUSH_MS = 60;
// Large libraries: announced while they download and imported before the run time limit starts
const HEAVY = ['numpy', 'pandas', 'matplotlib'];
const FIGURE_LIMIT = 4;
let loading = null;
let restoreBuiltins = null;
let takeFigures = null;
// Known limitation: one interpreter serves every run, so loaded modules keep their state until the worker
// restarts (math.pi = 3, random.seed, a replaced sys.stdout carry over). Program variables and files do not.
// Only builtins are put back, because a replaced builtins.list or builtins.print would break every later run.
function snapshotBuiltins(python) {
    const globals = python.toPy({});
    python.runPython([
        'import builtins',
        // no builtin names inside: any of them may have been replaced when this runs
        'def restore(current=builtins.__dict__, saved=dict(builtins.__dict__)):',
        '    for name in [*current]:',
        '        if name not in saved:',
        '            del current[name]',
        '    current.update(saved)'
    ].join('\n'), { globals });
    const restore = globals.get('restore');
    globals.destroy();
    return restore;
}
function load() {
    if (!loading) {
        loading = import(`${PYODIDE_URL}pyodide.mjs`)
            .then(module => module.loadPyodide({ indexURL: PYODIDE_URL }))
            .then(python => { restoreBuiltins = snapshotBuiltins(python); return python; })
            .catch(error => { loading = null; throw error; });
    }
    return loading;
}
// A worker has no window to draw in: Matplotlib renders off screen and open figures are sent as PNG
function preparePlots(python) {
    if (takeFigures)
        return;
    const globals = python.toPy({});
    python.runPython([
        'import base64, io, os',
        'os.environ["MPLBACKEND"] = "AGG"',
        'import matplotlib',
        'import matplotlib.pyplot as plt',
        'plt.show = lambda *args, **kwargs: None',
        'def take(limit):',
        '    images = []',
        '    try:',
        '        for number in plt.get_fignums()[:limit]:',
        '            buffer = io.BytesIO()',
        '            plt.figure(number).savefig(buffer, format="png", dpi=90, bbox_inches="tight")',
        '            images.append(base64.b64encode(buffer.getvalue()).decode("ascii"))',
        '    finally:',
        '        plt.close("all")',
        '        matplotlib.rcdefaults()',
        '    return images'
    ].join('\n'), { globals });
    takeFigures = globals.get('take');
    globals.destroy();
}
async function loadImports(python, id, code) {
    const finder = python.pyimport('pyodide.code');
    const found = finder.find_imports(code);
    const imports = found.toJs();
    found.destroy();
    finder.destroy();
    const heavy = HEAVY.filter(name => imports.includes(name));
    const missing = heavy.filter(name => !python.loadedPackages[name]);
    if (missing.length)
        postMessage({ id, type: 'packages', names: missing });
    await python.loadPackagesFromImports(code, { messageCallback: () => { }, errorCallback: () => { } });
    if (heavy.includes('matplotlib'))
        preparePlots(python);
    for (const name of heavy)
        python.pyimport(name).destroy();
}
function createOutput(id) {
    const decoders = { stdout: new TextDecoder(), stderr: new TextDecoder() };
    let stream = 'stdout', buffer = '', sent = 0, last = 0, full = false;
    const flush = () => {
        if (!buffer)
            return;
        postMessage({ id, type: 'output', stream, text: buffer });
        buffer = '';
        last = Date.now();
    };
    const add = (name, text) => {
        if (full || !text)
            return;
        if (name !== stream) {
            flush();
            stream = name;
        }
        if (sent + text.length > OUTPUT_LIMIT) {
            buffer += text.slice(0, OUTPUT_LIMIT - sent);
            full = true;
            flush();
            postMessage({ id, type: 'truncated' });
            return;
        }
        sent += text.length;
        buffer += text;
        if (buffer.length > FLUSH_SIZE || (text.includes('\n') && Date.now() - last > FLUSH_MS))
            flush();
    };
    const writer = (name) => ({ write: (bytes) => { add(name, decoders[name].decode(bytes, { stream: true })); return bytes.length; } });
    return { flush, writer };
}
// Every run works in a new, empty directory that holds only the starter files; it is removed afterwards
function prepareDirectory(python, id, files) {
    const directory = `/tmp/run-${id}`;
    python.FS.mkdirTree(directory);
    for (const [name, content] of Object.entries(files || {})) {
        if (/^[\w.-]+$/.test(name) && name !== '.' && name !== '..')
            python.FS.writeFile(`${directory}/${name}`, String(content), { encoding: 'utf8' });
    }
    python.globals.set('_run_directory', directory);
    python.runPython('import os, sys\nos.chdir(_run_directory)\nif "" not in sys.path:\n    sys.path.insert(0, "")');
}
function removeDirectory(python) {
    // modules the program wrote and imported are forgotten with its files
    python.runPython([
        'import os, shutil, sys, importlib',
        'os.chdir("/")',
        'for _name, _module in list(sys.modules.items()):',
        '    if str(getattr(_module, "__file__", "") or "").startswith(_run_directory):',
        '        del sys.modules[_name]',
        'shutil.rmtree(_run_directory, ignore_errors=True)',
        'importlib.invalidate_caches()'
    ].join('\n'));
}
async function run({ id, code, stdin, files }) {
    let python;
    try {
        postMessage({ id, type: 'loading' });
        python = await load();
        await loadImports(python, id, code);
    }
    catch (error) {
        postMessage({ id, type: 'load-error', message: String((error && error.message) || error) });
        return;
    }
    const output = createOutput(id);
    const lines = Array.isArray(stdin) ? stdin.map(String) : [];
    python.setStdout(output.writer('stdout'));
    python.setStderr(output.writer('stderr'));
    python.setStdin({
        stdin: () => {
            if (!lines.length)
                return null;
            const line = lines.shift();
            // shown to the reader only; checks compare what the program itself printed
            output.flush();
            postMessage({ id, type: 'echo', text: `${line}\n` });
            return line;
        }
    });
    prepareDirectory(python, id, files);
    postMessage({ id, type: 'running' });
    const globals = python.toPy({ __name__: '__main__' });
    let error = '';
    try {
        // run synchronously: inside a coroutine StopIteration would be reported as a RuntimeError
        python.runPython(code, { globals });
    }
    catch (failure) {
        error = String((failure && failure.message) || failure);
    }
    // first of all: the steps below are Python code that needs the builtins
    restoreBuiltins();
    if (takeFigures) {
        // drawing the images gets its own time limit
        postMessage({ id, type: 'running' });
        try {
            const figures = takeFigures(FIGURE_LIMIT);
            for (const data of figures.toJs())
                postMessage({ id, type: 'image', data });
            figures.destroy();
        }
        catch (failure) {
            error = error || String((failure && failure.message) || failure);
        }
    }
    try {
        python.runPython('import sys\nsys.stdout.flush()\nsys.stderr.flush()');
    }
    catch (ignored) { /* the program may have replaced the streams */ }
    globals.destroy();
    try {
        removeDirectory(python);
    }
    catch (ignored) { /* the next run gets a new directory anyway */ }
    output.flush();
    postMessage({ id, type: 'done', error });
}
self.onmessage = (event) => {
    const message = event.data || {};
    if (message.type === 'run')
        run(message);
    if (message.type === 'load')
        load().catch(() => { });
};
export {};
