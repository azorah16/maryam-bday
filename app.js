'use strict';
const copy = window.MARYAM_CONTENT;
const paragraphs = document.querySelector('#birthday-paragraphs');
let chapterEvents;
const chapterOrder = ['bulbul', 'billi', 'baby', 'jaan'];
const chapterLabels = {bulbul:'Bulbul', billi:'Moti Billi', baby:'Baby', jaan:'Jaan'};
const themes = {
  bulbul: { caption: 'The Bulbul garden', nickname: 'Meri Bulbul', color: '#f2f6f8' },
  billi: { caption: 'The Moti Billi corner', nickname: 'Meri Moti Billi', color: '#fcf2e8' },
  baby: { caption: 'A little love-note world', nickname: 'Meri Baby', color: '#fff0f4' },
  jaan: { caption: 'The Jaan evening', nickname: 'Meri Jaan', color: '#291e31' }
};
function setTheme(name, animate = true) {
  if (!themes[name]) name = 'bulbul';
  document.documentElement.dataset.theme = name;
  document.querySelector('meta[name="theme-color"]').content = themes[name].color;
  document.querySelectorAll('[data-theme-choice]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.themeChoice === name)));
  document.querySelectorAll('[data-art]').forEach(image => {
    image.src = `${name}.svg`;
    if (animate) {
      image.classList.remove('changing');
      // Restart just the decorative entry animation when changing themes.
      void image.offsetWidth;
      image.classList.add('changing');
    }
  });
  document.querySelectorAll('.theme-caption').forEach(el => { el.textContent = themes[name].caption; });
  const birthdayName = themes[name].nickname.toLowerCase();
  document.querySelectorAll('[data-birthday-name]').forEach(el => { el.textContent = `${birthdayName}!!!`; });
  document.querySelectorAll('[data-birthday-heading]').forEach(el => { el.textContent = `Happy birthday ${birthdayName}!!!`; });
  try { localStorage.setItem('maryam-birthday-theme', name); } catch (_) { /* Theme still works without storage. */ }
  document.querySelectorAll('a[href^="index.html"], a[href^="sorry.html"]').forEach(link => {
    if (link.hasAttribute('data-home') || link.hasAttribute('data-chapter')) return;
    link.href = `${link.getAttribute('href').split('?')[0]}?theme=${name}`;
  });
  if (paragraphs) renderBirthday(name);
  document.querySelectorAll('[data-menu-page]').forEach(link => {
    const current = paragraphs ? link.dataset.menuPage === name : link.dataset.menuPage === 'sorry';
    if (current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (animate) {
    const url = new URL(location.href);
    url.searchParams.set('theme', name);
    history.pushState(null, '', url);
  }
}
function renderBirthday(name) {
  chapterEvents?.abort();
  chapterEvents = new AbortController();
  const options = {signal: chapterEvents.signal};
  document.querySelector('#stack-explanation')?.remove();
  paragraphs.replaceChildren();
  copy.birthdayChapters[name].forEach(text => {
    const p = document.createElement('p');
    const term = 'stack overflow';
    const index = text.indexOf(term);
    if (index < 0) p.textContent = text;
    else {
      p.append(document.createTextNode(text.slice(0, index)));
      const button = document.createElement('button');
      button.className = 'term-button';
      button.textContent = term;
      button.type = 'button';
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-describedby', 'stack-explanation');
      const note = document.createElement('aside');
      note.id = 'stack-explanation';
      note.className = 'term-explanation';
      note.setAttribute('role', 'tooltip');
      note.hidden = true;
      const title = document.createElement('strong');
      title.textContent = 'A little engineer joke';
      const explanation = document.createElement('span');
      explanation.textContent = 'A stack overflow happens when a program uses more call-stack memory than it has available. Here, I mean I have so much to write about you that even my imaginary program would run out of room.';
      note.append(title, explanation);
      document.body.append(note);
      let pinned = false;
      function show(open) { note.hidden = !open; button.setAttribute('aria-expanded', String(open)); }
      button.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') show(true); });
      button.addEventListener('pointerleave', () => { if (!pinned && document.activeElement !== button) show(false); });
      button.addEventListener('focus', () => show(true));
      button.addEventListener('blur', () => { if (!pinned) show(false); });
      button.addEventListener('click', () => { pinned = !pinned; show(pinned); });
      document.addEventListener('click', event => { if (!button.contains(event.target) && !note.contains(event.target)) { pinned = false; show(false); } }, options);
      document.addEventListener('keydown', event => { if (event.key === 'Escape') { pinned = false; show(false); } }, options);
      p.append(button, document.createTextNode(text.slice(index + term.length)));
    }
    paragraphs.append(p);
  });
  const signature = document.querySelector('#signature');
  signature.hidden = name !== 'jaan';
  signature.textContent = name === 'jaan' ? copy.signature : '';
  document.querySelector('#sorry-invitation').hidden = name !== 'jaan';
  const navigation = document.querySelector('#chapter-navigation');
  navigation.replaceChildren();
  const index = chapterOrder.indexOf(name);
  [index - 1, index + 1].forEach((neighbor, side) => {
    if (neighbor < 0 || neighbor >= chapterOrder.length) return;
    const key = chapterOrder[neighbor];
    const link = document.createElement('a');
    link.className = `button ${side === 0 ? 'secondary chapter-back' : 'chapter-forward'}`;
    link.textContent = chapterLabels[key];
    link.href = `index.html?theme=${key}#birthday-letter`;
    link.setAttribute('data-chapter', key);
    navigation.append(link);
  });
}

let savedTheme;
try { savedTheme = localStorage.getItem('maryam-birthday-theme'); } catch (_) {}
setTheme(new URLSearchParams(location.search).get('theme') || savedTheme || 'bulbul', false);
document.querySelectorAll('[data-theme-choice]').forEach(button => button.addEventListener('click', () => setTheme(button.dataset.themeChoice)));
window.addEventListener('popstate', () => setTheme(new URLSearchParams(location.search).get('theme') || 'bulbul', false));
const no = document.querySelector('#nahi');
if (no) {
  const area = document.querySelector('#answer-area');
  const caption = document.querySelector('#no-caption');
  let clicks = 0;
  document.querySelector('[data-question]').textContent = copy.question;
  function moveNo() {
    const maxX = Math.max(0, area.clientWidth - no.offsetWidth - 4);
    const maxY = Math.max(0, area.clientHeight - no.offsetHeight - 4);
    const positions = [[1,.48],[0,1],[1,1],[.36,.48]];
    const [x,y] = positions[(clicks - 1) % positions.length];
    no.style.left = `${Math.round(maxX * x)}px`;
    no.style.top = `${Math.round(maxY * y)}px`;
  }
  no.addEventListener('click', () => {
    caption.textContent = copy.noCaptions[clicks % copy.noCaptions.length] || '';
    clicks += 1;
    moveNo();
  });
  window.addEventListener('resize', () => { if (clicks) moveNo(); });
  document.querySelector('#haan').addEventListener('click', () => {
    document.querySelector('#question-panel').hidden = true;
    document.querySelector('#accepted-title').textContent = copy.acceptedTitle;
    document.querySelector('#accepted-message').textContent = copy.acceptedMessage;
    document.querySelector('#postscript').textContent = copy.postscript;
    document.querySelector('#accepted').hidden = false;
    document.querySelector('#accepted-title').focus({ preventScroll: true });
    document.querySelector('#accepted').scrollIntoView({ block: 'nearest', behavior: 'instant' });
    const confetti = document.querySelector('#confetti');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (let i=0;i<18;i++) {
        const heart = document.createElement('span'); heart.textContent = i % 3 ? '♡' : '✧';
        heart.style.setProperty('--x', `${(i * 5.3) + 2}%`);
        heart.style.setProperty('--delay', `${(i % 5) * .12}s`);
        confetti.append(heart);
      }
      setTimeout(() => confetti.replaceChildren(), 4500);
    }
  });
}

const menu = document.querySelector('#page-menu');
const menuToggle = document.querySelector('.menu-toggle');
menuToggle.addEventListener('click', () => {
  menu.showModal();
  menuToggle.setAttribute('aria-expanded', 'true');
  document.body.classList.add('menu-open');
});
menu.querySelector('.menu-close').addEventListener('click', () => menu.close());
menu.addEventListener('click', event => {
  const bounds = menu.getBoundingClientRect();
  if (event.target === menu && (event.clientX > bounds.right || event.clientY > bounds.bottom || event.clientX < bounds.left || event.clientY < bounds.top)) menu.close();
});
menu.addEventListener('close', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
  menuToggle.focus();
});
