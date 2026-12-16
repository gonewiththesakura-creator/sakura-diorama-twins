import { audio } from './audio.js';
import {
  computeStars,
  MODE_META,
  renderDiffLog,
  renderGallery,
  renderTitleChips,
  showSummaryModal,
  spawnFloatPopup,
  syncModePills,
  updateHud,
} from './hud.js';
import {
  BUFFER_SCALE,
  drawOverlays,
  LOGICAL_H,
  LOGICAL_W,
  projectDiff,
  renderDioramaScene,
} from './iso-engine.js';
import { EARLY_WORLDS } from './worlds-early.js';
import { LATE_WORLDS } from './worlds-late.js';

export const WORLDS = [...EARLY_WORLDS, ...LATE_WORLDS];

const $ = (id) => document.getElementById(id);
const canvasOrig = $('canvas-original');
const canvasTwin = $('canvas-twin');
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
  worldBadge: $('world-badge'), modeTag: $('mode-tag'), sceneTitleLeft: $('scene-title-left'), sceneSubtitleRight: $('scene-subtitle-right'),
  panelHintStatus: $('panel-hint-status'), foundCount: $('found-count'), totalCount: $('total-count'), remainCount: $('remain-count'),
  scoreVal: $('score-val'), streakPill: $('streak-pill'), accuracyBadge: $('accuracy-badge'), timerVal: $('timer-val'), timerBar: $('timer-bar'),
  timerPill: $('timer-pill'), stageWrap: $('stage-wrap'), floatingLayer: $('floating-layer'), compassBadge: $('compass-badge'),
  turnaroundBadge: $('turnaround-badge'), btnRotLeft: $('btn-rot-left'), btnRotRight: $('btn-rot-right'), btnDusk: $('btn-dusk'),
  duskLabel: $('dusk-label'), hintCharges: $('hint-charges'), btnHint: $('btn-hint'), btnLoupe: $('btn-loupe'), btnMute: $('btn-mute'),
  muteIcon: $('mute-icon'), btnWorlds: $('btn-worlds'), diffLog: $('diff-log'), latestSpotted: $('latest-spotted'),
  titleOverlay: $('title-overlay'), titleModePills: $('title-mode-pills'), titleWorldChips: $('title-world-chips'),
  btnStartPlay: $('btn-start-play'), btnOpenGallery: $('btn-open-gallery'), galleryModal: $('gallery-modal'),
  galleryModePills: $('gallery-mode-pills'), galleryGrid: $('gallery-grid'), archiveProgress: $('archive-progress'),
  btnCloseGallery: $('btn-close-gallery'), summaryModal: $('summary-modal'), summaryKicker: $('summary-kicker'),
  summaryHeading: $('summary-heading'), summaryStars: $('summary-stars'), summarySub: $('summary-sub'),
  summaryStats: $('summary-stats'), btnReplayWorld: $('btn-replay-world'), btnNextWorld: $('btn-next-world'),
};

const records = {};

const state = {
  mode: 'campaign',
  worldIndex: 0,
  world: WORLDS[0],
  phase: 'playing',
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
  blinkUntil: 0,
  rot: 0,
  dusk: false,
  pointer: { x: 280, y: 220, inside: false, side: 'original' },
  sparkles: [],
  missMark: null,
  frozenTime: null,
  lastTickSecond: -1,
};

function refreshHud() {
  updateHud(els, { ...state, hintActive: Boolean(state.hintId) });
}

function initialTimeFor(world, mode) {
  if (mode === 'blitz') return 60;
  if (mode === 'zen') return 999;
  return world.duration;
}

function loadWorld(idx, startPlaying = true) {
  state.worldIndex = (idx + WORLDS.length) % WORLDS.length;
  state.world = WORLDS[state.worldIndex];
  state.foundIds = new Set();
  state.findOrder = [];
  state.streak = 0;
  state.bestStreak = 0;
  state.clicks = 0;
  state.hits = 0;
  state.timeLeft = initialTimeFor(state.world, state.mode);
  state.hintsLeft = (MODE_META[state.mode] || MODE_META.campaign).hints;
  state.hintId = null;
  state.hintUntil = 0;
  state.blinkUntil = 0;
  state.rot = 0;
  state.sparkles = [];
  state.missMark = null;
  state.frozenTime = null;
  state.lastTickSecond = -1;
  state.phase = startPlaying ? 'playing' : 'title';

  els.summaryModal.classList.add('hidden');
  els.galleryModal.classList.add('hidden');
  els.titleOverlay.classList.toggle('hidden', state.phase !== 'title');

  syncModePills(state.mode);
  renderDiffLog(els.diffLog, els.latestSpotted, state.world, state.findOrder);
  renderTitleChips(els.titleWorldChips, WORLDS, state.world.id, (picked) => {
    loadWorld(picked, false);
  });
  refreshHud();
}

function setMode(newMode) {
  if (!MODE_META[newMode]) return;
  state.mode = newMode;
  syncModePills(newMode);
  const keepTitle = state.phase === 'title';
  loadWorld(state.worldIndex, !keepTitle);
}

function recordProgress(won) {
  const w = state.world;
  const prev = records[w.id] || { bestFound: 0, stars: 0, bestScore: 0 };
  const stars = computeStars(state, won);
  records[w.id] = {
    bestFound: Math.max(prev.bestFound, state.foundIds.size),
    stars: Math.max(prev.stars, stars),
    bestScore: Math.max(prev.bestScore, state.score),
  };
}

function rotateTurntable(delta) {
  state.rot = (state.rot + delta + 4) % 4;
  audio.playLoupe(true);
  refreshHud();
}

function toggleDusk() {
  state.dusk = !state.dusk;
  audio.playLoupe(state.dusk);
  refreshHud();
}

function triggerBlink(nowSec) {
  if (state.phase !== 'playing') return;
  state.blinkUntil = nowSec + 1.4;
  audio.playLoupe(true);
}

function triggerHint(nowSec) {
  if (state.phase !== 'playing' || state.hintsLeft <= 0) return;
  const unfound = state.world.diffs.filter((d) => !state.foundIds.has(d.id));
  if (unfound.length === 0) return;
  state.hintsLeft -= 1;
  state.hintId = unfound[0].id;
  state.hintUntil = nowSec + 8.0;
  audio.playHint();
  refreshHud();
}

function toggleLoupe(explicit = null) {
  state.loupeActive = explicit !== null ? explicit : !state.loupeActive;
  audio.playLoupe(state.loupeActive);
  refreshHud();
}

function openGallery() {
  syncModePills(state.mode);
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
  let bestPt = null;
  let bestDist = Infinity;

  for (const d of state.world.diffs) {
    if (state.foundIds.has(d.id)) continue;
    const pt = projectDiff(state.world.P, d, state.rot);
    const dist = Math.hypot(lx - pt.x, ly - pt.y);
    if (dist <= d.r && dist < bestDist) {
      best = d;
      bestPt = pt;
      bestDist = dist;
    }
  }

  const targetCanvas = side === 'original' ? canvasOrig : canvasTwin;
  const mult = (MODE_META[state.mode] || MODE_META.campaign).mult;

  if (best) {
    state.hits += 1;
    state.foundIds.add(best.id);
    state.findOrder.push(best.id);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);

    const gained = Math.round((200 + (state.streak - 1) * 50) * mult);
    state.score += gained;

    if (state.hintId === best.id) {
      state.hintId = null;
      state.hintUntil = 0;
    }

    state.sparkles.push({ x: bestPt.x, y: bestPt.y, t0: nowSec, seed: Math.random() * 6.28 });
    audio.playFind(state.streak);

    const msg = state.streak >= 2 ? `+${gained} · STREAK ×${state.streak}!` : `+${gained} · ${best.label}`;
    spawnFloatPopup(els.floatingLayer, targetCanvas, bestPt.x, bestPt.y - 16, msg, 'good');

    renderDiffLog(els.diffLog, els.latestSpotted, state.world, state.findOrder);

    if (state.foundIds.size === state.world.diffs.length) {
      if (state.mode !== 'zen') state.score += Math.round(state.timeLeft * 10 * mult);
      state.phase = 'won';
      recordProgress(true);
      audio.playVictory();
      showSummaryModal(els, state, true);
    } else {
      recordProgress(false);
    }
  } else {
    state.streak = 0;
    if (state.mode !== 'zen') {
      state.timeLeft = Math.max(0, state.timeLeft - 5);
    }
    state.missMark = { x: lx, y: ly, until: nowSec + 0.55 };
    audio.playMiss();

    els.stageWrap.classList.remove('shake');
    void els.stageWrap.offsetWidth;
    els.stageWrap.classList.add('shake');
    spawnFloatPopup(els.floatingLayer, targetCanvas, lx, ly - 14, state.mode === 'zen' ? 'MISS' : '-5s MISS', 'miss');

    if (state.mode !== 'zen' && state.timeLeft <= 0) {
      state.phase = 'lost';
      recordProgress(false);
      audio.playTimeUp();
      showSummaryModal(els, state, false);
    }
  }

  refreshHud();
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
    if (!state.rmbLoupe) state.pointer.inside = false;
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
      refreshHud();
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
    refreshHud();
  }
});

attachCanvasEvents(canvasOrig, 'original');
attachCanvasEvents(canvasTwin, 'twin');

function bindModeContainer(container) {
  if (!container) return;
  container.addEventListener('click', (ev) => {
    const btn = ev.target.closest('.mode-btn');
    if (btn && btn.dataset.mode) setMode(btn.dataset.mode);
  });
}
bindModeContainer(els.titleModePills);
bindModeContainer(els.galleryModePills);

els.btnRotLeft.addEventListener('click', () => rotateTurntable(-1));
els.btnRotRight.addEventListener('click', () => rotateTurntable(1));
els.btnDusk.addEventListener('click', toggleDusk);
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
  refreshHud();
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
  if (k === 'q') rotateTurntable(-1);
  else if (k === 'e') rotateTurntable(1);
  else if (k === 'l') toggleDusk();
  else if (k === 'h') triggerHint(performance.now() / 1000);
  else if (k === 'z') toggleLoupe();
  else if (k === 'm') {
    const m = audio.toggleMute();
    els.muteIcon.textContent = m ? '🔇' : '🔊';
  } else if (k === 'n') loadWorld(state.worldIndex + 1, true);
  else if (k === 'p') loadWorld(state.worldIndex - 1, true);
  else if (k === 'r') loadWorld(state.worldIndex, true);
  else if (k === ' ') {
    ev.preventDefault();
    if (state.phase === 'title') {
      state.phase = 'playing';
      els.titleOverlay.classList.add('hidden');
      refreshHud();
    } else {
      triggerBlink(performance.now() / 1000);
    }
  } else if (k === 'enter' && state.phase === 'title') {
    ev.preventDefault();
    state.phase = 'playing';
    els.titleOverlay.classList.add('hidden');
    refreshHud();
  }
});

// Deterministic Shot Showcase States (?shot=title|canal-hunt|loupe-turntable|after-ten-urgent)
function applyQueryShot() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot) {
    loadWorld(0, false);
    return;
  }

  if (shot === 'title') {
    loadWorld(0, false);
    ['w1-chimney', 'w1-boat'].forEach((id) => {
      state.foundIds.add(id);
      state.findOrder.push(id);
    });
    state.score = 450;
    state.streak = 2;
    state.timeLeft = 112;
    state.frozenTime = 2.2;
    renderDiffLog(els.diffLog, els.latestSpotted, state.world, state.findOrder);
    refreshHud();
  } else if (shot === 'canal-hunt') {
    loadWorld(7, true); // Venetian Book Quay (Set II, 10 diffs)
    ['w8-finial', 'w8-awning', 'w8-shutter', 'w8-lamp', 'w8-gondola'].forEach((id) => {
      state.foundIds.add(id);
      state.findOrder.push(id);
    });
    state.score = 1650;
    state.streak = 5;
    state.hits = 5;
    state.clicks = 5;
    state.timeLeft = 94;
    state.frozenTime = 2.8;
    const pt = projectDiff(state.world.P, state.world.diffs[8], 0);
    state.pointer = { x: 412, y: 268, inside: true, side: 'twin' };
    renderDiffLog(els.diffLog, els.latestSpotted, state.world, state.findOrder);
    refreshHud();
    requestAnimationFrame(() => {
      spawnFloatPopup(els.floatingLayer, canvasTwin, pt.x, pt.y - 24, '+400 · STREAK ×5!', 'good', true);
    });
  } else if (shot === 'loupe-turntable') {
    loadWorld(17, true); // Canal Lock Apothecary (Set V · 12 diffs) rotated SW!
    state.rot = 2; // VIEW: SW
    ['w18-lamp', 'w18-shutter', 'w18-pane', 'w18-tree'].forEach((id) => {
      state.foundIds.add(id);
      state.findOrder.push(id);
    });
    state.score = 1350;
    state.streak = 4;
    state.hits = 4;
    state.clicks = 4;
    state.hintsLeft = 2;
    state.timeLeft = 82;
    state.frozenTime = 1.6;
    const finialDiff = state.world.diffs.find((d) => d.id === 'w18-finial');
    const hintDiff = state.world.diffs.find((d) => d.id === 'w18-barge');
    if (finialDiff) {
      const fpt = projectDiff(state.world.P, finialDiff, state.rot);
      state.pointer = { x: fpt.x, y: fpt.y, inside: true, side: 'twin' };
    }
    state.loupeActive = true;
    if (hintDiff) {
      state.hintId = hintDiff.id;
      state.hintUntil = 99;
    }
    renderDiffLog(els.diffLog, els.latestSpotted, state.world, state.findOrder);
    refreshHud();
  } else if (shot === 'after-ten-urgent') {
    loadWorld(23, true); // Skyship Drydock Atelier (Set VI · 14 diffs) in Lantern Dusk!
    state.dusk = true;
    const foundList = [
      'w16-envelope', 'w16-gondola', 'w16-flag', 'w16-crane',
      'w16-foundry', 'w16-chimney', 'w16-atelierwin', 'w16-clock',
      'w16-tank', 'w16-scroll', 'w16-eastlamp',
    ];
    foundList.forEach((id) => {
      state.foundIds.add(id);
      state.findOrder.push(id);
    });
    state.score = 4150;
    state.streak = 6;
    state.hits = 11;
    state.clicks = 12;
    state.hintsLeft = 1;
    state.timeLeft = 18;
    state.frozenTime = 2.0;
    state.pointer = { x: 432, y: 245, inside: true, side: 'original' };
    renderDiffLog(els.diffLog, els.latestSpotted, state.world, state.findOrder);
    refreshHud();
  } else {
    loadWorld(0, true);
  }
}

let lastFrame = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;

  if (state.mode !== 'zen' && state.frozenTime === null && state.phase === 'playing' && els.galleryModal.classList.contains('hidden')) {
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
    refreshHud();
  }

  const animTime = state.frozenTime !== null ? state.frozenTime : now / 1000;
  if (state.hintId && animTime >= state.hintUntil) {
    state.hintId = null;
    refreshHud();
  }

  bufCtxOrig.setTransform(BUFFER_SCALE, 0, 0, BUFFER_SCALE, 0, 0);
  bufCtxOrig.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
  renderDioramaScene(bufCtxOrig, state.world, 'original', state.rot, state.dusk, animTime, state.world.P);

  bufCtxTwin.setTransform(BUFFER_SCALE, 0, 0, BUFFER_SCALE, 0, 0);
  bufCtxTwin.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
  renderDioramaScene(bufCtxTwin, state.world, 'twin', state.rot, state.dusk, animTime, state.world.P);

  ctxOrig.setTransform(2, 0, 0, 2, 0, 0);
  ctxOrig.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
  ctxOrig.drawImage(bufOrig, 0, 0, bufOrig.width, bufOrig.height, 0, 0, LOGICAL_W, LOGICAL_H);
  drawOverlays(ctxOrig, bufOrig, bufOrig, state, 'original', animTime);

  ctxTwin.setTransform(2, 0, 0, 2, 0, 0);
  ctxTwin.clearRect(0, 0, LOGICAL_W, LOGICAL_H);
  ctxTwin.drawImage(bufTwin, 0, 0, bufTwin.width, bufTwin.height, 0, 0, LOGICAL_W, LOGICAL_H);
  drawOverlays(ctxTwin, bufTwin, bufOrig, state, 'twin', animTime);

  requestAnimationFrame(loop);
}

window.__DIORAMA_API__ = {
  getWorlds: () => WORLDS.map((w) => ({ id: w.id, index: w.index, title: w.title, set: w.set, diffs: w.diffs })),
  getRotatedDiffs: (wi, rot = 0) => WORLDS[wi].diffs.map((d) => ({ ...d, ...projectDiff(WORLDS[wi].P, d, rot) })),
  loadWorld: (idx) => loadWorld(idx, true),
  setMode: (m) => setMode(m),
  setRot: (r) => {
    state.rot = ((r % 4) + 4) % 4;
    refreshHud();
  },
  setDusk: (val) => {
    state.dusk = Boolean(val);
    refreshHud();
  },
  freezeAt: (t) => {
    state.frozenTime = t;
  },
  getState: () => ({
    mode: state.mode,
    worldIndex: state.worldIndex,
    worldId: state.world.id,
    phase: state.phase,
    rot: state.rot,
    dusk: state.dusk,
    foundCount: state.foundIds.size,
    totalDiffs: state.world.diffs.length,
    score: state.score,
    streak: state.streak,
    timeLeft: state.timeLeft,
    hintsLeft: state.hintsLeft,
    loupeActive: state.loupeActive,
    blinkUntil: state.blinkUntil,
  }),
};

applyQueryShot();
requestAnimationFrame(loop);
