import { COMPASS, rotPoint } from './iso-engine.js';

export const MODE_META = {
  campaign: { label: 'CAMPAIGN', mult: 1, hints: 3 },
  blitz: { label: '60s BLITZ', mult: 1.5, hints: 2 },
  zen: { label: 'ZEN', mult: 0.75, hints: 5 },
};

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export function syncModePills(mode) {
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });
}

export function computeStars(state, won) {
  if (!won) return 0;
  const acc = state.clicks === 0 ? 100 : Math.round((state.hits / state.clicks) * 100);
  if (state.mode === 'zen') return acc >= 90 ? 3 : acc >= 70 ? 2 : 1;
  const hi = state.mode === 'blitz' ? 20 : 55, mid = state.mode === 'blitz' ? 8 : 25;
  return state.timeLeft >= hi && acc >= 80 ? 3 : state.timeLeft >= mid ? 2 : 1;
}

function describeDiffClue(label) {
  if (/Boat|Skiff|Barge|Sail|Gondola/i.test(label)) return ['VESSEL', `"${label} trim modified on twin"`];
  if (/Awning|Canopy/i.test(label)) return ['AWNING', `"${label} stripe shifted between twins"`];
  if (/Shutter/i.test(label)) return ['SHUTTER', `"${label} painted alternate hue on twin"`];
  if (/Clock/i.test(label)) return ['CLOCK', `"${label} hand angle rotated on twin"`];
  if (/Lamp|Lantern|Beacon/i.test(label)) return ['LANTERN', `"${label} glow hue shifted on twin"`];
  if (/Dome|Roof/i.test(label)) return ['ROOF', `"${label} pitch finish changed on twin"`];
  if (/Door|Shoji|Pane|Glass|Skylight|Window/i.test(label)) return ['FACADE', `"${label} trim altered between twins"`];
  if (/Flower|Blossom|Tree|Maple|Citrus|Pine|Palm|Lotus|Olive|Ginkgo|Sakura/i.test(label)) return ['BOTANY', `"${label} blooms changed on twin"`];
  if (/Parasol|Umbrella/i.test(label)) return ['PARASOL', `"${label} stripe palette swapped"`];
  if (/Flag|Pennant|Banner/i.test(label)) return ['BANNER', `"${label} pennant altered on twin"`];
  return ['PROP', `"${label} missing or shifted on twin"`];
}

export function updateHud(els, state) {
  const { world, foundIds, score, streak, timeLeft, hintsLeft, hintActive, loupeActive, dusk, rot, clicks, hits, mode } = state;
  const total = world.diffs.length, found = foundIds.size, remain = total - found, dir = COMPASS[rot];

  els.worldBadge.textContent = `${world.set} · ${String(world.index).padStart(2, '0')}/24`;
  els.sceneTitleLeft.textContent = `${String(world.index).padStart(2, '0')} · ${world.title}`;
  els.sceneSubtitleRight.textContent = world.subtitle;

  els.foundCount.textContent = String(found);
  els.remainCount.textContent = String(remain);
  els.scoreVal.textContent = score.toLocaleString('en-US');

  const past10 = found >= 10;
  els.escalatePill.textContent = past10 ? 'PAST 10 ×2 ACTIVE' : 'FIRST 10: +100 · PAST 10: ×2';
  els.escalatePill.classList.toggle('past10', past10);

  if (streak >= 2) {
    els.streakPill.textContent = `STREAK ×${streak}`;
    els.streakPill.classList.remove('hidden');
  } else {
    els.streakPill.classList.add('hidden');
  }

  const acc = clicks === 0 ? 100 : Math.round((hits / clicks) * 100);
  els.accuracyBadge.textContent = `${acc}% ACC`;

  const maxTime = mode === 'blitz' ? 60 : world.duration;
  els.timerVal.textContent = mode === 'zen' ? '∞ ZEN' : formatTime(timeLeft);
  els.timerBar.style.width = mode === 'zen' ? '100%' : `${Math.max(0, Math.min(100, (timeLeft / maxTime) * 100))}%`;

  const urgent = mode !== 'zen' && timeLeft <= 25 && state.phase === 'playing';
  els.timerPill.classList.toggle('urgent', urgent);
  els.stageWrap.classList.toggle('urgent', urgent);

  const backCount = remain > 0 ? world.diffs.filter((d) => {
    if (foundIds.has(d.id)) return false;
    const rp = rotPoint(d.wx, d.wy, rot);
    return rp.x + rp.y < 9.5;
  }).length : 0;

  els.compassBadge.textContent = `VIEW: ${dir} · Q/E`;
  els.turnaroundBadge.textContent = `↻ ${backCount} round back`;
  els.turnaroundBadge.classList.toggle('hidden', backCount === 0);

  els.duskLabel.textContent = dusk ? 'Dusk' : 'Day';
  els.btnDusk.classList.toggle('dusk-on', dusk);

  els.hintCharges.textContent = String(hintsLeft);
  els.btnHint.disabled = hintsLeft <= 0 || remain === 0;
  els.btnHint.classList.toggle('radar-on', hintActive);
  els.btnLoupe.classList.toggle('active', loupeActive);
  els.panelHintStatus.textContent = `${loupeActive ? '2.5× Loupe' : hintActive ? 'Radar Active' : 'Sync Crosshair'} · ${dir}`;
}

export function renderDiffLog(container, latestEl, catEl, world, findOrder) {
  container.innerHTML = '';
  const foundSet = new Set(findOrder), total = world.diffs.length;

  if (findOrder.length === 0) {
    catEl.textContent = 'INSPECT';
    latestEl.textContent = `Inspect ${total} differences · Rotate [Q]/[E]`;
  } else {
    const lastId = findOrder[findOrder.length - 1];
    const lastDiff = world.diffs.find((d) => d.id === lastId);
    if (lastDiff) {
      const [cat, clue] = describeDiffClue(lastDiff.label);
      catEl.textContent = cat;
      latestEl.textContent = `✓ #${findOrder.length} ${clue}`;
    }
  }

  const compact = total > 8;
  findOrder.forEach((id, idx) => {
    const d = world.diffs.find((item) => item.id === id);
    if (!d) return;
    const chip = document.createElement('div');
    chip.className = 'log-chip found';
    chip.title = d.label;
    chip.innerHTML = compact
      ? `<span class="log-num">${idx + 1}</span><span class="log-tag-text">✓</span>`
      : `<span class="log-num">${idx + 1}</span><span class="log-tag-text">${d.label}</span>`;
    container.appendChild(chip);
  });

  const remainCount = total - foundSet.size;
  for (let i = 0; i < remainCount; i++) {
    const num = foundSet.size + i + 1;
    const chip = document.createElement('div');
    chip.className = 'log-chip unfound';
    chip.innerHTML = compact
      ? `<span class="log-num">${num}</span>`
      : `<span class="log-num">${num}</span><span class="log-tag-text">Unfound</span>`;
    container.appendChild(chip);
  }
}

export function renderGallery(grid, progressEl, worlds, currentIndex, records, onSelect) {
  grid.innerHTML = '';
  let totalFound = 0, totalDiffs = 0, totalStars = 0;

  worlds.forEach((w, idx) => {
    totalDiffs += w.diffs.length;
    const rec = records[w.id] || { bestFound: 0, stars: 0, bestScore: 0 };
    totalFound += rec.bestFound;
    totalStars += rec.stars;

    const card = document.createElement('button');
    card.type = 'button';
    card.className = `world-card ${idx === currentIndex ? 'current' : ''}`;
    card.innerHTML = `
      <div class="world-card-top"><span class="tier-pill">${w.set}</span><span>${'★'.repeat(rec.stars) + '☆'.repeat(3 - rec.stars)}</span></div>
      <div class="world-swatch" style="background:${w.palette.swatch}"></div>
      <div class="world-card-title">${String(w.index).padStart(2, '0')} · ${w.title}</div>
      <div class="world-card-meta"><span>${w.diffs.length} diffs</span><span>${rec.bestScore > 0 ? `${rec.bestScore} pts` : 'Unplayed'}</span></div>
    `;
    card.addEventListener('click', () => onSelect(idx));
    grid.appendChild(card);
  });

  progressEl.textContent = `${totalFound} / ${totalDiffs} · ${totalStars} / 72 ★`;
}

export function spawnFloatPopup(layer, canvasEl, lx, ly, text, kind = 'good', pinned = false) {
  const layerRect = layer.getBoundingClientRect(), rect = canvasEl.getBoundingClientRect();
  const px = rect.left - layerRect.left + (lx / 560) * rect.width;
  const py = rect.top - layerRect.top + (ly / 440) * rect.height;

  const el = document.createElement('div');
  el.className = `float-pop ${kind}${pinned ? ' pinned' : ''}`;
  el.textContent = text;
  el.style.left = `${px}px`;
  el.style.top = `${py}px`;
  layer.appendChild(el);
  if (!pinned) window.setTimeout(() => el.remove(), 1100);
}

export function showSummaryModal(els, state, won) {
  const { world, foundIds, score, timeLeft, clicks, hits, bestStreak, mode } = state;
  const acc = clicks === 0 ? 100 : Math.round((hits / clicks) * 100), stars = computeStars(state, won);

  els.summaryKicker.textContent = won ? `${world.set} · DIORAMA VERIFIED` : `${world.set} · SANDGLASS EXPIRED`;
  els.summaryHeading.textContent = won ? `${world.title} Cleared!` : `Time Up — ${foundIds.size}/${world.diffs.length} Found`;
  els.summaryStars.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  els.summarySub.textContent = won
    ? (mode === 'zen' ? `All ${world.diffs.length} differences spotted at ${acc}% accuracy.` : `All ${world.diffs.length} differences spotted with ${formatTime(timeLeft)} left.`)
    : `You uncovered ${foundIds.size} of ${world.diffs.length} differences before dusk.`;

  els.summaryStats.innerHTML = `
    <div class="sum-box"><span>TOTAL SCORE</span><strong>${score.toLocaleString('en-US')}</strong></div>
    <div class="sum-box"><span>ACCURACY</span><strong>${acc}%</strong></div>
    <div class="sum-box"><span>BEST STREAK</span><strong>×${Math.max(1, bestStreak)}</strong></div>
  `;
  els.summaryModal.classList.remove('hidden');
}
