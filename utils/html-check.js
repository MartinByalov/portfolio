// Practice checks for HTML/CSS: a script added after the learner's code reports back from the sandboxed preview.
// Each check is { label, hint, selector, ...conditions }; every condition given has to hold:
//  - exists: false (the element must be absent), text, equals, style: { property: value },
//    includes: { property: part of the computed value };
//  - size: { width } is the rendered width in px; tracks: [1, 2] are the relative widths of the grid columns,
//    minTracks: n asks for at least n columns;
//  - rule: ".card:hover" asks for a style rule with that selector; doctype: true for a <!DOCTYPE>.
// Before looking, "fill": { selector: value } types into fields, "root": { "--name": value } sets variables on
// the root element and "click" clicks an element. Checks run in order in one document, so these add up.
// "width": n runs the check with the preview n px wide (media queries); each width is a fresh document.
//
// Authoring rules for HTML/CSS checks in lesson JSON:
//  - style checks use longhand properties (row-gap and column-gap, not gap; border-top-width, not border),
//    because the way browsers write shorthand values is unreliable;
//  - every check has a Bulgarian hint that points to the idea, not to the answer.
export const CHECK_LIMIT_MS = 4000;
// Runs inside the preview frame. It is sent there as text, so it must not use anything declared outside it.
function probe(nonce, checks) {
    const same = (element, property, expected) => {
        const actual = getComputedStyle(element).getPropertyValue(property).trim();
        if (actual === expected)
            return true;
        // let the browser write the expected value the same way, for example colours as rgb()
        const sample = document.createElement('div');
        sample.style.setProperty(property, expected);
        document.body.appendChild(sample);
        const normal = getComputedStyle(sample).getPropertyValue(property).trim();
        sample.remove();
        return actual === normal;
    };
    const hasRule = (rules, selector) => Array.from(rules || []).some((rule) => (rule.selectorText && rule.selectorText.split(',').map((part) => part.trim()).includes(selector)) || hasRule(rule.cssRules, selector));
    const columns = (element) => {
        const style = getComputedStyle(element);
        return style.display.includes('grid') ? style.gridTemplateColumns.split(/\s+/).map(parseFloat) : [];
    };
    const test = (check) => {
        try {
            Object.entries(check.fill || {}).forEach(([selector, value]) => {
                const field = document.querySelector(selector);
                if (!field)
                    return;
                field.value = value;
                field.dispatchEvent(new Event('input', { bubbles: true }));
            });
            Object.entries(check.root || {}).forEach(([name, value]) => document.documentElement.style.setProperty(name, value));
            if (check.click)
                document.querySelector(check.click)?.click();
            if (check.doctype && !document.doctype)
                return false;
            if (check.rule && !Array.from(document.styleSheets).some(sheet => hasRule(sheet.cssRules, check.rule)))
                return false;
            const element = document.querySelector(check.selector);
            if (check.exists === false)
                return !element;
            if (!element)
                return false;
            if (check.text !== undefined && !element.textContent.includes(check.text))
                return false;
            // "equals" is the whole trimmed text, or any one of a list of accepted texts
            if (check.equals !== undefined && ![].concat(check.equals).includes(element.textContent.trim()))
                return false;
            if (check.size && Math.abs(element.getBoundingClientRect().width - check.size.width) > 1)
                return false;
            if (check.minTracks && columns(element).length < check.minTracks)
                return false;
            if (check.tracks) {
                const widths = columns(element);
                const unit = widths[0] / check.tracks[0];
                if (widths.length !== check.tracks.length || !widths.every((w, i) => Math.abs(w / check.tracks[i] - unit) <= unit * 0.03))
                    return false;
            }
            if (!Object.entries(check.includes || {}).every(([property, part]) => getComputedStyle(element).getPropertyValue(property).includes(part)))
                return false;
            return Object.entries(check.style || {}).every(([property, value]) => same(element, property, String(value)));
        }
        catch (error) {
            return false;
        }
    };
    setTimeout(() => parent.postMessage({ type: 'course-check', nonce, results: checks.map(test) }, '*'), 150);
}
export function checkerScript(nonce, checks) {
    const data = JSON.stringify(checks).replace(/</g, '\\u003c');
    return `<script>(${probe.toString()})(${JSON.stringify(nonce)}, ${data});</scr` + 'ipt>';
}
// Resolves with an array of booleans, or null when the frame does not answer in time
export function runHtmlChecks(frame, documentText, checks) {
    const nonce = Array.from(crypto.getRandomValues(new Uint32Array(3)), n => n.toString(36)).join('-');
    return new Promise(resolve => {
        const finish = (results) => {
            clearTimeout(timer);
            window.removeEventListener('message', receive);
            resolve(results);
        };
        const receive = (event) => {
            const data = event.data;
            if (event.source !== frame.contentWindow || !data || data.type !== 'course-check' || data.nonce !== nonce)
                return;
            finish(Array.isArray(data.results) && data.results.length === checks.length ? data.results.map((r) => r === true) : null);
        };
        const timer = setTimeout(() => finish(null), CHECK_LIMIT_MS);
        window.addEventListener('message', receive);
        frame.srcdoc = documentText + checkerScript(nonce, checks);
    });
}
