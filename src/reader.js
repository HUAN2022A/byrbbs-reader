let html = document.documentElement;
const enabledKey = 'byr-reader:enabled';
const themeKey = 'byr-reader:theme';
const returnKey = 'byr-reader:return';
const listPages = new Set(['home', 'section', 'board']);

function readPreference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The page still works with in-memory preferences.
  }
}

let enabled = readPreference(enabledKey) !== 'off';
let theme = readPreference(themeKey);
const colorScheme = matchMedia('(prefers-color-scheme: dark)');
let returnPoint = null;
try {
  const saved = JSON.parse(sessionStorage.getItem(returnKey));
  if (saved && typeof saved.list === 'string' && typeof saved.article === 'string' && Number.isFinite(saved.y)) {
    returnPoint = saved;
  }
} catch {
  // Session storage is optional.
}

function saveReturnPoint(value) {
  returnPoint = value;
  try {
    if (value) sessionStorage.setItem(returnKey, JSON.stringify(value));
    else sessionStorage.removeItem(returnKey);
  } catch {
    // Keep the return point for this document when storage is unavailable.
  }
}

function route(url = location) {
  if (url.hash.startsWith('#!')) return '/' + url.hash.slice(2).replace(/^\//, '');
  return url.pathname + url.search;
}

function pageFor(path) {
  const pathname = path.split('?')[0].replace(/\/$/, '');
  if (pathname === '' || pathname === '/index' || pathname === '/default') return 'home';
  if (/^\/section\/[^/]+(?:\/[^/]+)*$/.test(pathname)) return 'section';
  if (/^\/board\/[^/]+(?:\/[^/]+)*$/.test(pathname)) return 'board';
  if (articleId(pathname)) return 'article';
  return '';
}

function articleId(path) {
  return path.match(/^\/article\/([^/?#]+)\/(\d+)(?=[/?#]|$)/)?.[0] || '';
}

let controls;
let toggleButton;
let menuButton;
let themeButton;
let returnLink;
let lastRoute = route();
let activeRoute;
let restoreFrame;
let viewport;

function syncTheme() {
  const dark = theme === 'dark' || (theme !== 'light' && colorScheme.matches);
  html.dataset.byrReaderTheme = dark ? 'dark' : 'light';
  if (themeButton) themeButton.textContent = theme === 'light' ? '浅色' : theme === 'dark' ? '深色' : '跟随系统';
}

function closeMenu() {
  delete html.dataset.byrReaderMenu;
  menuButton?.setAttribute('aria-expanded', 'false');
}

function mountControls() {
  if (!controls) {
    controls = document.createElement('div');
    controls.id = 'byr-reader-controls';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', '浏览版设置');
    const button = (label, onClick) => {
      const element = document.createElement('button');
      element.type = 'button';
      element.textContent = label;
      element.addEventListener('click', onClick);
      return element;
    };
    toggleButton = button('浏览版', () => {
      enabled = !enabled;
      writePreference(enabledKey, enabled ? 'on' : 'off');
      closeMenu();
      refresh();
    });
    themeButton = button('跟随系统', () => {
      theme = theme === 'light' ? 'dark' : theme === 'dark' ? 'auto' : 'light';
      writePreference(themeKey, theme);
      syncTheme();
    });
    themeButton.title = '切换浏览版主题';
    menuButton = button('版面导航', () => {
      if (html.dataset.byrReaderMenu) closeMenu();
      else {
        html.dataset.byrReaderMenu = 'open';
        menuButton.setAttribute('aria-expanded', 'true');
      }
    });
    menuButton.setAttribute('aria-controls', 'menu');
    menuButton.setAttribute('aria-expanded', 'false');
    returnLink = document.createElement('a');
    returnLink.textContent = '← 返回列表';
    // Let the browser handle this hash link before the forum's delegated link handler.
    returnLink.addEventListener('click', (event) => event.stopPropagation());
    controls.append(returnLink, menuButton, themeButton, toggleButton);
    syncTheme();
  }
  if (!controls.isConnected) document.body.append(controls);
}

function findContent(page, main) {
  switch (page) {
    case 'entry': return document.querySelector('#wrap #f_login');
    case 'home': return main?.querySelector('.widget');
    case 'section': return main?.querySelector('.board-list:has(.title_1)');
    case 'board': return main?.querySelector('.board-list:has(.title_9)');
    case 'article': return main?.querySelector('.a-wrap, table.article');
    default: return null;
  }
}

function syncViewport(page) {
  if (!page) {
    viewport?.remove();
    return;
  }
  if (!document.head || document.querySelector('meta[name="viewport"]')) return;
  viewport ||= document.createElement('meta');
  viewport.name = 'viewport';
  viewport.content = 'width=device-width, initial-scale=1';
  document.head.append(viewport);
}

function restoreList(path, content) {
  if (!content || !returnPoint || returnPoint.list !== path || restoreFrame || activeRoute === path) return;
  const saved = returnPoint;
  restoreFrame = requestAnimationFrame(() => {
    restoreFrame = requestAnimationFrame(() => {
      restoreFrame = null;
      if (route() !== path || !content.isConnected || returnPoint !== saved) return;
      window.scrollTo({ top: saved.y, behavior: 'instant' });
      saveReturnPoint(null);
    });
  });
}

function refresh() {
  if (!document.body) return;
  const path = route();
  const routePage = pageFor(path);
  const candidate = routePage === 'home' && !location.hash && document.querySelector('#wrap #f_login') ? 'entry' : routePage;
  const main = document.getElementById('body');
  const content = findContent(candidate, main);
  const page = enabled && content ? candidate : '';
  if (page) html.dataset.byrReaderPage = page;
  else delete html.dataset.byrReaderPage;
  // Keep the controls reachable when classic mode restores the old layout.
  syncViewport(content && candidate);

  if (candidate) {
    mountControls();
    controls.hidden = false;
    toggleButton.setAttribute('aria-pressed', String(enabled));
    const label = enabled ? '浏览版' : '经典版';
    if (toggleButton.textContent !== label) toggleButton.textContent = label;
    themeButton.hidden = !page;
    menuButton.hidden = !page || page === 'entry' || !document.getElementById('menu');
    returnLink.hidden = !(page === 'article' && returnPoint && returnPoint.article === articleId(path));
    if (!returnLink.hidden) returnLink.setAttribute('href', '#!' + returnPoint.list.slice(1));
  } else if (controls) {
    controls.hidden = true;
  }

  if (!page) return;
  if (page === 'entry' || page === 'home') enhanceHome(document.body);
  if (page === 'section' || page === 'board') enhanceLists(main, page);
  if (listPages.has(page)) restoreList(path, content);
  activeRoute = path;
}

function captureArticleLink(event) {
  if (!enabled || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const link = event.target instanceof Element && event.target.closest('#body a[href]');
  const path = route();
  if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self') || !listPages.has(pageFor(path))) return;
  const target = new URL(link.href, location.href);
  const article = target.origin === location.origin && articleId(route(target));
  if (article) saveReturnPoint({ list: path, article, y: Math.max(0, window.scrollY) });
}

function onRouteChange() {
  const path = route();
  if (path !== lastRoute) {
    if (returnPoint && path !== returnPoint.list && articleId(path) !== returnPoint.article) saveReturnPoint(null);
    lastRoute = path;
    closeMenu();
  }
  refresh();
}

function start() {
  html = document.documentElement;
  const style = document.createElement('style');
  style.id = 'byr-reader-style';
  style.textContent = readerCSS;
  (document.head || html).append(style);
  syncTheme();
  refresh();
  new MutationObserver(onRouteChange).observe(html, { childList: true, subtree: true });
}

document.addEventListener('click', captureArticleLink, true);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});
window.addEventListener('hashchange', onRouteChange);
window.addEventListener('pageshow', onRouteChange);
colorScheme.addEventListener('change', syncTheme);
if (html) start();
else {
  const waitForRoot = new MutationObserver(() => {
    if (document.documentElement) {
      waitForRoot.disconnect();
      start();
    }
  });
  waitForRoot.observe(document, { childList: true });
}
