import { getGalleries, getAllExhibits } from './exhibits.js?v=2';
import { getExhibitArtwork } from './artworks.js?v=2';
import { createTrafficEngine } from './traffic.js?v=2';
import { createAudioEngine } from './audio.js?v=2';
import { createTerminalController } from './terminal.js?v=2';
import { UI_TEXT } from './i18n.js?v=2';

const STORAGE_KEY = 'ok_computer_viewed_exhibits_v1';

// Core engines
const audio = createAudioEngine();
const traffic = createTrafficEngine(
  document.getElementById('trafficCanvas'),
  document.getElementById('scrollStreamBadge'),
  document.getElementById('scrollStreamCode')
);
const terminal = createTerminalController(audio);

// State (Default strictly English 'en' for English Edition requirement)
let currentLang = 'en';
const viewedSet = new Set(loadViewedIds());
let activeExhibitIndex = 0;
let activeCompareMode = 'then';

function loadViewedIds() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveViewedIds() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...viewedSet]));
  } catch {
    // Ignore storage quota restrictions
  }
}

function updateViewedUI() {
  const all = getAllExhibits(currentLang);
  const t = UI_TEXT[currentLang];
  const count = viewedSet.size;
  const total = all.length;
  document.getElementById('viewedCount').textContent = `${String(count).padStart(2, '0')}/${total}`;
  document.getElementById('footerProgressText').textContent = t.footerProgressValue(count, total);

  document.querySelectorAll('.exhibit-card').forEach((card) => {
    card.classList.toggle('is-viewed', viewedSet.has(card.dataset.id));
  });
}

function renderTimeline() {
  const track = document.getElementById('timelineTrack');
  track.innerHTML = '';
  const galleries = getGalleries(currentLang);

  galleries.forEach((g, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `timeline-node ${idx === 0 ? 'is-active' : ''}`;
    btn.dataset.target = g.id;
    btn.innerHTML = `<span>${g.gateCode}</span><span class="node-year">${g.period}</span><span>· ${g.title}</span>`;
    btn.addEventListener('click', () => {
      audio.unlockOnGesture();
      audio.playClick(720);
      const section = document.getElementById(g.id);
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    track.appendChild(btn);
  });
}

function renderGalleries() {
  const root = document.getElementById('galleriesRoot');
  root.innerHTML = '';
  const galleries = getGalleries(currentLang);
  const t = UI_TEXT[currentLang];

  galleries.forEach((gallery) => {
    const section = document.createElement('section');
    section.id = gallery.id;
    section.className = 'gallery-section';
    section.dataset.accent = gallery.accent;

    section.innerHTML = `
      <div class="gallery-header">
        <div>
          <div class="gallery-header__meta">
            <span class="mono-tag ${gallery.accent === 'red' ? 'tag-red' : 'tag-blue'}">${gallery.gateCode}</span>
            <span class="mono-tag tag-yellow">${gallery.period}</span>
          </div>
          <h2 class="gallery-title">${gallery.title}</h2>
          <p class="gallery-summary">${gallery.summary}</p>
        </div>
        <span class="gallery-count-tag">${gallery.exhibits.length} ${t.exhibitCountSuffix}</span>
      </div>
      <div class="exhibit-grid"></div>
    `;

    const grid = section.querySelector('.exhibit-grid');
    gallery.exhibits.forEach((item) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'exhibit-card';
      card.dataset.id = item.id;
      card.innerHTML = `
        <div class="exhibit-card__top">
          <span class="exhibit-card__code">${item.code} // ${item.year}</span>
          <span>${gallery.gateCode}</span>
        </div>
        <span class="viewed-stamp">VIEWED ✓</span>
        <div class="exhibit-card__art">
          ${getExhibitArtwork(item.id)}
          <div class="exhibit-card__hover-tag">${t.hoverPrefix}${item.milestone}</div>
        </div>
        <div class="exhibit-card__body">
          <h3 class="exhibit-card__title">${item.title}</h3>
          <p class="exhibit-card__figure">${item.figure}</p>
          <p class="exhibit-card__desc">${item.description}</p>
          <div class="exhibit-card__cta">
            <span>${t.cardCtaLeft}</span>
            <span>${t.cardCtaRight}</span>
          </div>
        </div>
      `;

      card.addEventListener('click', () => {
        audio.unlockOnGesture();
        audio.playClick(780);
        openExhibitModal(item.id);
      });
      grid.appendChild(card);
    });

    root.appendChild(section);
  });
}

// Exhibit dossier modal
const exhibitModal = document.getElementById('exhibitModal');
const compareThenBtn = document.getElementById('compareThenBtn');
const compareNowBtn = document.getElementById('compareNowBtn');
const talkPioneerBtn = document.getElementById('modalTalkPioneerBtn');

function renderComparePanel(exhibit, mode) {
  activeCompareMode = mode;
  const data = exhibit.compare[mode];

  compareThenBtn.classList.toggle('is-active', mode === 'then');
  compareThenBtn.setAttribute('aria-selected', String(mode === 'then'));
  compareNowBtn.classList.toggle('is-active', mode === 'now');
  compareNowBtn.setAttribute('aria-selected', String(mode === 'now'));

  document.getElementById('compareMetricTitle').textContent = data.title;
  document.getElementById('compareMetricBadge').textContent = data.badge;
  document.getElementById('compareMetricDesc').textContent = data.desc;
  document.getElementById('compareBarFill').style.width = `${data.meter}%`;
}

function openExhibitModal(exhibitId) {
  const all = getAllExhibits(currentLang);
  const idx = all.findIndex((e) => e.id === exhibitId);
  if (idx === -1) return;

  activeExhibitIndex = idx;
  const item = all[idx];

  viewedSet.add(item.id);
  saveViewedIds();
  updateViewedUI();

  document.getElementById('modalCode').textContent = item.code;
  document.getElementById('modalGate').textContent = `${item.gateCode} · ${item.gateTitle}`;
  document.getElementById('modalYear').textContent = item.year;
  document.getElementById('modalArtwork').innerHTML = getExhibitArtwork(item.id);

  document.getElementById('modalFactTime').textContent = item.facts.time;
  document.getElementById('modalFactFigure').textContent = item.facts.figure;
  document.getElementById('modalFactEvent').textContent = item.facts.event;
  document.getElementById('modalFactSignificance').textContent = item.facts.significance;

  document.getElementById('modalTitle').textContent = item.title;
  document.getElementById('modalMilestone').textContent = `CORE MILESTONE // ${item.milestone}`;
  document.getElementById('modalDescription').textContent = item.description;

  renderComparePanel(item, activeCompareMode);

  if (item.pioneerId) {
    talkPioneerBtn.hidden = false;
    talkPioneerBtn.dataset.pioneer = item.pioneerId;
  } else {
    talkPioneerBtn.hidden = true;
  }

  exhibitModal.hidden = false;
  document.body.classList.add('modal-open');
}

function closeExhibitModal() {
  exhibitModal.hidden = true;
  document.body.classList.remove('modal-open');
}

function syncMotionBtn() {
  const t = UI_TEXT[currentLang];
  const btn = document.getElementById('toggleMotionBtn');
  const on = traffic.isEnabled();
  btn.textContent = on ? t.motionOn : t.motionOff;
  btn.setAttribute('aria-pressed', String(on));
  btn.classList.toggle('is-muted', !on);
}

function syncSoundBtn() {
  const t = UI_TEXT[currentLang];
  const btn = document.getElementById('toggleSoundBtn');
  const on = audio.isEnabled();
  btn.textContent = on ? t.soundOn : t.soundOff;
  btn.setAttribute('aria-pressed', String(on));
  btn.classList.toggle('is-muted', !on);
}

function applyLanguage(lang) {
  currentLang = lang === 'zh' ? 'zh' : 'en';
  const t = UI_TEXT[currentLang];

  document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
  document.title = t.docTitle;

  // Intro overlay
  document.querySelector('.intro-eyebrow').textContent = t.introEyebrow;
  document.querySelector('.intro-subtitle').textContent = t.introSubtitle;
  document.querySelector('.intro-route__label').textContent = t.introRouteLabel;
  document.querySelectorAll('.route-step').forEach((step, i) => {
    const r = t.introRoutes[i];
    if (!r) return;
    step.querySelector('.route-gate').textContent = r.gate;
    step.querySelector('strong').textContent = r.title;
    step.querySelector('span:last-child').textContent = r.meta;
  });
  document.querySelector('.intro-tips span').innerHTML = t.introTipsHtml;
  document.getElementById('enterMuseumBtn').textContent = t.enterBtn;

  // Top HUD
  document.querySelector('.brand-text small').textContent = t.brandSub;
  document.getElementById('toggleLangBtn').textContent = t.langBtn;
  document.getElementById('openIntroBtn').textContent = t.navGuide;
  document.getElementById('openTerminalNavBtn').textContent = t.navTerminal;
  document.querySelector('.progress-pill__label').textContent = t.viewedLabel;
  syncMotionBtn();
  syncSoundBtn();

  // Hero & Footer
  document.querySelector('.hero-lead').innerHTML = t.heroLeadHtml;
  document.querySelector('.hero-cta-row a').textContent = t.heroStartBtn;
  document.getElementById('heroTerminalBtn').textContent = t.heroTerminalBtn;
  document.querySelectorAll('.stat-label').forEach((el, i) => {
    if (t.statLabels[i]) el.textContent = t.statLabels[i];
  });
  document.querySelector('.placard-note p').innerHTML = t.placardNoteHtml;

  document.querySelector('.footer-left p').textContent = t.footerBody;
  document.querySelector('.stamp-summary span').textContent = t.footerProgressLabel;
  document.getElementById('footerTerminalBtn').textContent = t.footerTerminalBtn;
  document.querySelector('.footer-actions a').textContent = t.footerTopBtn;
  document.querySelector('.footer-credit').textContent = t.footerCredit;
  document.querySelector('.fab-text').textContent = t.fabText;

  // Modal static labels
  document.querySelectorAll('.fact-key').forEach((el, i) => {
    if (t.factKeys[i]) el.textContent = t.factKeys[i];
  });
  document.querySelector('.compare-label').textContent = t.compareLabel;
  compareThenBtn.textContent = t.compareThen;
  compareNowBtn.textContent = t.compareNow;
  talkPioneerBtn.textContent = t.talkPioneerBtn;
  document.getElementById('prevExhibitBtn').textContent = t.prevBtn;
  document.getElementById('nextExhibitBtn').textContent = t.nextBtn;

  // Terminal labels
  document.querySelector('#terminalModal .tag-blue').textContent = t.terminalBadge;
  document.querySelector('.terminal-pioneers .terminal-section-label').textContent = t.terminalSelectLabel;
  document.querySelector('.terminal-prompts .terminal-section-label').textContent = t.terminalPromptLabel;

  // Re-render dynamic lists & sync terminal
  renderTimeline();
  renderGalleries();
  updateViewedUI();
  terminal.setLanguage(currentLang);

  if (!exhibitModal.hidden) {
    const currentId = getAllExhibits(currentLang)[activeExhibitIndex]?.id;
    if (currentId) openExhibitModal(currentId);
  }
}

function bindScrollSpy() {
  const fill = document.getElementById('timelineProgressFill');

  function onScroll() {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    fill.style.width = `${Math.min(100, (scrollY / maxScroll) * 100)}%`;

    const galleries = getGalleries(currentLang);
    let currentId = galleries[0].id;
    for (const g of galleries) {
      const sec = document.getElementById(g.id);
      if (sec && sec.getBoundingClientRect().top <= 180) {
        currentId = g.id;
      }
    }

    document.querySelectorAll('.timeline-node').forEach((node) => {
      node.classList.toggle('is-active', node.dataset.target === currentId);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function bindControls() {
  const introOverlay = document.getElementById('introOverlay');
  const enterBtn = document.getElementById('enterMuseumBtn');
  const openIntroBtn = document.getElementById('openIntroBtn');
  const toggleLangBtn = document.getElementById('toggleLangBtn');
  const toggleMotionBtn = document.getElementById('toggleMotionBtn');
  const toggleSoundBtn = document.getElementById('toggleSoundBtn');

  const firstGestureUnlock = () => {
    audio.unlockOnGesture();
    window.removeEventListener('pointerdown', firstGestureUnlock);
    window.removeEventListener('keydown', firstGestureUnlock);
  };
  window.addEventListener('pointerdown', firstGestureUnlock, { passive: true });
  window.addEventListener('keydown', firstGestureUnlock, { passive: true });

  toggleLangBtn.addEventListener('click', () => {
    audio.unlockOnGesture();
    audio.playClick(780);
    applyLanguage(currentLang === 'en' ? 'zh' : 'en');
  });

  enterBtn.addEventListener('click', () => {
    audio.unlockOnGesture();
    audio.playClick(860);
    introOverlay.classList.add('is-hidden');
  });

  openIntroBtn.addEventListener('click', () => {
    audio.unlockOnGesture();
    audio.playClick(660);
    introOverlay.classList.remove('is-hidden');
  });

  toggleMotionBtn.addEventListener('click', () => {
    audio.unlockOnGesture();
    audio.playClick(620);
    traffic.setEnabled(!traffic.isEnabled());
    syncMotionBtn();
  });

  toggleSoundBtn.addEventListener('click', () => {
    audio.setEnabled(!audio.isEnabled());
    syncSoundBtn();
  });

  ['openTerminalNavBtn', 'heroTerminalBtn', 'footerTerminalBtn', 'fabTerminalBtn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', () => terminal.open('turing'));
  });

  document.getElementById('closeExhibitModal').addEventListener('click', () => {
    audio.playClick(500);
    closeExhibitModal();
  });

  exhibitModal.addEventListener('click', (e) => {
    if (e.target === exhibitModal) closeExhibitModal();
  });

  compareThenBtn.addEventListener('click', () => {
    audio.playClick(680);
    renderComparePanel(getAllExhibits(currentLang)[activeExhibitIndex], 'then');
  });

  compareNowBtn.addEventListener('click', () => {
    audio.playClick(760);
    renderComparePanel(getAllExhibits(currentLang)[activeExhibitIndex], 'now');
  });

  talkPioneerBtn.addEventListener('click', () => {
    const targetPioneer = talkPioneerBtn.dataset.pioneer || 'turing';
    closeExhibitModal();
    terminal.open(targetPioneer);
  });

  document.getElementById('prevExhibitBtn').addEventListener('click', () => {
    audio.playClick(640);
    const all = getAllExhibits(currentLang);
    const prevIdx = (activeExhibitIndex - 1 + all.length) % all.length;
    activeCompareMode = 'then';
    openExhibitModal(all[prevIdx].id);
  });

  document.getElementById('nextExhibitBtn').addEventListener('click', () => {
    audio.playClick(740);
    const all = getAllExhibits(currentLang);
    const nextIdx = (activeExhibitIndex + 1) % all.length;
    activeCompareMode = 'then';
    openExhibitModal(all[nextIdx].id);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!exhibitModal.hidden) closeExhibitModal();
      terminal.close();
    }
  });
}

// Launch pavilion in English by default
applyLanguage('en');
bindControls();
bindScrollSpy();
traffic.start();
