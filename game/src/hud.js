import { COMPASS } from './iso-engine.js';

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export function updateHud(els, state) {
  const { world, foundIds, score, streak, timeLeft, hintsLeft, hintActive, loupeActive, dusk, rot, clicks, hits } = state;
  const total = world.diffs.length;
  const found = foundIds.size;
  const remain = total - found;
  const dir = COMPASS[rot];

  els.worldBadge.textContent = `${world.set} · ${String(world.index).padStart(2, '0')}/16`;
  els.sceneTitleLeft.textContent = `${String(world.index).padStart(2, '0')} · ${world.title}`;
  els.sceneSubtitleRight.textContent = world.subtitle;

  els.foundCount.textContent = String(found);
  els.totalCount.textContent = String(total);
  els.remainCount.textContent = String(remain);
  els.scoreVal.textContent = score.toLocaleString('en-US');

  if (streak >= 2) {
    els.streakPill.textContent = `STREAK ×${streak}`;
    els.streakPill.classList.remove('hidden');
  } else {
    els.streakPill.classList.add('hidden');
  }

  const acc = clicks === 0 ? 100 : Math.round((hits / clicks) * 100);
  els.accuracyBadge.textContent = `${acc}% ACC`;

  els.timerVal.textContent = formatTime(timeLeft);
  const pct = Math.max(0, Math.min(100, (timeLeft / world.duration) * 100));
  els.timerBar.style.width = `${pct}%`;

  const urgent = timeLeft <= 25 && state.phase === 'playing';
  els.timerPill.classList.toggle('urgent', urgent);
  els.stageWrap.classList.toggle('urgent', urgent);

  els.compassBadge.textContent = `VIEW: ${dir}`;
  els.duskLabel.textContent = dusk ? 'Dusk' : 'Day';
  els.btnDusk.classList.toggle('dusk-on', dusk);

  els.hintCharges.textContent = String(hintsLeft);
  els.btnHint.disabled = hintsLeft <= 0 || remain === 0;
  els.btnHint.classList.toggle('radar-on', hintActive);
  els.btnLoupe.classList.toggle('active', loupeActive);
  els.panelHintStatus.textContent = `${loupeActive ? '2.5× Loupe' : hintActive ? 'Radar Active' : 'Sync Crosshair'} · ${dir}`;
}

export function renderDiffLog(container, latestEl, world, findOrder) {
  container.innerHTML = '';
  const foundSet = new Set(findOrder);
  const total = world.diffs.length;

  if (findOrder.length === 0) {
    latestEl.textContent = `Inspect ${total} diffs · Rotate [Q]/[E]`;
  } else {
    const lastId = findOrder[findOrder.length - 1];
    const lastDiff = world.diffs.find((d) => d.id === lastId);
    latestEl.textContent = lastDiff ? `✓ #${findOrder.length} ${lastDiff.label}` : 'Spotted!';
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

export function renderTitleChips(container, worlds, currentId, onPick) {
  container.innerHTML = '';
  for (const idx of [0, 7, 11, 15]) {
    const w = worlds[idx];
    if (!w) continue;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `mini-world-chip ${w.id === currentId ? 'selected' : ''}`;
    btn.innerHTML = `
      <div class="mini-chip-tier">${w.set} · ${w.diffs.length} DIFFS</div>
      <div class="mini-chip-name">${w.title}</div>
      <div class="mini-chip-meta">${w.setLabel.split(' ')[0]}</div>
    `;
    btn.addEventListener('click', () => onPick(idx));
    container.appendChild(btn);
  }
}

export function renderGallery(grid, progressEl, worlds, currentIndex, records, onSelect) {
  grid.innerHTML = '';
  let totalFound = 0;
  let totalDiffs = 0;

  worlds.forEach((w, idx) => {
    totalDiffs += w.diffs.length;
    const rec = records[w.id] || { bestFound: 0, stars: 0, bestScore: 0 };
    totalFound += rec.bestFound;

    const card = document.createElement('button');
    card.type = 'button';
    card.className = `world-card ${idx === currentIndex ? 'current' : ''}`;
    card.innerHTML = `
      <div class="world-card-top">
        <span class="tier-pill">${w.set}</span>
        <span>${'★'.repeat(rec.stars) + '☆'.repeat(3 - rec.stars)}</span>
      </div>
      <div class="world-swatch" style="background:${w.palette.swatch}"></div>
      <div class="world-card-title">${String(w.index).padStart(2, '0')} · ${w.title}</div>
      <div class="world-card-meta">
        <span>${w.diffs.length} diffs</span>
        <span>${rec.bestScore > 0 ? `${rec.bestScore} pts` : 'Unplayed'}</span>
      </div>
    `;
    card.addEventListener('click', () => onSelect(idx));
    grid.appendChild(card);
  });

  progressEl.textContent = `${totalFound} / ${totalDiffs} Discovered`;
}

export function spawnFloatPopup(layer, canvasEl, lx, ly, text, kind = 'good', pinned = false) {
  const layerRect = layer.getBoundingClientRect();
  const rect = canvasEl.getBoundingClientRect();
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
  const { world, foundIds, score, timeLeft, clicks, hits, bestStreak } = state;
  const acc = clicks === 0 ? 100 : Math.round((hits / clicks) * 100);
  const stars = won ? (timeLeft >= 55 && acc >= 80 ? 3 : timeLeft >= 25 ? 2 : 1) : 0;

  els.summaryKicker.textContent = won ? `${world.set} · DIORAMA VERIFIED` : `${world.set} · SANDGLASS EXPIRED`;
  els.summaryHeading.textContent = won ? `${world.title} Cleared!` : `Time Up — ${foundIds.size}/${world.diffs.length} Found`;
  els.summaryStars.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  els.summarySub.textContent = won
    ? `All ${world.diffs.length} architectural differences spotted with ${formatTime(timeLeft)} left.`
    : `You uncovered ${foundIds.size} of ${world.diffs.length} subtle differences before dusk.`;

  els.summaryStats.innerHTML = `
    <div class="sum-box"><span>TOTAL SCORE</span><strong>${score.toLocaleString('en-US')}</strong></div>
    <div class="sum-box"><span>ACCURACY</span><strong>${acc}%</strong></div>
    <div class="sum-box"><span>BEST STREAK</span><strong>×${Math.max(1, bestStreak)}</strong></div>
  `;
  els.summaryModal.classList.remove('hidden');
}
