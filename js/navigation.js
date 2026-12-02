// Phone tab bar, and the "you are here" marker in the top nav.

const currentPage = location.pathname.split('/').pop() || 'index.html';

document.querySelectorAll('#menu a').forEach((link) => {
  if (link.getAttribute('href') === currentPage) {
    link.setAttribute('aria-current', 'page');
  }
});

// Build the bottom bar from the links already in the header, so the labels
// and URLs stay correct on both the English and the French pages.
const ICONS = {
  'index.html':
    '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  'projects.html':
    '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  'contact.html':
    '<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 20.5l1.6-5A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.5 10h7M8.5 13.5h4.5"/>',
  'experience.html':
    '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2M3 13h18"/>',
  'about.html':
    '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0z"/>',
};

// Left to right. Contact is the round button in the middle.
const TAB_ORDER = [
  'index.html',
  'projects.html',
  'contact.html',
  'experience.html',
  'about.html',
];

const mainNav = document.querySelector('.nav nav');
const menuLinks = document.querySelectorAll('#menu a');

if (mainNav && menuLinks.length) {
  const labels = {};
  menuLinks.forEach((link) => {
    labels[link.getAttribute('href')] = link.textContent.trim();
  });

  const bar = document.createElement('nav');
  bar.className = 'tabbar';
  bar.setAttribute('aria-label', mainNav.getAttribute('aria-label') || 'Main');

  const list = document.createElement('ul');

  TAB_ORDER.forEach((href) => {
    if (!labels[href]) return;

    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = href;
    if (href === 'contact.html') link.className = 'tabbar__main';
    if (href === currentPage) link.setAttribute('aria-current', 'page');

    link.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      ICONS[href] +
      '</svg><span class="tabbar__label"></span>';
    link.querySelector('.tabbar__label').textContent = labels[href];

    item.append(link);
    list.append(item);
  });

  bar.append(list);
  document.body.append(bar);
}
