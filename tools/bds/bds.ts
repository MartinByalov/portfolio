// BDS 5237:1978 Bulgarian typewriter keyboard trainer

declare const JSZip: any;

(function() {
interface BdsKey {
    id: string;
    base: string;
    shift: string;
}

interface BdsBook {
    title: string;
    file: string;
    chapters?: string[];
}

// BDS 5237:1978 keyboard layout mapping
const BDS_ROWS: BdsKey[][] = [
    [ // Digit row
        { id: 'Digit1', base: '1', shift: '!' }, { id: 'Digit2', base: '2', shift: '?' },
        { id: 'Digit3', base: '3', shift: '+' }, { id: 'Digit4', base: '4', shift: '"' },
        { id: 'Digit5', base: '5', shift: '%' }, { id: 'Digit6', base: '6', shift: '=' },
        { id: 'Digit7', base: '7', shift: ':' }, { id: 'Digit8', base: '8', shift: '/' },
        { id: 'Digit9', base: '9', shift: '_' }, { id: 'Digit0', base: '0', shift: '№' },
        { id: 'Minus', base: '-', shift: 'І' }, { id: 'Equal', base: '.', shift: 'Ѵ' }
    ],
    [ // Top letter row
        { id: 'KeyQ', base: ',', shift: 'Ы' }, { id: 'KeyW', base: 'у', shift: 'У' },
        { id: 'KeyE', base: 'е', shift: 'Е' }, { id: 'KeyR', base: 'и', shift: 'И' },
        { id: 'KeyT', base: 'ш', shift: 'Ш' }, { id: 'KeyY', base: 'щ', shift: 'Щ' },
        { id: 'KeyU', base: 'к', shift: 'К' }, { id: 'KeyI', base: 'с', shift: 'С' },
        { id: 'KeyO', base: 'д', shift: 'Д' }, { id: 'KeyP', base: 'з', shift: 'З' },
        { id: 'BracketLeft', base: 'ц', shift: 'Ц' }, { id: 'BracketRight', base: ';', shift: '§' }
    ],
    [ // Home letter row
        { id: 'KeyA', base: 'ь', shift: 'Ь' }, { id: 'KeyS', base: 'я', shift: 'Я' },
        { id: 'KeyD', base: 'а', shift: 'А' }, { id: 'KeyF', base: 'о', shift: 'О' },
        { id: 'KeyG', base: 'ж', shift: 'Ж' }, { id: 'KeyH', base: 'г', shift: 'Г' },
        { id: 'KeyJ', base: 'т', shift: 'Т' }, { id: 'KeyK', base: 'н', shift: 'Н' },
        { id: 'KeyL', base: 'в', shift: 'В' }, { id: 'Semicolon', base: 'м', shift: 'М' },
        { id: 'Quote', base: 'ч', shift: 'Ч' }
    ],
    [ // Bottom letter row
        { id: 'KeyZ', base: 'ю', shift: 'Ю' }, { id: 'KeyX', base: 'й', shift: 'Й' },
        { id: 'KeyC', base: 'ъ', shift: 'Ъ' }, { id: 'KeyV', base: 'э', shift: 'Э' },
        { id: 'KeyB', base: 'ф', shift: 'Ф' }, { id: 'KeyN', base: 'х', shift: 'Х' },
        { id: 'KeyM', base: 'п', shift: 'П' }, { id: 'Comma', base: 'р', shift: 'Р' },
        { id: 'Period', base: 'л', shift: 'Л' }, { id: 'Slash', base: 'б', shift: 'Б' }
    ]
];

// Finger color column mapping
const FINGERS: Record<number, string[]> = {
    0: ['Digit1', 'KeyQ', 'KeyA', 'KeyZ'],
    1: ['Digit2', 'KeyW', 'KeyS', 'KeyX'],
    2: ['Digit3', 'KeyE', 'KeyD', 'KeyC'],
    3: ['Digit4', 'KeyR', 'KeyF', 'KeyV'],
    4: ['Digit5', 'Digit6', 'KeyT', 'KeyY', 'KeyG', 'KeyH', 'KeyB', 'KeyN'],
    5: ['Digit7', 'KeyU', 'KeyJ', 'KeyM'],
    6: ['Digit8', 'KeyI', 'KeyK', 'Comma'],
    7: ['Digit9', 'KeyO', 'KeyL', 'Period'],
    8: ['Digit0', 'Minus', 'Equal', 'KeyP', 'BracketLeft', 'BracketRight', 'Semicolon', 'Quote', 'Slash']
};
const FINGER_CLASS: Record<number, string> = {
    0: 'pinky', 1: 'ring', 2: 'middle', 3: 'pointer1st', 4: 'pointer2nd',
    5: 'pointer1st', 6: 'middle', 7: 'ring', 8: 'pinky'
};
function fingerOf(id: string) {
    for (const col in FINGERS) if (FINGERS[Number(col)].includes(id)) return FINGER_CLASS[Number(col)];
    return 'pinky';
}

// Character to key code and shift state mapping
const CHAR_MAP: Record<string, { code: string; shift: boolean }> = {};
BDS_ROWS.flat().forEach(k => {
    CHAR_MAP[k.base] = { code: k.id, shift: false };
    CHAR_MAP[k.shift] = { code: k.id, shift: true };
});
CHAR_MAP[' '] = { code: 'Space', shift: false };

// Keyboard layout rendering

// Build keyboard layout rows
const keyboardEl = document.getElementById('keyboard')!;
keyboardEl.innerHTML = '';
const keyEls: Record<string, HTMLElement> = {};
const SPECIAL_KEY_IDS: Record<string, string> = {
    CapsLock: 'caps',
    Tab: 'tab',
    Enter: 'enter',
    Backspace: 'back'
};

function attachKeyEvents(el: HTMLElement, id: string, kObj?: BdsKey) {
    el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        pressKeyVisual(id, false);
        setTimeout(() => releaseKeyVisual(id, false), 220);

        if (!targetText || position >= targetText.length) return;
        const isShift = !!(keyEls.ShiftLeft?.classList.contains('active-pressed') || keyEls.ShiftRight?.classList.contains('active-pressed'));
        let char = '';
        if (id === 'Space') {
            char = ' ';
        } else if (kObj) {
            char = isShift ? kObj.shift : kObj.base;
        } else if (id === 'back') {
            processKeyInput('Backspace', 'Backspace', null, false);
            return;
        }
        processKeyInput(id, char, char, isShift);
    });
}

function li(id: string, cls: string, label: string, kObj?: BdsKey) {
    const el = document.createElement('li');
    el.id = id;
    el.className = cls;
    el.innerHTML = `<span>${label}</span>`;
    keyEls[id] = el;
    attachKeyEvents(el, id, kObj);
    return el;
}

function buildRow(cls: string) {
    const ul = document.createElement('ul');
    ul.className = 'row ' + cls;
    return ul;
}

// Row 0: number keys and backspace
const r0 = buildRow('row-0');
BDS_ROWS[0].forEach(k => r0.appendChild(li(k.id, fingerOf(k.id), k.base, k)));
r0.appendChild(li('back', 'pinky fill-out-key', 'BACK'));
keyboardEl.appendChild(r0);

// Row 1: tab and top letter row
const r1 = buildRow('row-1');
r1.appendChild(li('tab', 'pinky fill-out-key', 'TAB'));
BDS_ROWS[1].forEach(k => r1.appendChild(li(k.id, fingerOf(k.id), k.base.toUpperCase(), k)));
keyboardEl.appendChild(r1);

// Row 2: caps, home row, enter
const r2 = buildRow('row-2');
r2.appendChild(li('caps', 'pinky fill-out-key', 'CAPS'));
BDS_ROWS[2].forEach(k => r2.appendChild(li(k.id, fingerOf(k.id), k.base.toUpperCase(), k)));
r2.appendChild(li('enter', 'pinky fill-out-key', 'ENT'));
keyboardEl.appendChild(r2);

// Row 3: shift and bottom row
const r3 = buildRow('row-3');
r3.appendChild(li('ShiftLeft', 'pinky', 'SHIFT'));
BDS_ROWS[3].forEach(k => r3.appendChild(li(k.id, fingerOf(k.id), k.base.toUpperCase(), k)));
r3.appendChild(li('ShiftRight', 'pinky', 'SHIFT'));
keyboardEl.appendChild(r3);

// Row 4: spacebar
const r4 = buildRow('row-4');
r4.appendChild(li('Space', 'pinky', 'SPACE'));
keyboardEl.appendChild(r4);

// Typing practice logic
const storyParagraph = document.getElementById('storyParagraph')!;
const storyTextArea = document.getElementById('storyTextArea') as HTMLTextAreaElement;
const bookSelect = document.getElementById('bookSelect') as HTMLSelectElement;
const statProgress = document.getElementById('statProgress')!;
const statWrong = document.getElementById('statWrong')!;
const statAccuracy = document.getElementById('statAccuracy')!;

const BUILTIN_BOOKS: BdsBook[] = [
    {
        title: "Иван Вазов - Под игото",
        file: "builtin-1",
        chapters: [
            "Тая прохладна майска вечер чорбаджи Марко вечеряше с челядта си на двора. Господарят на къщата беше около петдесетгодишен мъж, с черно строго лице и с живи очи.",
            "Той обичаше реда и трудолюбието. Децата слушаха всяка негова дума със страхопочитание и уважение. На трапезата цареше мир и сговор."
        ]
    },
    {
        title: "Антоан дьо Сент-Екзюпери - Малкият принц",
        file: "builtin-2",
        chapters: [
            "Всички възрастни хора са били най-напред деца, но малцина от тях си спомнят това. Истински се вижда само със сърцето. Същественото е невидимо за очите.",
            "Ако някой обича едно цвете, което съществува само в един екземпляр сред милиони и милиони звезди, това му стига, за да бъде щастлив, когато ги гледа."
        ]
    },
    {
        title: "Астрид Линдгрен - Пипи Дългото чорапче",
        file: "builtin-3",
        chapters: [
            "В края на малкото градинско градче имаше една запустяла градина. В градината стоеше една стара къща, а в къщата живееше Пипи Дългото чорапче с маймунката си.",
            "Пипи беше най-силното момиче на света. Тя можеше да вдигне цял кон на ръце, ако пожелае, и никой не можеше да я уплаши."
        ]
    }
];

let targetText = '';   // Target text to type
let position = 0;      // Current typed position
let wrongCharacters = 0;
let totalKeystrokes = 0;
let books: BdsBook[] = [...BUILTIN_BOOKS]; // Initialize with built-in books

// Map physical keycodes to BDS characters
const CODE_TO_BDS: Record<string, { base: string; shift: string }> = {};
BDS_ROWS.flat().forEach(k => {
    CODE_TO_BDS[k.id] = { base: k.base, shift: k.shift };
});
CODE_TO_BDS['Space'] = { base: ' ', shift: ' ' };

function clearSelection() {
    document.querySelectorAll('.keyboard .selected').forEach(el => el.classList.remove('selected'));
}

function escapeHtml(s: string) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderTarget() {
    if (!targetText) {
        storyParagraph.textContent = 'Няма зареден текст.';
        return;
    }
    const typed = escapeHtml(targetText.slice(0, position));
    const current = position < targetText.length ? escapeHtml(targetText[position]) : '';
    const remaining = position + 1 < targetText.length ? escapeHtml(targetText.slice(position + 1)) : '';

    const currentHtml = current === ' '
        ? `<span class="current-char space-char" title="Интервал (Space)">␣</span>`
        : (current ? `<span class="current-char">${current}</span>` : '');

    storyParagraph.innerHTML =
        `<span class="typed-text">${typed}</span>${currentHtml}<span class="remaining-text">${remaining}</span>`;
}

function updateStats() {
    const total = targetText.length || 1;
    statProgress.textContent = Math.round((position / total) * 100) + '%';
    statWrong.textContent = String(wrongCharacters);
    statAccuracy.textContent = totalKeystrokes
        ? Math.max(0, Math.round(100 - (wrongCharacters / totalKeystrokes) * 100)) + '%'
        : '100%';
}

// Animate next expected key character
function showNextKey() {
    clearSelection();
    if (position >= targetText.length) return;
    const ch = targetText[position];
    const map = CHAR_MAP[ch] || CHAR_MAP[ch.toLowerCase()];
    if (!map) return;

    const el = keyEls[map.code];
    if (el) {
        el.classList.add('selected');
        el.classList.add('hit');
        el.addEventListener('animationend', () => el.classList.remove('hit'), { once: true });
    }
    if (map.shift) {
        keyEls.ShiftLeft?.classList.add('selected');
        keyEls.ShiftRight?.classList.add('selected');
    }
}

function pressKeyVisual(code: string, isShift: boolean) {
    const pressed = keyEls[code] || keyEls[SPECIAL_KEY_IDS[code]];
    if (pressed) {
        pressed.classList.add('hit');
        pressed.classList.add('active-pressed');
        setTimeout(() => pressed.classList.remove('hit'), 220);
    }
    if (isShift || code === 'ShiftLeft' || code === 'ShiftRight') {
        keyEls.ShiftLeft?.classList.add('active-pressed');
        keyEls.ShiftRight?.classList.add('active-pressed');
    }
}

function releaseKeyVisual(code: string, isShift: boolean) {
    const released = keyEls[code] || keyEls[SPECIAL_KEY_IDS[code]];
    if (released) {
        released.classList.remove('active-pressed');
    }
    if (!isShift && code !== 'ShiftLeft' && code !== 'ShiftRight') {
        keyEls.ShiftLeft?.classList.remove('active-pressed');
        keyEls.ShiftRight?.classList.remove('active-pressed');
    }
}

// Global input handler
function processKeyInput(code: string, key: string, explicitChar: string | null, isShift: boolean) {
    if (!targetText || position >= targetText.length) return;
    if (['Shift', 'Control', 'Alt', 'CapsLock', 'Meta', 'ContextMenu'].includes(key)) return;

    // Backspace: step back one character
    if (key === 'Backspace' || code === 'Backspace') {
        if (position > 0) {
            position--;
            storyTextArea.value = targetText.slice(0, position);
            renderTarget();
            updateStats();
            showNextKey();
        }
        return;
    }

    if (key === 'Tab' || (typeof key === 'string' && key.startsWith('Arrow'))) {
        return;
    }

    const expected = targetText[position];
    const map = CHAR_MAP[expected] || CHAR_MAP[expected.toLowerCase()];

    // Skip characters outside BDS layout
    if (!map) {
        position++;
        storyTextArea.value = targetText.slice(0, position);
        renderTarget();
        updateStats();
        showNextKey();
        return;
    }

    totalKeystrokes++;

    // Determine input character from onscreen key, physical key, or system input
    const bdsChar = CODE_TO_BDS[code] ? (isShift ? CODE_TO_BDS[code].shift : CODE_TO_BDS[code].base) : null;
    const candidate = explicitChar || bdsChar || key;

    const codeMatch = Boolean(map && (code === map.code && !isShift === !map.shift));
    const charMatch = (candidate === expected) || (key === expected) || (bdsChar === expected);

    if (codeMatch || charMatch) {
        position++;
        storyTextArea.value = targetText.slice(0, position);
        storyTextArea.scrollTop = storyTextArea.scrollHeight;
    } else {
        wrongCharacters++;
        const wrongEl = keyEls[code] || keyEls[CHAR_MAP[candidate]?.code];
        if (wrongEl) {
            wrongEl.classList.add('wrong-press');
            setTimeout(() => wrongEl.classList.remove('wrong-press'), 300);
        }
    }

    renderTarget();
    updateStats();

    if (position >= targetText.length) {
        clearSelection();
        storyTextArea.value = targetText +
            `\n\n🎉 Браво! Откъсът е преписан успешно!\nГрешки: ${wrongCharacters} от ${totalKeystrokes} натискания.\nТочност: ${statAccuracy.textContent}.`;
        storyTextArea.scrollTop = storyTextArea.scrollHeight;
        return;
    }
    showNextKey();
}

// Keydown event listener
window.addEventListener('keydown', (event) => {
    // Ignore keydown when book selector is focused
    if (event.target === bookSelect) return;

    // Trigger visual key feedback:
    pressKeyVisual(event.code, event.shiftKey);

    // Prevent default scrolling during typing practice
    if (typeof event.preventDefault === 'function') event.preventDefault();

    processKeyInput(event.code, event.key, null, event.shiftKey);
});

window.addEventListener('keyup', (event) => {
    releaseKeyVisual(event.code, event.shiftKey);
});

storyTextArea.addEventListener('keydown', (event) => {
    // Handled by window listener
    event.stopPropagation();
    pressKeyVisual(event.code, event.shiftKey);
    if (typeof event.preventDefault === 'function') event.preventDefault();
    processKeyInput(event.code, event.key, null, event.shiftKey);
});

// EPUB book loader

// Load a complete page from the selected book
function loadRandomChapter() {
    const book = books.find(b => b.file === bookSelect.value) || books[0];
    if (!book || !book.chapters || !book.chapters.length) {
        targetText = '';
        renderTarget();
        updateStats();
        return;
    }
    const start = Math.floor(Math.random() * book.chapters.length);
    const text = book.chapters[start].replace(/\s+/g, ' ').trim();
    targetText = text;
    const bookCaption = document.getElementById('bookCaption');
    if (bookCaption) bookCaption.textContent = `Страница ${start + 1} от ${book.chapters.length} - ${book.title}`;
    position = 0;
    wrongCharacters = 0;
    totalKeystrokes = 0;
    storyTextArea.value = '';
    renderTarget();
    updateStats();
    showNextKey();
    storyTextArea.focus();
}

// Parse EPUB archive structure
async function readBook(book: BdsBook) {
    if (book.chapters) return;
    book.chapters = [];
    try {
        if (typeof JSZip === 'undefined') throw new Error('JSZip не е зареден (няма интернет връзка).');
        const res = await fetch(book.file);
        if (!res.ok) throw new Error(`Книгата "${book.file}" не е намерена.`);
        const zip = await JSZip.loadAsync(await res.arrayBuffer());

        const containerXml = await zip.file('META-INF/container.xml').async('string');
        const opfPath = new DOMParser().parseFromString(containerXml, 'application/xml')
            .querySelector('rootfile')?.getAttribute('full-path') || '';
        const opfDir = opfPath.includes('/') ? opfPath.slice(0, opfPath.lastIndexOf('/') + 1) : '';
        const opf = new DOMParser().parseFromString(await zip.file(opfPath).async('string'), 'application/xml');

        const manifest: Record<string, string> = {};
        opf.querySelectorAll('manifest > item').forEach(item => {
            const id = item.getAttribute('id');
            const href = item.getAttribute('href');
            if (id && href) manifest[id] = href;
        });
        const chapterFiles: string[] = [];
        opf.querySelectorAll('spine > itemref').forEach(ref => {
            const href = manifest[ref.getAttribute('idref') || ''];
            if (href) chapterFiles.push(opfDir + decodeURIComponent(href));
        });

        for (const p of chapterFiles) {
            const file = zip.file(p) || zip.file(p.replace(/^\//, ''));
            if (!file) continue;
            const html = await file.async('string');
            const doc = new DOMParser().parseFromString(html, 'application/xhtml+xml');
            const text = ((doc.body ? doc.body.textContent : doc.textContent) || '').replace(/\s+/g, ' ').trim();
            // Keep every readable spine item including short title and end pages
            if (text.length > 20) book.chapters.push(text);
        }
    } catch (err) {
        console.error('Грешка при четене на книгата:', err);
    }
}

function populateBookSelect() {
    bookSelect.innerHTML = '';
    books.forEach(b => {
        const opt = document.createElement('option');
        opt.value = b.file;
        opt.textContent = b.title;
        bookSelect.appendChild(opt);
    });
}

async function loadBooks() {
    // 1. Instant launch with built-in texts
    populateBookSelect();
    loadRandomChapter();

    // 2. Async load external books if available
    try {
        const res = await fetch('books/books.json');
        if (res.ok) {
            const external = await res.json();
            books = [...BUILTIN_BOOKS, ...external];
            const currentVal = bookSelect.value;
            populateBookSelect();
            if (currentVal) bookSelect.value = currentVal;
        }
    } catch {
        // Fallback to built-in texts
    }
}

bookSelect.addEventListener('change', async () => {
    const book = books.find(b => b.file === bookSelect.value);
    if (!book) return;
    if (!book.chapters || !book.chapters.length) {
        storyParagraph.textContent = 'Зареждане…';
        await readBook(book);
    }
    loadRandomChapter();
});
document.getElementById('newPageBtn')?.addEventListener('click', loadRandomChapter);

loadBooks();
})();
