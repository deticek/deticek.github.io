const originals = new WeakMap();
const originalTitle = document.title;
const langBtn = document.getElementById('langToggle');
const themeBtn = document.getElementById('themeToggle');

function textNodes() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      const p = n.parentElement;
      if (!p || p.closest('script, style, .controls')) return NodeFilter.FILTER_REJECT;
      return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });
  const list = [];
  while (walker.nextNode()) list.push(walker.currentNode);
  return list;
}

function setLang(lang) {
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang;
  window.dispatchEvent(new Event('languageChanged'));

  textNodes().forEach((node) => {
    if (!originals.has(node)) originals.set(node, node.nodeValue);

    const orig = originals.get(node);
    const key = orig.replace(/\s+/g, ' ').trim();
    const lead = orig.match(/^\s*/)[0];
    const trail = orig.match(/\s*$/)[0];

    node.nodeValue = lang === 'sl' && SL[key] ? lead + SL[key] + trail : orig;
  });

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    if (!element.dataset.originalHtml) {
      element.dataset.originalHtml = element.innerHTML;
    }

    const key = element.dataset.i18n;

    if (lang === 'sl' && SL[key]) {
      element.innerHTML = SL[key];
    } else {
      element.innerHTML = element.dataset.originalHtml;
    }
  });

  document.title = lang === 'sl' && SL[originalTitle] ? SL[originalTitle] : originalTitle;
  langBtn.textContent = lang === 'sl' ? 'EN' : 'SL';
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('theme', theme);
  themeBtn.textContent = theme === 'dark' ? '☀' : '☾';
  document.querySelector('meta[name="theme-color"]').content =
    theme === 'dark' ? '#1F1E1B' : '#FFFDF4';
}

langBtn.addEventListener('click', () => {
  setLang(document.documentElement.lang === 'sl' ? 'en' : 'sl');
});
themeBtn.addEventListener('click', () => {
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});

setTheme(document.documentElement.dataset.theme);
setLang(localStorage.getItem('lang') || (navigator.language.startsWith('sl') ? 'sl' : 'en'));