const runner = document.getElementById('compiler-frame');
const frameWrap = document.getElementById('compiler-frame-wrap');
const runButton = document.getElementById('run-button');
const workspace = document.getElementById('compiler-workspace');
const sidebar = document.getElementById('oc-sidebar');
const explorerTree = document.getElementById('explorer-tree');
const focusSink = document.getElementById('oc-focus-sink');
const allGuards = Array.from(document.querySelectorAll('.oc-guard'));
const terminalGuards = Array.from(document.querySelectorAll('.oc-guard[data-term-guard]'));
const filesPanel = document.getElementById('panel-files');
const searchPanel = document.getElementById('panel-search');
const searchField = document.getElementById('search-field');
const replaceField = document.getElementById('replace-field');
const searchInput = document.getElementById('explorer-search-input');
const replaceInput = document.getElementById('explorer-replace-input');
const toggleReplaceBtn = document.getElementById('toggle-replace-btn');
const matchCaseBtn = document.getElementById('search-match-case');
const wholeWordBtn = document.getElementById('search-whole-word');
const useRegexBtn = document.getElementById('search-use-regex');
const replaceAllBtn = document.getElementById('search-replace-all');
const collapseAllBtn = document.getElementById('search-collapse-all');
const searchSummary = document.getElementById('search-summary');
const searchResults = document.getElementById('search-results');
const newFileButton = document.getElementById('new-file-button');
const newFolderButton = document.getElementById('new-folder-button');
const moreButton = document.getElementById('explorer-more-button');
const moreMenu = document.getElementById('explorer-more-menu');

const workspaceTree = [
  {
    name: 'Java',
    language: 'java',
    children: [
      {
        name: 'Algorithms',
        children: [
          { name: 'BinarySearch', files: [{ name: 'Main.java', path: 'examples/Java/Algorithms/BinarySearch/Main.java' }] },
          { name: 'BubbleSort', files: [{ name: 'Main.java', path: 'examples/Java/Algorithms/BubbleSort/Main.java' }] },
          { name: 'InsertionSort', files: [{ name: 'Main.java', path: 'examples/Java/Algorithms/InsertionSort/Main.java' }] },
          { name: 'MergeSort', files: [{ name: 'Main.java', path: 'examples/Java/Algorithms/MergeSort/Main.java' }] },
          { name: 'QuickSort', files: [{ name: 'Main.java', path: 'examples/Java/Algorithms/QuickSort/Main.java' }] },
          { name: 'Recursion', files: [{ name: 'RecursionExample.java', path: 'examples/Java/Algorithms/Recursion/RecursionExample.java' }] },
          { name: 'SelectionSort', files: [{ name: 'Main.java', path: 'examples/Java/Algorithms/SelectionSort/Main.java' }] }
        ]
      },
      {
        name: 'DataStructures',
        children: [
          { name: 'Array', files: [{ name: 'ArrayExample.java', path: 'examples/Java/DataStructures/Array/ArrayExample.java' }] },
          {
            name: 'DoublyLinkedList',
            files: [
              { name: 'Main.java', path: 'examples/Java/DataStructures/DoublyLinkedList/Main.java' },
              { name: 'DoublyLinkedList.java', path: 'examples/Java/DataStructures/DoublyLinkedList/DoublyLinkedList.java' }
            ]
          },
          {
            name: 'Graph',
            files: [
              { name: 'Main.java', path: 'examples/Java/DataStructures/Graph/Main.java' },
              { name: 'Graph.java', path: 'examples/Java/DataStructures/Graph/Graph.java' }
            ]
          },
          { name: 'Queue', files: [{ name: 'QueueExample.java', path: 'examples/Java/DataStructures/Queue/QueueExample.java' }] },
          {
            name: 'SinglyLinkedList',
            files: [
              { name: 'Main.java', path: 'examples/Java/DataStructures/SinglyLinkedList/Main.java' },
              { name: 'SinglyLinkedList.java', path: 'examples/Java/DataStructures/SinglyLinkedList/SinglyLinkedList.java' }
            ]
          },
          {
            name: 'Stack',
            files: [
              { name: 'Main.java', path: 'examples/Java/DataStructures/Stack/Main.java' },
              { name: 'Stack.java', path: 'examples/Java/DataStructures/Stack/Stack.java' },
              { name: 'Node.java', path: 'examples/Java/DataStructures/Stack/Node.java' }
            ]
          },
          {
            name: 'Tree',
            files: [
              { name: 'Main.java', path: 'examples/Java/DataStructures/Tree/Main.java' },
              { name: 'BinarySearchTree.java', path: 'examples/Java/DataStructures/Tree/BinarySearchTree.java' }
            ]
          },
          {
            name: 'adjacencyMatrix',
            files: [
              { name: 'Main.java', path: 'examples/Java/DataStructures/adjacencyMatrix/Main.java' },
              { name: 'Graph.java', path: 'examples/Java/DataStructures/adjacencyMatrix/Graph.java' }
            ]
          },
          {
            name: 'incidentMatrix',
            files: [
              { name: 'Main.java', path: 'examples/Java/DataStructures/incidentMatrix/Main.java' },
              { name: 'Graph.java', path: 'examples/Java/DataStructures/incidentMatrix/Graph.java' }
            ]
          }
        ]
      },
      {
        name: 'Other',
        children: [
          {
            name: 'Reservation',
            files: [
              { name: 'Main.java', path: 'examples/Java/Other/Reservation/Main.java' },
              { name: 'HotelRoom.java', path: 'examples/Java/Other/Reservation/HotelRoom.java' }
            ]
          },
          {
            name: 'Toto',
            files: [
              { name: 'Main.java', path: 'examples/Java/Other/Toto/Main.java' },
              { name: 'TotoGenerator.java', path: 'examples/Java/Other/Toto/TotoGenerator.java' },
              { name: 'Toto_5_35.java', path: 'examples/Java/Other/Toto/Toto_5_35.java' }
            ]
          },
          { name: 'arraysymmetry', stdin: '5\n1\n2\n3\n2\n1\n', files: [{ name: 'ArraySymmetry.java', path: 'examples/Java/Other/arraysymmetry/ArraySymmetry.java' }] },
          { name: 'broenka', stdin: '5\n3\n', files: [{ name: 'Broenka.java', path: 'examples/Java/Other/broenka/Broenka.java' }] },
          { name: 'comparablecomparator', files: [{ name: 'Person.java', path: 'examples/Java/Other/comparablecomparator/Person.java' }] },
          {
            name: 'eightqueens',
            files: [
              { name: 'Solution.java', path: 'examples/Java/Other/eightqueens/Solution.java' },
              { name: 'EightQueens.java', path: 'examples/Java/Other/eightqueens/EightQueens.java' }
            ]
          },
          { name: 'factorial', files: [{ name: 'Factorial.java', path: 'examples/Java/Other/factorial/Factorial.java' }] },
          { name: 'fibonacci', files: [{ name: 'Fibonacci.java', path: 'examples/Java/Other/fibonacci/Fibonacci.java' }] },
          { name: 'maxsubmatrix', files: [{ name: 'MaxSubmatrix.java', path: 'examples/Java/Other/maxsubmatrix/MaxSubmatrix.java' }] },
          { name: 'pascalstriangle', files: [{ name: 'PascalsTriangle.java', path: 'examples/Java/Other/pascalstriangle/PascalsTriangle.java' }] },
          { name: 'primenumber', stdin: '7\n', files: [{ name: 'PrimeNumber.java', path: 'examples/Java/Other/primenumber/PrimeNumber.java' }] },
          { name: 'printmatrix', files: [{ name: 'PrintMatrix.java', path: 'examples/Java/Other/printmatrix/PrintMatrix.java' }] },
          { name: 'reversearray', files: [{ name: 'ReverseArray.java', path: 'examples/Java/Other/reversearray/ReverseArray.java' }] },
          { name: 'towerofhanoi', files: [{ name: 'TowerOfHanoi.java', path: 'examples/Java/Other/towerofhanoi/TowerOfHanoi.java' }] }
        ]
      },
      {
        name: 'Strings',
        children: [
          { name: 'character', files: [{ name: 'CharacterExample.java', path: 'examples/Java/Strings/character/CharacterExample.java' }] },
          { name: 'formatter', files: [{ name: 'FormatterExample.java', path: 'examples/Java/Strings/formatter/FormatterExample.java' }] },
          { name: 'simpledateformat', files: [{ name: 'SimpleDateFormatExample.java', path: 'examples/Java/Strings/simpledateformat/SimpleDateFormatExample.java' }] },
          { name: 'stringbuilder', files: [{ name: 'StringBuilderSample.java', path: 'examples/Java/Strings/stringbuilder/StringBuilderSample.java' }] },
          { name: 'stringtokenizer', files: [{ name: 'StringTokenizerExample.java', path: 'examples/Java/Strings/stringtokenizer/StringTokenizerExample.java' }] },
          { name: 'trim', files: [{ name: 'TrimExample.java', path: 'examples/Java/Strings/trim/TrimExample.java' }] }
        ]
      }
    ]
  },
  {
    name: 'C#',
    language: 'csharp',
    children: [
      { name: 'Array', files: [{ name: 'Array.cs', path: 'examples/C%23/Array/Array.cs' }] },
      { name: 'DiscountCheck', files: [{ name: 'Program.cs', path: 'examples/C%23/DiscountCheck/Program.cs' }] },
      { name: 'GrossMargin', files: [{ name: 'GrossMargin.cs', path: 'examples/C%23/GrossMargin/GrossMargin.cs' }] },
      { name: 'InventoryUpdate', files: [{ name: 'InventoryUpdate.cs', path: 'examples/C%23/InventoryUpdate/InventoryUpdate.cs' }] },
      { name: 'ProductData', files: [{ name: 'ProductData.cs', path: 'examples/C%23/ProductData/ProductData.cs' }] },
      { name: 'ProductPriceSort', files: [{ name: 'ProductPriceSort.cs', path: 'examples/C%23/ProductPriceSort/ProductPriceSort.cs' }] },
      { name: 'Recursion', files: [{ name: 'Program.cs', path: 'examples/C%23/Recursion/Program.cs' }] },
      { name: 'VATCalc', files: [{ name: 'VATCalc.cs', path: 'examples/C%23/VATCalc/VATCalc.cs' }] },
      {
        name: 'Tasks',
        children: [
          { name: '01_RectangleArea', stdin: '5\n3\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/01_RectangleArea/Program.cs' }] },
          { name: '02_EvenOrOdd', stdin: '8\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/02_EvenOrOdd/Program.cs' }] },
          { name: '03_MaxOfThree', stdin: '4\n9\n2\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/03_MaxOfThree/Program.cs' }] },
          { name: '04_SumOfNNumbers', stdin: '3\n10\n20\n30\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/04_SumOfNNumbers/Program.cs' }] },
          { name: '05_MultiplicationTable', stdin: '5\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/05_MultiplicationTable/Program.cs' }] },
          { name: '06_AverageGrade', stdin: '3\n5\n6\n4\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/06_AverageGrade/Program.cs' }] },
          { name: '07_TemperatureConverter', stdin: '1\n100\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/07_TemperatureConverter/Program.cs' }] },
          { name: '08_DigitCount', stdin: '12345\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/08_DigitCount/Program.cs' }] },
          { name: '09_PrimesUpToN', stdin: '10\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/09_PrimesUpToN/Program.cs' }] },
          { name: '10_VATCalculation', stdin: '100\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/10_VATCalculation/Program.cs' }] },
          { name: '11_MinInArray', stdin: '3\n9\n2\n7\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/11_MinInArray/Program.cs' }] },
          { name: '12_CountBySign', stdin: '4\n5\n-2\n0\n3\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/12_CountBySign/Program.cs' }] },
          { name: '13_Factorial', stdin: '5\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/13_Factorial/Program.cs' }] },
          { name: '14_BankAccount', stdin: '100\n1\n50\n2\n30\n3\n4\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/14_BankAccount/Program.cs' }] },
          { name: '15_SortThreeNumbers', stdin: '9\n2\n5\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/15_SortThreeNumbers/Program.cs' }] },
          { name: '16_SalaryWithBonus', stdin: '1000\n6\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/16_SalaryWithBonus/Program.cs' }] },
          { name: '17_PasswordValidation', stdin: 'pass1234\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/17_PasswordValidation/Program.cs' }] },
          { name: '18_SalesStatistics', stdin: '3\n10\n30\n20\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/18_SalesStatistics/Program.cs' }] },
          { name: '19_FizzBuzz', stdin: '15\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/19_FizzBuzz/Program.cs' }] },
          { name: '20_SumEvenArray', stdin: '1\n2\n3\n4\n5\n6\n7\n8\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/20_SumEvenArray/Program.cs' }] },
          { name: '21_CountOccurrences', stdin: '1\n2\n3\n2\n4\n2\n5\n6\n7\n8\n2\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/21_CountOccurrences/Program.cs' }] },
          { name: '22_ElectricityBill', stdin: '100\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/22_ElectricityBill/Program.cs' }] },
          { name: '23_ReverseArray', stdin: '4\n1\n2\n3\n4\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/23_ReverseArray/Program.cs' }] },
          { name: '24_MenuCalculator', stdin: '1\n7\n3\n5\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/24_MenuCalculator/Program.cs' }] },
          { name: '25_Fibonacci', stdin: '6\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/25_Fibonacci/Program.cs' }] },
          { name: '26_ShoppingDiscount', stdin: '150\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/26_ShoppingDiscount/Program.cs' }] },
          { name: '27_Matrix3x3Diagonal', stdin: '1\n2\n3\n4\n5\n6\n7\n8\n9\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/27_Matrix3x3Diagonal/Program.cs' }] },
          { name: '28_WordCount', stdin: 'Здравей свят от C#\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/28_WordCount/Program.cs' }] },
          { name: '29_SimpleInterest', stdin: '1000\n5\n2\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/29_SimpleInterest/Program.cs' }] },
          { name: '30_TestStatistics', stdin: '5\n40\n60\n80\n50\n70\n', files: [{ name: 'Program.cs', path: 'examples/C%23/Tasks/30_TestStatistics/Program.cs' }] }
        ]
      }
    ]
  },
  {
    name: 'Python',
    language: 'python',
    children: [
      { name: 'hello_world', files: [{ name: 'main.py', path: 'examples/Python/hello_world/main.py' }] }
    ]
  },
  {
    name: 'Web',
    language: 'html',
    children: [
      {
        name: 'starter_page',
        files: [
          { name: 'index.html', path: 'examples/Web/starter_page/index.html' },
          { name: 'style.css', path: 'examples/Web/starter_page/style.css' },
          { name: 'script.js', path: 'examples/Web/starter_page/script.js' }
        ]
      }
    ]
  }
];

const nodesById = new Map();
const projectsById = new Map();

function indexTree(nodes, parentId = '', inheritedLang = 'java') {
  nodes.forEach((node) => {
    node.id = parentId ? `${parentId}/${node.name}` : node.name;
    node.language = node.language || inheritedLang;
    nodesById.set(node.id, node);
    if (Array.isArray(node.files)) projectsById.set(node.id, node);
    if (Array.isArray(node.children)) indexTree(node.children, node.id, node.language);
  });
}
indexTree(workspaceTree);

/* Размерите на OneCompiler: activity bar = 40px, Explorer = 12% от групата след него. */
const ACTIVITY_WIDTH = 40;
const PANEL_RATIO = 0.12;

/* Seti иконите, които OneCompiler ползва за файловете в Explorer. */
const SETI_ICONS = {
  js: ['\ue051', '#cbcb41'], py: ['\ue07b', '#519aba'], cs: ['\ue01c', '#519aba'],
  html: ['\ue048', '#e37933'], css: ['\ue01d', '#519aba'], json: ['\ue055', '#cbcb41'],
  md: ['\ue060', '#519aba'], txt: ['\ue098', '#d4d7d6']
};
const SETI_DEFAULT = ['\ue023', '#d4d7d6'];

const contents = new Map();
let runnerReady = false;
let activeProject = null;
let activeView = null;
let activeTarget = { nodeId: 'Java/Algorithms/BinarySearch', fileName: 'Main.java' };
let creating = null;
const openKeys = new Set(['Java']);
let searchToken = 0;
let searchTimer = 0;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]
  ));
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function fileIcon(name, size = 20) {
  const extension = name.split('.').pop().toLowerCase();
  if (extension === 'java') {
    return `<span class="oc-file-icon is-label" style="--s:${size}px;color:#cc3e44" aria-hidden="true">J</span>`;
  }
  const [glyph, color] = SETI_ICONS[extension] || SETI_DEFAULT;
  return `<span class="oc-file-icon" style="--s:${size}px;color:${color}" aria-hidden="true">${glyph}</span>`;
}

function indent(depth) {
  return `padding-left:${8 + 16 * depth}px`;
}

function folderRow({ label, depth, attrs }) {
  return `
    <button class="oc-row oc-folder-row" type="button" style="${indent(depth)}" ${attrs}>
      <span class="oc-chevron" aria-hidden="true"><span class="oc-icon codicon codicon-chevron-right"></span></span>
      <span class="oc-icon oc-folder-icon is-closed codicon codicon-folder" aria-hidden="true"></span>
      <span class="oc-icon oc-folder-icon is-open codicon codicon-folder-opened" aria-hidden="true"></span>
      <span class="oc-label">${escapeHtml(label)}</span>
    </button>`;
}

function inlineCreateRow(kind, depth) {
  const isFolder = kind === 'folder';
  return `
    <div class="oc-inline-create" style="${indent(depth)}">
      <span class="codicon codicon-${isFolder ? 'folder' : 'file'}" aria-hidden="true"></span>
      <input id="explorer-create-input" type="text"
             placeholder="${isFolder ? 'folder name' : 'filename.ext'}"
             autocomplete="off" spellcheck="false"
             aria-label="${isFolder ? 'Folder name' : 'File name'}">
    </div>`;
}

function renderNode(node, depth) {
  const isOpen = openKeys.has(node.id);
  const createHere = creating && creating.parentId === node.id;
  const childrenHtml = Array.isArray(node.children)
    ? node.children.map((child) => renderNode(child, depth + 1)).join('')
    : '';
  const filesHtml = Array.isArray(node.files)
    ? node.files.map((file) => `
      <button class="oc-row oc-file" type="button" style="${indent(depth + 1)}"
              data-project-id="${escapeHtml(node.id)}" data-file-name="${escapeHtml(file.name)}">
        ${fileIcon(file.name)}<span class="oc-label">${escapeHtml(file.name)}</span>
      </button>`).join('')
    : '';

  return `
    <div class="oc-folder${isOpen ? ' open' : ''}">
      ${folderRow({ label: node.name, depth, attrs: `data-node-id="${escapeHtml(node.id)}"` })}
      <div class="oc-children">
        ${createHere ? inlineCreateRow(creating.kind, depth + 1) : ''}
        ${childrenHtml}
        ${filesHtml}
      </div>
    </div>`;
}

function renderExplorer() {
  explorerTree.innerHTML = workspaceTree.map((node) => renderNode(node, 0)).join('');
  syncSelectedFile();
  if (creating) bindCreateInput();
}

function syncSelectedFile() {
  explorerTree.querySelectorAll('.oc-file').forEach((button) => {
    const selected = button.dataset.projectId === activeTarget.nodeId &&
      button.dataset.fileName === activeTarget.fileName;
    button.setAttribute('aria-current', String(selected));
  });
}

function bindCreateInput() {
  const input = document.getElementById('explorer-create-input');
  if (!input) return;
  input.focus();

  let done = false;
  const finish = (commit) => {
    if (done) return;
    done = true;
    const raw = input.value.trim();
    const spec = creating;
    creating = null;

    if (commit && raw && spec) {
      const parent = nodesById.get(spec.parentId);
      if (parent && spec.kind === 'folder') {
        parent.children = parent.children || [];
        if (!parent.children.some((c) => c.name === raw)) {
          const newFolder = { name: raw, language: parent.language, files: [] };
          parent.children.push(newFolder);
          indexTree([newFolder], parent.id, parent.language);
          openKeys.add(parent.id);
          openKeys.add(newFolder.id);
          activeTarget = { nodeId: newFolder.id, fileName: null };
        }
      } else if (parent && Array.isArray(parent.files)) {
        const fileName = raw.includes('.') ? raw : `${raw}.txt`;
        if (!parent.files.some((f) => f.name === fileName)) {
          const path = `virtual://${parent.id}/${fileName}`;
          contents.set(path, '');
          parent.files.push({ name: fileName, path });
          openKeys.add(parent.id);
          renderExplorer();
          loadProject(parent, fileName).catch((error) => console.error(error));
          return;
        }
      }
    }
    renderExplorer();
  };

  input.addEventListener('blur', () => finish(true));
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') finish(true);
    if (event.key === 'Escape') finish(false);
  });
}

function findFirstProject(node) {
  if (Array.isArray(node.files)) return node;
  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      const found = findFirstProject(child);
      if (found) return found;
    }
  }
  return null;
}

function startCreate(kind) {
  if (activeView !== 'files') setActiveView('files');
  const current = nodesById.get(activeTarget.nodeId) || workspaceTree[0];
  let targetParent = current;

  if (kind === 'file') {
    if (!Array.isArray(targetParent.files)) {
      targetParent = findFirstProject(targetParent);
      if (!targetParent) {
        current.children = current.children || [];
        targetParent = { name: 'project', language: current.language, files: [] };
        current.children.push(targetParent);
        indexTree([targetParent], current.id, current.language);
      }
    }
  } else if (Array.isArray(targetParent.files) && !Array.isArray(targetParent.children)) {
    const parentId = targetParent.id.split('/').slice(0, -1).join('/');
    targetParent = nodesById.get(parentId) || workspaceTree[0];
  }

  openKeys.add(targetParent.id);
  creating = { kind, parentId: targetParent.id };
  renderExplorer();
}

newFileButton.addEventListener('click', () => startCreate('file'));
newFolderButton.addEventListener('click', () => startCreate('folder'));

explorerTree.addEventListener('click', (event) => {
  const row = event.target.closest('.oc-row');
  if (!row) return;

  if (row.classList.contains('oc-file')) {
    const project = projectsById.get(row.dataset.projectId);
    if (project) selectFile(project, row.dataset.fileName);
    return;
  }

  const nodeId = row.dataset.nodeId;
  const node = nodesById.get(nodeId);
  if (!node) return;

  const isOpen = row.parentElement.classList.toggle('open');
  if (isOpen) openKeys.add(nodeId); else openKeys.delete(nodeId);

  if (Array.isArray(node.files)) {
    activeTarget = { nodeId, fileName: node.files[0]?.name || null };
    if (node.files.length) {
      loadProject(node, node.files[0].name).catch((error) => console.error(error));
    } else {
      syncSelectedFile();
    }
  } else {
    activeTarget = { nodeId, fileName: null };
    syncSelectedFile();
  }
});

async function loadProject(project, selectedFileName) {
  const files = await readFiles(project.files);

  const selectedIndex = files.findIndex((file) => file.name === selectedFileName);
  if (selectedIndex > 0) files.unshift(files.splice(selectedIndex, 1)[0]);
  activeProject = { language: project.language, files, stdin: project.stdin || '' };
  activeTarget = { nodeId: project.id, fileName: selectedFileName };
  syncSelectedFile();
  sendProjectToEditor();
}

async function readFiles(projectFiles) {
  return Promise.all(projectFiles.map(async (file) => {
    if (!contents.has(file.path)) {
      const response = await fetch(file.path);
      if (!response.ok) throw new Error(`Неуспешно зареждане на ${file.path}`);
      contents.set(file.path, await response.text());
    }
    return { name: file.name, content: contents.get(file.path) };
  }));
}

function selectFile(project, fileName) {
  loadProject(project, fileName).catch((error) => console.error(error));
}

function sendProjectToEditor() {
  if (!activeProject) return;
  layoutEditor();
  if (!runnerReady) return;
  runner.contentWindow.postMessage({
    eventType: 'populateCode',
    language: activeProject.language,
    files: activeProject.files,
    stdin: activeProject.stdin || ''
  }, 'https://onecompiler.com');
}

runButton.addEventListener('click', () => {
  if (!runnerReady || !activeProject) return;
  runner.contentWindow.postMessage({ eventType: 'triggerRun' }, 'https://onecompiler.com');
});

/* ---------- Меню с трите точки в Explorer ---------- */
function closeMoreMenu() {
  moreMenu.hidden = true;
  moreButton.setAttribute('aria-expanded', 'false');
}

moreButton.addEventListener('click', (event) => {
  event.stopPropagation();
  const nextOpen = moreMenu.hidden;
  moreMenu.hidden = !nextOpen;
  moreButton.setAttribute('aria-expanded', String(nextOpen));
});

document.addEventListener('click', (event) => {
  if (!moreMenu.hidden && !moreMenu.contains(event.target) && event.target !== moreButton) {
    closeMoreMenu();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (!moreMenu.hidden) closeMoreMenu();
});

moreMenu.addEventListener('click', (event) => {
  const item = event.target.closest('[data-more]');
  if (!item) return;
  const action = item.dataset.more;
  closeMoreMenu();

  if (action === 'download' && activeProject?.files?.length) {
    const file = activeProject.files[0];
    const blob = new Blob([file.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    link.click();
    URL.revokeObjectURL(url);
  } else if (action === 'reset') {
    const project = projectsById.get(activeTarget.nodeId);
    if (project) {
      project.files = project.files.filter((f) => !f.path.startsWith('virtual://'));
      project.files.forEach((f) => contents.delete(f.path));
      renderExplorer();
      loadProject(project, project.files[0]?.name)
        .catch((error) => console.error(error));
    }
  } else if (action === 'clear') {
    sendProjectToEditor();
  }
});

/* ---------- Layout & синхронизация с OneCompiler (избутване на редактора + Terminal) ---------- */
function layoutEditor() {
  const groupWidth = Math.max(0, workspace.clientWidth - ACTIVITY_WIDTH);
  const panelWidth = Math.round(groupWidth * PANEL_RATIO) + 1;
  const contentWidth = activeView ? Math.max(0, groupWidth - panelWidth) : groupWidth;
  const isWeb = activeProject?.language === 'html';
  const outputShare = isWeb ? 0.5 : 0.4;
  const patchRight = Math.round(contentWidth * outputShare) + 1;

  terminalGuards.forEach((el) => { el.hidden = isWeb; });
  if (isWeb) sidebar.classList.remove('term-open');

  workspace.style.setProperty('--oc-panel-width', `${panelWidth}px`);
  workspace.style.setProperty('--oc-patch-right', `${patchRight}px`);
}

let searchFocusTimer = 0;

function setActiveView(view) {
  activeView = view;
  sidebar.hidden = !view;
  workspace.classList.toggle('sidebar-collapsed', !view);
  filesPanel.hidden = view !== 'files';
  searchPanel.hidden = view !== 'search';
  if (view !== 'files') closeMoreMenu();
  layoutEditor();
  clearTimeout(searchFocusTimer);
  if (view === 'search') {
    searchFocusTimer = setTimeout(() => {
      if (activeView === 'search') {
        searchInput.focus({ preventScroll: true });
        searchInput.select();
      }
    }, 220);
  }
}

function reclaimFocus() {
  if (sidebar.contains(document.activeElement)) return;
  if (document.activeElement === runner) runner.blur();
  window.focus();
  focusSink.focus({ preventScroll: true });
}

let activeHole = null;
let rearmTimer = 0;

function scheduleRearm(expectedHole) {
  clearTimeout(rearmTimer);
  rearmTimer = setTimeout(() => {
    if (activeHole === expectedHole && document.activeElement === runner) {
      reclaimFocus();
    }
  }, 220);
}

allGuards.forEach((guard) => {
  const onHover = () => {
    clearTimeout(rearmTimer);
    const hole = guard.dataset.hole;
    if (hole === 'clear') {
      activeHole = null;
    } else {
      activeHole = hole;
      if (document.activeElement === runner || !document.hasFocus()) reclaimFocus();
    }
  };
  guard.addEventListener('pointerenter', onHover);
  guard.addEventListener('pointermove', onHover);
});

const onSidebarHover = () => {
  activeHole = null;
  clearTimeout(rearmTimer);
  if (document.activeElement === runner || !document.hasFocus()) reclaimFocus();
};
sidebar.addEventListener('pointerenter', onSidebarHover);
sidebar.addEventListener('pointermove', onSidebarHover);

window.addEventListener('blur', () => {
  const hole = activeHole;
  setTimeout(() => {
    if (document.activeElement !== runner) return;
    if (hole === 'files') {
      setActiveView(activeView === 'files' ? null : 'files');
      scheduleRearm('files');
    } else if (hole === 'search') {
      setActiveView(activeView === 'search' ? null : 'search');
      scheduleRearm('search');
    } else if (hole === 'terminal') {
      const isNowOpen = sidebar.classList.toggle('term-open');
      /* Когато Terminal се отваря, не крадем фокуса обратно, защото xterm.js извиква term.focus()
         асинхронно (~500ms по-късно) и би предизвикал втори фалшив blur (плюс потребителят може да пише веднага).
         При затваряне xterm се демонтира, така че re-arm е напълно безопасен. */
      if (!isNowOpen) scheduleRearm('terminal');
    }
  }, 0);
});

new ResizeObserver(layoutEditor).observe(workspace);
if (frameWrap) new ResizeObserver(layoutEditor).observe(frameWrap);

/* ---------- Търсене и замяна във файловете (1:1 с OneCompiler Search) ---------- */
const searchState = { matchCase: false, wholeWord: false, useRegex: false, showReplace: false };
const collapsedSearchFiles = new Set();
let lastSearchGroups = [];

const SEARCH_PLACEHOLDER_HTML = `
  <div class="oc-search-placeholder">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.34-4.34"></path>
    </svg>
    <p>Search across all files in this project</p>
  </div>`;

function allExampleFiles() {
  const entries = [];
  for (const project of projectsById.values()) {
    for (const file of project.files) {
      entries.push({ project, file });
    }
  }
  return entries;
}

function buildSearchRegex(query) {
  let source = searchState.useRegex ? query : escapeRegExp(query);
  if (searchState.wholeWord) source = `\\b(?:${source})\\b`;
  return new RegExp(source, searchState.matchCase ? 'g' : 'gi');
}

function syncCollapseAllButton() {
  const hasGroups = lastSearchGroups.length > 0;
  collapseAllBtn.hidden = !hasGroups;
  if (!hasGroups) return;
  const allCollapsed = lastSearchGroups.every((g) => collapsedSearchFiles.has(g.entry.file.path));
  collapseAllBtn.title = allCollapsed ? 'Expand All' : 'Collapse All';
  collapseAllBtn.setAttribute('aria-label', collapseAllBtn.title);
}

async function runSearch() {
  const query = searchInput.value;
  const token = ++searchToken;

  searchField.classList.remove('is-error');
  searchSummary.classList.remove('is-error');

  if (!query) {
    lastSearchGroups = [];
    searchSummary.textContent = '';
    searchResults.innerHTML = SEARCH_PLACEHOLDER_HTML;
    replaceAllBtn.disabled = true;
    syncCollapseAllButton();
    return;
  }

  let regex;
  try {
    regex = buildSearchRegex(query);
  } catch (error) {
    lastSearchGroups = [];
    searchField.classList.add('is-error');
    searchSummary.classList.add('is-error');
    searchSummary.textContent = error.message;
    searchResults.innerHTML = '';
    replaceAllBtn.disabled = true;
    syncCollapseAllButton();
    return;
  }

  const entries = allExampleFiles();
  try {
    await readFiles(entries.map((entry) => entry.file));
  } catch (error) {
    console.error(error);
  }
  if (token !== searchToken) return;

  const groups = [];
  let totalCount = 0;
  const maxMatches = 2000;

  entries.forEach((entry) => {
    const text = contents.get(entry.file.path) || '';
    const fileLines = text.split(/\r?\n/);
    const matches = [];
    for (let i = 0; i < fileLines.length && totalCount < maxMatches; i += 1) {
      const line = fileLines[i];
      regex.lastIndex = 0;
      let match;
      while ((match = regex.exec(line)) !== null && totalCount < maxMatches) {
        matches.push({
          number: i + 1,
          line,
          start: match.index,
          end: match.index + match[0].length
        });
        totalCount += 1;
        if (match[0].length === 0) regex.lastIndex += 1;
      }
    }
    if (matches.length) groups.push({ entry, matches });
  });

  lastSearchGroups = groups;
  replaceAllBtn.disabled = groups.length === 0;
  syncCollapseAllButton();

  if (!groups.length) {
    searchSummary.textContent = 'No results';
    searchResults.innerHTML = '';
    return;
  }

  searchSummary.textContent =
    `${totalCount}${totalCount >= maxMatches ? '+' : ''} result${totalCount === 1 ? '' : 's'} ` +
    `in ${groups.length} file${groups.length === 1 ? '' : 's'}`;

  searchResults.innerHTML = `<div class="oc-search-list">${groups.map(({ entry, matches }) => {
    const collapsed = collapsedSearchFiles.has(entry.file.path);
    const data = `data-project-id="${escapeHtml(entry.project.id)}" ` +
      `data-file-name="${escapeHtml(entry.file.name)}" data-file-path="${escapeHtml(entry.file.path)}"`;
    return `
      <div class="oc-result-group${collapsed ? ' collapsed' : ''}" data-file-path="${escapeHtml(entry.file.path)}">
        <div class="oc-result-group-head">
          <button class="oc-result-head" type="button" data-toggle-group="${escapeHtml(entry.file.path)}">
            <span class="oc-result-chev" aria-hidden="true"><span class="codicon codicon-chevron-right"></span></span>
            ${fileIcon(entry.file.name, 18)}
            <span class="oc-label">${escapeHtml(entry.file.name)}</span>
          </button>
          <span class="oc-result-count">${matches.length}</span>
        </div>
        <div class="oc-result-lines">
          ${matches.map((m) => {
            const before = escapeHtml(m.line.slice(0, m.start).trimStart());
            const hit = escapeHtml(m.line.slice(m.start, m.end));
            const after = escapeHtml(m.line.slice(m.end));
            return `
              <button class="oc-result-line" type="button" title="Line ${m.number}" ${data}>
                <span class="oc-line-text">${before}<mark>${hit}</mark>${after}</span>
              </button>`;
          }).join('')}
        </div>
      </div>`;
  }).join('')}</div>`;
}

function toggleSearchFlag(key, button) {
  searchState[key] = !searchState[key];
  button.setAttribute('aria-pressed', String(searchState[key]));
  runSearch();
}

toggleReplaceBtn.addEventListener('click', () => {
  searchState.showReplace = !searchState.showReplace;
  toggleReplaceBtn.setAttribute('aria-pressed', String(searchState.showReplace));
  replaceField.hidden = !searchState.showReplace;
  replaceAllBtn.hidden = !searchState.showReplace;
});

matchCaseBtn.addEventListener('click', () => toggleSearchFlag('matchCase', matchCaseBtn));
wholeWordBtn.addEventListener('click', () => toggleSearchFlag('wholeWord', wholeWordBtn));
useRegexBtn.addEventListener('click', () => toggleSearchFlag('useRegex', useRegexBtn));

collapseAllBtn.addEventListener('click', () => {
  const allCollapsed = lastSearchGroups.every((g) => collapsedSearchFiles.has(g.entry.file.path));
  collapsedSearchFiles.clear();
  if (!allCollapsed) lastSearchGroups.forEach((g) => collapsedSearchFiles.add(g.entry.file.path));
  runSearch();
});

replaceAllBtn.addEventListener('click', () => {
  const query = searchInput.value;
  if (!query || !lastSearchGroups.length) return;
  let regex;
  try { regex = buildSearchRegex(query); } catch { return; }
  const replacement = searchState.useRegex ? replaceInput.value : replaceInput.value.replace(/\$/g, '$$$$');
  lastSearchGroups.forEach(({ entry }) => {
    const current = contents.get(entry.file.path) || '';
    contents.set(entry.file.path, current.replace(regex, replacement));
  });
  const activeExample = projectsById.get(activeTarget.nodeId);
  if (activeExample && activeTarget.fileName) {
    loadProject(activeExample, activeTarget.fileName).catch((error) => console.error(error));
  }
  runSearch();
});

searchInput.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => runSearch(), 100);
});

searchInput.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (searchInput.value) {
    searchInput.value = '';
    runSearch();
  }
});

searchResults.addEventListener('click', (event) => {
  const toggleBtn = event.target.closest('[data-toggle-group]');
  if (toggleBtn) {
    const path = toggleBtn.dataset.toggleGroup;
    if (collapsedSearchFiles.has(path)) collapsedSearchFiles.delete(path);
    else collapsedSearchFiles.add(path);
    toggleBtn.closest('.oc-result-group')?.classList.toggle('collapsed');
    syncCollapseAllButton();
    return;
  }
  const button = event.target.closest('[data-file-name]');
  if (!button) return;
  const project = projectsById.get(button.dataset.projectId);
  if (project) selectFile(project, button.dataset.fileName);
});

/* Показваме iframe-а чак след като OneCompiler хидратира .dark темата и потвърди populateCode чрез message,
   за да няма никакво бяло пресвяткване при презареждане. */
let revealDone = false;
let syncRetryTimer = 0;
let revealFallbackTimer = 0;

function revealEditor() {
  if (revealDone) return;
  revealDone = true;
  clearInterval(syncRetryTimer);
  clearTimeout(revealFallbackTimer);
  requestAnimationFrame(() => {
    setTimeout(() => {
      workspace.classList.add('editor-ready');
      reclaimFocus();
    }, 80);
  });
}

window.addEventListener('message', (event) => {
  if (event.origin !== 'https://onecompiler.com') return;
  if (event.data && typeof event.data === 'object' && 'action' in event.data) {
    revealEditor();
  }
});

runner.addEventListener('load', () => {
  runnerReady = true;
  sendProjectToEditor();
  clearInterval(syncRetryTimer);
  syncRetryTimer = setInterval(() => {
    if (revealDone) { clearInterval(syncRetryTimer); return; }
    sendProjectToEditor();
  }, 150);
  clearTimeout(revealFallbackTimer);
  revealFallbackTimer = setTimeout(revealEditor, 2500);
});

renderExplorer();
layoutEditor();
runner.src = runner.dataset.src;
loadProject(projectsById.get('Java/Algorithms/BinarySearch'), 'Main.java')
  .catch((error) => console.error(error));
