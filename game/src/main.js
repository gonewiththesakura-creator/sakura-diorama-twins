import { audio } from './audio.js';
import {
  renderDiffLog,
  renderGallery,
  renderTitleChips,
  showSummaryModal,
  spawnFloatPopup,
  updateHud,
} from './hud.js';
import { BUFFER_SCALE, drawOverlays, LOGICAL_H, LOGICAL_W } from './iso-engine.js';
import { EARLY_WORLDS } from './worlds-early.js';
import { LATE_WORLDS } from './worlds-late.js';

export const WORLDS = [...EARLY_WORLDS, ...LATE_WORLDS];

const canvasOrig = document.getElementById('canvas-original');
const canvasTwin = document.getElementById('canvas-twin');
const ctxOrig = canvasOrig.getContext('2d');
const ctxTwin = canvasTwin.getContext('2d');

function createOffscreenBuffer() {
  const c = document.createElement('canvas');
  c.width = Math.round(LOGICAL_W * BUFFER_SCALE);
  c.height = Math.round(LOGICAL_H * BUFFER_SCALE);
  return c;
}

const bufOrig = createOffscreenBuffer();
const bufTwin = createOffscreenBuffer();
const bufCtxOrig = bufOrig.getContext('2d');
const bufCtxTwin = bufTwin.getContext('2d');

const els = {
  worldBadge: document.getElementById('world-badge'),
  sceneTitleLeft: document.getElementById('scene-title-left'),
  sceneSubtitleRight: document.getElementById('scene-subtitle-right'),
  panelHintStatus: document.getElementById('panel-hint-status'),
  foundCount: document.getElementById('found-count'),
  totalCount: document.getElementById('total-count'),
  remainCount: document.getElementById('remain-count'),
  scoreVal: document.getElementById('score-val'),
  streakPill: document.getElementById('streak-pill'),
  accuracyBadge: document.getElementById('accuracy-badge'),
  timerVal: document.getElementById('timer-val'),
  timerBar: document.getElementById('timer-bar'),
  timerPill: document.getElementById('timer-pill'),
  stageWrap: document.getElementById('stage-wrap'),
  floatingLayer: document.getElementById('floating-layer'),
  hintCharges: document.getElementById('hint-charges'),
  btnHint: document.getElementById('btn-hint'),
  btnLoupe: document.getElementById('btn-loupe'),
  btnMute: document.getElementById('btn-mute'),
  muteIcon: document.getElementById('mute-icon'),
  btnWorlds: document.getElementById('btn-worlds'),
  diffLog: document.getElementById('diff-log'),
  titleOverlay: document.getElementById('title-overlay'),
  titleWorldChips: document.getElementById('title-world-chips'),
  btnStartPlay: document.getElementById('btn-start-play'),
  btnOpenGallery: document.getElementById('btn-open-gallery'),
  galleryModal: document.getElementById('gallery-modal'),
  galleryGrid: document.getElementById('gallery-grid'),
  archiveProgress: document.getElementById('archive-progress'),
  btnCloseGallery: document.getElementById('btn-close-gallery'),
  summaryModal: document.getElementById('summary-modal'),
  summaryKicker: document.getElementById('summary-kicker'),
  summaryHeading: document.getElementById('summary-heading'),
  summaryStars: document.getElementById('summary-stars'),
  summarySub: document.getElementById('summary-sub'),
  summaryStats: document.getElementById('summary-stats'),
  btnReplayWorld: document.getElementById('btn-replay-world'),
  btnNextWorld: document.getElementById('btn-next-world'),
};

const records = {};

const state = {
  worldIndex: 0,
  world: WORLDS[0],
  phase: 'playing', // 'title' | 'playing' | 'paused' | 'won' | 'lost'
  foundIds: new Set(),
  findOrder: [],
  score: 0,
  streak: 0,
  bestStreak: 0,
  clicks: 0,
  hits: 0,
  timeLeft: WORLDS[0].duration,
  hintsLeft: 3,
  hintId: null,
  hintUntil: 0,
  loupeActive: false,
  rmbLoupe: false,
  pointer: { x: 280, y: 220, inside: false, side: 'original' },
  sparkles: [],
  missMark: null,
  frozenTime: null,
  lastTickSecond: -1,
};

function loadWorld(idx, startPlaying = true) {
  state.worldIndex = (idx + WORLDS.length) % WORLDS.length;
  state.world = WORLDS[state.worldIndex];
  state.foundIds = new Set();
  state.findOrder = [];
  state.streak = 0;
  state.bestStreak = 0;
  state.clicks = 0;
  state.hits = 0;
  state.timeLeft = state.world.duration;
  state.hintsLeft = 3;
  state.hintId = null;
  state.hintUntil = 0;
  state.sparkles = [];
  state.missMark = null;
  state.frozenTime = null;
  state.lastTickSecond = -1;
  state.phase = startPlaying ? 'playing' : 'title';

  els.summaryModal.classList.add('hidden');
  els.galleryModal.classList.add('hidden');
  els.titleOverlay.classList.toggle('hidden', state.phase !== 'title');

  renderDiffLog(els.diffLog, state.world, state.findOrder);
  renderTitleChips(els.titleWorldChips, WORLDS, state.world.id, (picked) => {
    loadWorld(picked, false);
  });
  updateHud(els, state);
}

function recordProgress(won) {
  const w = state.world;
  const prev = records[w.id] || { bestFound: 0, stars: 0, bestScore: 0 };
  const acc = state.clicks === 0 ? 100 : Math.round((state.hits / state.clicks) * 100);
  const stars = won ? (state.timeLeft >= 55 && acc >= 80 ? 3 : state.timeLeft >= 25 ? 2 : 1) : prev.stars;
  records[w.id] = {
    bestFound: Math.max(prev.bestFound, state.foundIds.size),
    stars: Math.max(prev.stars, stars),
    bestScore: Math.max(prev.bestScore, state.score),
  };
}

function triggerHint(nowSec) {
  if (state.phase !== 'playing' || state.hintsLeft <= 0) return;
  const unfound = state.world.diffs.filter((d) => !state.foundIds.has(d.id));
  if (unfound.length === 0) return;

  state.hintsLeft -= 1;
  const target = unfound[0];
  state.hintId = target.id;
  state.hintUntil = nowSec + 8.0;
  audio.playHint();
  updateHud(els, state);
}

function toggleLoupe(explicit = null) {
  state.loupeActive = explicit !== null ? explicit : !state.loupeActive;
  audio.playLoupe(state.loupeActive);
  updateHud(els, state);
}

function openGallery() {
  renderGallery(els.galleryGrid, els.archiveProgress, WORLDS, state.worldIndex, records, (picked) => {
    loadWorld(picked, true);
  });
  els.galleryModal.classList.remove('hidden');
}

function closeGallery() {
  els.galleryModal.classList.add('hidden');
}

function handleCanvasClick(side, lx, ly, nowSec) {
  if (state.phase === 'title') {
    state.phase = 'playing';
    els.titleOverlay.classList.add('hidden');
  }
  if (state.phase !== 'playing') return;

  state.clicks += 1;
  let best = null;
  let bestDist = Infinity;

  for (const d of state.world.diffs) {
    if (state.foundIds.has(d.id)) continue;
    const dist = Math.hypot(lx - d.x, ly - d.y);
    if (dist <= d.r && dist < bestDist) {
      best = d;
      bestDist = dist;
    }
  }

  const targetCanvas = side === 'original' ? canvasOrig : canvasTwin;

  if (best) {
    state.hits += 1;
    state.foundIds.add(best.id);
    state.findOrder.push(best.id);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);

    const bonus = (state.streak - 1) * 50;
    const gained = 200 + bonus;
    state.score += gained;

    if (state.hintId === best.id) {
      state.hintId = null;
      state.hintUntil = 0;
    }

    state.sparkles.push({ x: best.x, y: best.y, t0: nowSec, seed: Math.random() * 6.28 });
    audio.playFind(state.streak);

    const msg = state.streak >= 2 ? `+${gained} · STREAK ×${state.streak}!` : `+${gained} · ${best.label}`;
    spawnFloatPopup(els.floatingLayer, targetCanvas, best.x, best.y - 16, msg, 'good');

    renderDiffLog(els.diffLog, state.world, state.findOrder);

    if (state.foundIds.size === state.world.diffs.length) {
      const timeBonus = Math.round(state.timeLeft * 10);
      state.score += timeBonus;
      state.phase = 'won';
      recordProgress(true);
      audio.playVictory();
      showSummaryModal(els, state, true);
    } else {
      recordProgress(false);
    }
  } else {
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.missMark = { x: lx, y: ly, until: nowSec + 0.55 };
    audio.playMiss();

    els.stageWrap.classList.remove('shake');
    void els.stageWrap.offsetWidth;
    els.stageWrap.classList.add('shake');
    spawnFloatPopup(els.floatingLayer, targetCanvas, lx, ly - 14, '-5s MISS', 'miss');

    if (state.timeLeft <= 0) {
      state.phase = 'lost';
      recordProgress(false);
      audio.playTimeUp();
      showSummaryModal(els, state, false);
    }
  }

  updateHud(els, state);
}

function getLogicalCoords(canvasEl, clientX, clientY) {
  const rect = canvasEl.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * LOGICAL_W,
    y: ((clientY - rect.top) / rect.height) * LOGICAL_H,
  };
}

function attachCanvasEvents(canvasEl, side) {
  canvasEl.addEventListener('pointermove', (ev) => {
    const pt = getLogicalCoords(canvasEl, ev.clientX, ev.clientY);
    state.pointer.x = pt.x;
    state.pointer.y = pt.y;
    state.pointer.inside = true;
    state.pointer.side = side;
  });

  canvasEl.addEventListener('pointerleave', () => {
    if (!state.rmbLoupe) {
      state.pointer.inside = false;
    }
  });

  canvasEl.addEventListener('contextmenu', (ev) => ev.preventDefault());

  canvasEl.addEventListener('pointerdown', (ev) => {
    const pt = getLogicalCoords(canvasEl, ev.clientX, ev.clientY);
    state.pointer.x = pt.x;
    state.pointer.y = pt.y;
    state.pointer.inside = true;
    state.pointer.side = side;

    if (ev.button === 2) {
      state.rmbLoupe = true;
      state.loupeActive = true;
      audio.playLoupe(true);
      updateHud(els, state);
      return;
    }
    if (ev.button === 0) {
      handleCanvasClick(side, pt.x, pt.y, performance.now() / 1000);
    }
  });
}

window.addEventListener('pointerup', (ev) => {
  if (ev.button === 2 && state.rmbLoupe) {
    state.rmbLoupe = false;
    state.loupeActive = false;
    audio.playLoupe(false);
    updateHud(els, state);
  }
});

attachCanvasEvents(canvasOrig, 'original');
attachCanvasEvents(canvasTwin, 'twin');

// Button & Keyboard Wiring
els.btnHint.addEventListener('click', () => triggerHint(performance.now() / 1000));
els.btnLoupe.addEventListener('click', () => toggleLoupe());
els.btnMute.addEventListener('click', () => {
  const m = audio.toggleMute();
  els.muteIcon.textContent = m ? '🔇' : '🔊';
});
els.btnWorlds.addEventListener('click', openGallery);
els.btnOpenGallery.addEventListener('click', openGallery);
els.btnCloseGallery.addEventListener('click', closeGallery);
els.btnStartPlay.addEventListener('click', () => {
  state.phase = 'playing';
  els.titleOverlay.classList.add('hidden');
  updateHud(els, state);
});
els.btnReplayWorld.addEventListener('click', () => loadWorld(state.worldIndex, true));
els.btnNextWorld.addEventListener('click', () => loadWorld(state.worldIndex + 1, true));

window.addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  if (k === 'escape') {
    closeGallery();
    return;
  }
  if (k === 'g') {
    if (els.galleryModal.classList.contains('hidden')) openGallery();
    else closeGallery();
    return;
  }
  if (k === 'h') triggerHint(performance.now() / 1000);
  else if (k === 'z') toggleLoupe();
  else if (k === 'm') {
    const m = audio.toggleMute();
    els.muteIcon.textContent = m ? '🔇' : '🔊';
  } else if (k === 'n') loadWorld(state.worldIndex + 1, true);
  else if (k === 'p') loadWorld(state.worldIndex - 1, true);
  else if (k === 'r') loadWorld(state.worldIndex, true);
  else if ((k === ' ' || k === 'enter') && state.phase === 'title') {
    ev.preventDefault();
    state.phase = 'playing';
    els.titleOverlay.classList.add('hidden');
    updateHud(els, state);
  }
});

// Deterministic Shot Showcase Modes (?shot=title|canal-hunt|loupe-hint|urgent-skyship)
function applyQueryShot() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) {
    loadWorld(0, false);
    return;
  }

  if (shot === 'title') {
    loadWorld(0, false);
    const ids = ['w1-chimney', 'w1-boat'];
    ids.forEach((id) => {
      state.foundIds.add(id);
      state.findOrder.push(id);
    });
    state.score = 450;
    state.streak = 2;
    state.timeLeft = 104;
    state.frozenTime = 2.4;
    renderDiffLog(els.diffLog, state.world, state.findOrder);
    updateHud(els, state);
  } else if (shot === 'canal-hunt') {
    loadWorld(1, true);
    ['w2-lantern', 'w2-finial', 'w2-skiff'].forEach((id) => {
      state.foundIds.add(id);
      state.findOrder.push(id);
    });
    state.score = 900;
    state.streak = 3;
    state.hits = 3;
    state.clicks = 3;
    state.timeLeft = 88;
    state.frozenTime = 3.1;
    state.pointer = { x: 405, y: 278, inside: true, side: 'twin' };
    renderDiffLog(els.diffLog, state.world, state.findOrder);
    updateHud(els, state);
    const skiff = state.world.diffs.find((d) => d.id === 'w2-skiff');
    if (skiff) {
      requestAnimationFrame(() => {
        spawnFloatPopup(els.floatingLayer, canvasTwin, skiff.x, skiff.y - 24, '+300 · STREAK ×3!', 'good', true);
      });
    }
  } else if (shot === 'loupe-hint') {
    loadWorld(5, true);
    ['w6-awning', 'w6-shutters', 'w6-kiosk'].forEach((id) => {
      state.foundIds.add(id);
      state.findOrder.push(id);
    });
    state.score = 1150;
    state.streak = 3;
    state.hits = 3;
    state.clicks = 3;
    state.hintsLeft = 2;
    state.timeLeft = 74;
    state.frozenTime = 1.6;
    const clockDiff = state.world.diffs.find((d) => d.id === 'w6-clock');
    const hintDiff = state.world.diffs.find((d) => d.id === 'w6-parasol');
    if (clockDiff) {
      state.pointer = { x: clockDiff.x, y: clockDiff.y, inside: true, side: 'twin' };
    }
    state.loupeActive = true;
    if (hintDiff) {
      state.hintId = hintDiff.id;
      state.hintUntil = 99;
    }
    renderDiffLog(els.diffLog, state.world, state.findOrder);
    updateHud(els, state);
  } else if (shot === 'urgent-skyship') {
    loadWorld(11, true);
    ['w12-envelope', 'w12-crane', 'w12-flag', 'w12-tank', 'w12-bench'].forEach((id) => {
      state.foundIds.add(id);
      state.findOrder.push(id);
    });
    state.score = 1950;
    state.streak = 4;
    state.hits = 5;
    state.clicks = 6;
    state.hintsLeft = 1;
    state.timeLeft = 17;
    state.frozenTime = 2.0;
    state.pointer = { x: 404, y: 196, inside: true, side: 'original' };
    renderDiffLog(els.diffLog, state.world, state.findOrder);
    updateHud(els, state);
  } else {
    loadWorld(0, true);
  }
}

function renderPanel(targetCtx, buf, bufCtx, side, time) {
  bufCtx.setTransform(BUFFER_SCALE, 0, 0, BUFFER_SCALE, 0, 0);
  bufCtx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
  state.world.draw(bufCtx, side, time, state.world.P);

  targetCtx.setTransform(2, 0, 0, 2, 0, 0);
  targetCtx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
  targetCtx.drawImage(buf, 0, 0, buf.width, buf.height, 0, 0, LOGICAL_W, LOGICAL_H);

  drawOverlays(targetCtx, buf, state, side, time);
}

let lastFrame = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;

  if (state.frozenTime === null && state.phase === 'playing' && els.galleryModal.classList.contains('hidden')) {
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    const sec = Math.ceil(state.timeLeft);
    if (sec <= 12 && sec > 0 && sec !== state.lastTickSecond) {
      state.lastTickSecond = sec;
      audio.playTick();
    }
    if (state.timeLeft <= 0) {
      state.phase = 'lost';
      recordProgress(false);
      audio.playTimeUp();
      showSummaryModal(els, state, false);
    }
    updateHud(els, state);
  }

  const animTime = state.frozenTime !== null ? state.frozenTime : now / 1000;
  if (state.hintId && animTime >= state.hintUntil) {
    state.hintId = null;
    updateHud(els, state);
  }

  renderPanel(ctxOrig, bufOrig, bufCtxOrig, 'original', animTime);
  renderPanel(ctxTwin, bufTwin, bufCtxTwin, 'twin', animTime);

  requestAnimationFrame(loop);
}

// Expose read-only state inspector for deterministic verification
window.__DIORAMA_API__ = {
  getWorlds: () => WORLDS.map((w) => ({ id: w.id, index: w.index, title: w.title, tier: w.tier, diffs: w.diffs })),
  loadWorld: (idx) => loadWorld(idx, true),
  freezeAt: (t) => {
    state.frozenTime = t;
  },
  getState: () => ({
    worldIndex: state.worldIndex,
    worldId: state.world.id,
    phase: state.phase,
    foundCount: state.foundIds.size,
    totalDiffs: state.world.diffs.length,
    score: state.score,
    streak: state.streak,
    timeLeft: state.timeLeft,
    hintsLeft: state.hintsLeft,
    loupeActive: state.loupeActive,
  }),
};

applyQueryShot();
requestAnimationFrame(loop);
