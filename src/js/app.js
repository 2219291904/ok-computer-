import { GALLERIES, ALL_EXHIBITS } from './exhibits.js';
import { getExhibitArtwork } from './artworks.js';
import { createTrafficEngine } from './traffic.js';
import { createAudioEngine } from './audio.js';
import { createTerminalController } from './terminal.js';

const STORAGE_KEY = 'ok_computer_viewed_exhibits_v1';

// Core engines
const audio = createAudioEngine();
const traffic = createTrafficEngine(
  document.getElementById('trafficCanvas'),
  document.getElementById('scrollStreamBadge'),
  document.getElementById('scrollStreamCode')
);
const terminal = createTerminalController(audio);

// Viewed exhibit tracking
const viewedSet = new Set(loadViewedIds());
let activeExhibitIndex = 0;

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
    // Ignore storage quota / private mode restrictions
  }
}

function updateViewedUI() {
  const count = viewedSet.size;
  const total = ALL_EXHIBITS.length;
  const formatted = `${String(count).padStart(2, '0')}/${total}`;
  document.getElementById('viewedCount').textContent = formatted;
  document.getElementById('footerProgressText').textContent = `${count} / ${total} Exhibits Inspected`;

  document.querySelectorAll('.exhibit-card').forEach((card) => {
    card.classList.toggle('is-viewed', viewedSet.has(card.dataset.id));
  });
}

// Render sticky era timeline
function renderTimeline() {
  const track = document.getElementById('timelineTrack');
  track.innerHTML = '';

  GALLERIES.forEach((g, idx) => {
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

// Render 4 themed galleries & 16 exhibits
function renderGalleries() {
  const root = document.getElementById('galleriesRoot');
  root.innerHTML = '';

  GALLERIES.forEach((gallery) => {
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
        <span class="gallery-count-tag">${gallery.exhibits.length} EXHIBITS</span>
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
          <div class="exhibit-card__hover-tag">MILESTONE: ${item.milestone}</div>
        </div>
        <div class="exhibit-card__body">
          <h3 class="exhibit-card__title">${item.title}</h3>
          <p class="exhibit-card__figure">${item.figure}</p>
          <p class="exhibit-card__desc">${item.description}</p>
          <div class="exhibit-card__cta">
            <span>Includes Then vs. Now</span>
            <span>INSPECT ARCHIVE →</span>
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

// Exhibit dossier modal logic
const exhibitModal = document.getElementById('exhibitModal');
const compareThenBtn = document.getElementById('compareThenBtn');
const compareNowBtn = document.getElementById('compareNowBtn');
const talkPioneerBtn = document.getElementById('modalTalkPioneerBtn');

function renderComparePanel(exhibit, mode) {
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
  const idx = ALL_EXHIBITS.findIndex((e) => e.id === exhibitId);
  if (idx === -1) return;

  activeExhibitIndex = idx;
  const item = ALL_EXHIBITS[idx];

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

  renderComparePanel(item, 'then');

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

// Scroll spy for sticky timeline
function bindScrollSpy() {
  const fill = document.getElementById('timelineProgressFill');
  const nodes = Array.from(document.querySelectorAll('.timeline-node'));
  const sections = GALLERIES.map((g) => document.getElementById(g.id));

  function onScroll() {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    fill.style.width = `${Math.min(100, (scrollY / maxScroll) * 100)}%`;

    let currentId = GALLERIES[0].id;
    for (const sec of sections) {
      if (sec && sec.getBoundingClientRect().top <= 180) {
        currentId = sec.id;
      }
    }

    nodes.forEach((node) => {
      node.classList.toggle('is-active', node.dataset.target === currentId);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Bind all global controls & shortcuts
function bindControls() {
  const introOverlay = document.getElementById('introOverlay');
  const enterBtn = document.getElementById('enterMuseumBtn');
  const openIntroBtn = document.getElementById('openIntroBtn');
  const toggleMotionBtn = document.getElementById('toggleMotionBtn');
  const toggleSoundBtn = document.getElementById('toggleSoundBtn');

  const firstGestureUnlock = () => {
    audio.unlockOnGesture();
    window.removeEventListener('pointerdown', firstGestureUnlock);
    window.removeEventListener('keydown', firstGestureUnlock);
  };
  window.addEventListener('pointerdown', firstGestureUnlock, { passive: true });
  window.addEventListener('keydown', firstGestureUnlock, { passive: true });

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

  const syncMotionBtn = () => {
    const on = traffic.isEnabled();
    toggleMotionBtn.textContent = on ? '01 FLOW: ON' : '01 FLOW: OFF';
    toggleMotionBtn.setAttribute('aria-pressed', String(on));
    toggleMotionBtn.classList.toggle('is-muted', !on);
  };
  syncMotionBtn();
  toggleMotionBtn.addEventListener('click', () => {
    audio.unlockOnGesture();
    audio.playClick(620);
    traffic.setEnabled(!traffic.isEnabled());
    syncMotionBtn();
  });

  const syncSoundBtn = () => {
    const on = audio.isEnabled();
    toggleSoundBtn.textContent = on ? 'SOUND: ON' : 'SOUND: OFF';
    toggleSoundBtn.setAttribute('aria-pressed', String(on));
    toggleSoundBtn.classList.toggle('is-muted', !on);
  };
  syncSoundBtn();
  toggleSoundBtn.addEventListener('click', () => {
    audio.setEnabled(!audio.isEnabled());
    syncSoundBtn();
  });

  ['openTerminalNavBtn', 'heroTerminalBtn', 'footerTerminalBtn', 'fabTerminalBtn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', () => terminal.open('turing'));
    }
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
    renderComparePanel(ALL_EXHIBITS[activeExhibitIndex], 'then');
  });

  compareNowBtn.addEventListener('click', () => {
    audio.playClick(760);
    renderComparePanel(ALL_EXHIBITS[activeExhibitIndex], 'now');
  });

  talkPioneerBtn.addEventListener('click', () => {
    const targetPioneer = talkPioneerBtn.dataset.pioneer || 'turing';
    closeExhibitModal();
    terminal.open(targetPioneer);
  });

  document.getElementById('prevExhibitBtn').addEventListener('click', () => {
    audio.playClick(640);
    const prevIdx = (activeExhibitIndex - 1 + ALL_EXHIBITS.length) % ALL_EXHIBITS.length;
    openExhibitModal(ALL_EXHIBITS[prevIdx].id);
  });

  document.getElementById('nextExhibitBtn').addEventListener('click', () => {
    audio.playClick(740);
    const nextIdx = (activeExhibitIndex + 1) % ALL_EXHIBITS.length;
    openExhibitModal(ALL_EXHIBITS[nextIdx].id);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!exhibitModal.hidden) closeExhibitModal();
      terminal.close();
    }
  });
}

// Launch pavilion
renderTimeline();
renderGalleries();
updateViewedUI();
bindControls();
bindScrollSpy();
traffic.start();
