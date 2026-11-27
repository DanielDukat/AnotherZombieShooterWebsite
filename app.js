/* ── State ── */
let activeId = null;

/* ── DOM refs ── */
const navTree      = document.getElementById('nav-tree');
const searchInput  = document.getElementById('search');
const searchWrap   = document.getElementById('search-wrap');
const searchClear  = document.getElementById('search-clear');
const breadcrumb   = document.getElementById('breadcrumb');
const welcome      = document.getElementById('welcome');
const viewer       = document.getElementById('viewer');
const scriptName   = document.getElementById('script-name');
const scriptPath   = document.getElementById('script-path-badge');
const scriptLines  = document.getElementById('script-lines');
const scriptCat    = document.getElementById('script-category');
const scriptDesc   = document.getElementById('script-description');
const codeBlock    = document.getElementById('code-block');
const codePre      = document.getElementById('code-pre');
const btnCopy      = document.getElementById('btn-copy');

/* ── Build flat lookup ── */
const scriptById = {};
const scriptByCat = {};
SCRIPT_DATA.forEach(cat => {
  cat.scripts.forEach(s => {
    scriptById[s.id] = { ...s, category: cat.name };
    if (!scriptByCat[cat.name]) scriptByCat[cat.name] = [];
    scriptByCat[cat.name].push(s.id);
  });
});

/* ── Render sidebar (default: all categories) ── */
function buildNav(filter = '') {
  navTree.innerHTML = '';
  const q = filter.toLowerCase().trim();

  if (q) {
    // flat search results
    const label = document.createElement('div');
    label.className = 'search-label';
    navTree.appendChild(label);

    const matches = [];
    SCRIPT_DATA.forEach(cat => {
      cat.scripts.forEach(s => {
        if (s.name.toLowerCase().includes(q) || s.path.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)) {
          matches.push({ ...s, category: cat.name });
        }
      });
    });

    label.textContent = `${matches.length} result${matches.length !== 1 ? 's' : ''}`;

    if (matches.length === 0) {
      const el = document.createElement('div');
      el.className = 'no-results';
      el.textContent = 'No scripts found.';
      navTree.appendChild(el);
      return;
    }

    matches.forEach(s => {
      const item = makeScriptItem(s, q);
      navTree.appendChild(item);
    });
    return;
  }

  // Category view
  SCRIPT_DATA.forEach(cat => {
    const header = document.createElement('div');
    header.className = 'cat-header';
    header.innerHTML = `<span class="cat-arrow">▶</span>${escHtml(cat.name)}<span class="cat-count">${cat.scripts.length}</span>`;

    const items = document.createElement('div');
    items.className = 'cat-items';

    cat.scripts.forEach(s => {
      items.appendChild(makeScriptItem(s, ''));
    });

    header.addEventListener('click', () => {
      const open = items.classList.toggle('open');
      header.classList.toggle('open', open);
    });

    navTree.appendChild(header);
    navTree.appendChild(items);
  });
}

function makeScriptItem(s, highlight) {
  const item = document.createElement('div');
  item.className = 'script-item' + (s.id === activeId ? ' active' : '');
  item.dataset.id = s.id;

  const displayName = highlight
    ? escHtml(s.name).replace(new RegExp(`(${escRe(highlight)})`, 'gi'), '<mark>$1</mark>')
    : escHtml(s.name);

  item.innerHTML = `<span class="file-icon">{}</span>${displayName}`;
  item.addEventListener('click', () => openScript(s.id));
  return item;
}

/* ── Open a script ── */
function openScript(id) {
  const s = scriptById[id];
  if (!s) return;
  activeId = id;

  // Update active state in sidebar
  document.querySelectorAll('.script-item').forEach(el => {
    el.classList.toggle('active', el.dataset.id === id);
  });

  // Ensure parent category is open
  const item = navTree.querySelector(`.script-item[data-id="${id}"]`);
  if (item) {
    const siblings = item.parentElement;
    if (siblings && siblings.classList.contains('cat-items')) {
      siblings.classList.add('open');
      siblings.previousElementSibling?.classList.add('open');
    }
  }

  // Breadcrumb
  breadcrumb.innerHTML =
    `<span>${escHtml(s.category)}</span><span class="sep">/</span><span>${escHtml(s.name)}</span>`;

  // Header
  scriptName.textContent = s.name.replace('.cs', '');
  scriptPath.textContent = s.path;
  const lineCount = (s.code.match(/\n/g) || []).length + 1;
  scriptLines.textContent = `${lineCount} lines`;
  scriptCat.textContent = s.category;

  // Description
  scriptDesc.textContent = s.description;

  // Code
  codeBlock.textContent = s.code;
  codeBlock.removeAttribute('data-highlighted');
  if (window.Prism) Prism.highlightElement(codeBlock);

  // Show viewer
  welcome.classList.add('hidden');
  viewer.classList.remove('hidden');

  // Scroll code to top
  codePre.scrollTop = 0;

  // Update URL hash for bookmarking
  history.replaceState(null, '', `#${id}`);
}

/* ── Copy button ── */
btnCopy.addEventListener('click', () => {
  if (!activeId) return;
  const s = scriptById[activeId];
  navigator.clipboard.writeText(s.code).then(() => {
    btnCopy.textContent = 'Copied!';
    btnCopy.classList.add('copied');
    setTimeout(() => { btnCopy.textContent = 'Copy'; btnCopy.classList.remove('copied'); }, 1500);
  });
});

/* ── Search ── */
let searchTimer;
searchInput.addEventListener('input', () => {
  const val = searchInput.value;
  searchWrap.classList.toggle('has-value', val.length > 0);
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => buildNav(val), 180);
});

searchClear.addEventListener('click', () => {
  searchInput.value = '';
  searchWrap.classList.remove('has-value');
  buildNav('');
  searchInput.focus();
});

/* ── Keyboard shortcut: / to focus search ── */
document.addEventListener('keydown', e => {
  if (e.key === '/' && document.activeElement !== searchInput) {
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
  }
  if (e.key === 'Escape' && document.activeElement === searchInput) {
    searchInput.blur();
  }
});

/* ── Helpers ── */
function escHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/* ── Init ── */
buildNav();

// Restore from URL hash
const hash = location.hash.slice(1);
if (hash && scriptById[hash]) {
  // Open the category first, then the script
  openScript(hash);
} else {
  // Open first category by default so sidebar isn't blank
  const firstHeader = navTree.querySelector('.cat-header');
  if (firstHeader) {
    firstHeader.click();
  }
}
