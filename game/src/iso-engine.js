// 2.5D Rotating Sunlit Isometric Diorama Engine, Painter's Sorter & Overlays
export const LOGICAL_W = 560, LOGICAL_H = 440, BUFFER_SCALE = 2.5, GRID_SIZE = 12, COMPASS = ['NE', 'SE', 'SW', 'NW'];
const TAU = Math.PI * 2, INK = 'rgba(20,26,38,0.34)';

export function createProjector(ox = 280, oy = 100, scale = 24.3) {
  const cos30 = 0.866;
  return {
    ox, oy, s: scale,
    p(wx, wy, wz = 0) {
      return { x: ox + (wx - wy) * cos30 * scale, y: oy + (wx + wy) * 0.5 * scale - wz * scale };
    },
  };
}

export function rotPoint(wx, wy, rot, size = GRID_SIZE) {
  const r = ((rot % 4) + 4) % 4;
  if (r === 1) return { x: wy, y: size - wx };
  if (r === 2) return { x: size - wx, y: size - wy };
  if (r === 3) return { x: size - wy, y: wx };
  return { x: wx, y: wy };
}

export function rotBox(x, y, dx, dy, rot, size = GRID_SIZE) {
  const a = rotPoint(x, y, rot, size), b = rotPoint(x + dx, y + dy, rot, size);
  return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), dx: Math.abs(b.x - a.x), dy: Math.abs(b.y - a.y) };
}

export function rotFace(dir, rot) {
  const vecs = { S: [0, 1], E: [1, 0], N: [0, -1], W: [-1, 0] };
  let [vx, vy] = vecs[dir] || [0, 1];
  for (let i = 0; i < ((rot % 4) + 4) % 4; i++) [vx, vy] = [vy, -vx];
  return vy === 1 ? 'left' : vx === 1 ? 'right' : null;
}

export const rotAxis = (axis, rot) => (rot % 2 === 1 ? (axis === 'x' ? 'y' : 'x') : axis);

export function diffAnchor(P, wx, wy, wz, r, id, label, category) {
  const pt = P.p(wx, wy, wz);
  return { id, wx, wy, wz, x: Math.round(pt.x * 10) / 10, y: Math.round(pt.y * 10) / 10, r, label, category };
}

export function projectDiff(P, d, rot) {
  const rp = rotPoint(d.wx, d.wy, rot, GRID_SIZE);
  return P.p(rp.x, rp.y, d.wz);
}

const BASE_P = createProjector();
const SETS = [
  ['SET I', 'Sunlit Harbors', 130],
  ['SET II', 'Civic Courtyards', 140],
  ['SET III', 'Horizons & Sanctuaries', 145],
  ['SET IV', 'Artisan Hamlets', 150],
  ['SET V', 'High Citadels', 150],
  ['SET VI', 'Master Guild Ateliers', 155],
];

export const makeWorld = (cfg) => {
  const P = BASE_P;
  const meta = cfg.s !== undefined ? SETS[cfg.s] : null;
  const set = cfg.set || (meta ? meta[0] : 'SET I');
  const setLabel = cfg.setLabel || (meta ? meta[1] : '');
  const duration = cfg.duration || (meta ? meta[2] : 140);
  const palette = cfg.palette || (cfg.sky ? { skyTop: cfg.sky[0], skyMid: cfg.sky[1], skyBot: cfg.sky[2], swatch: `linear-gradient(90deg,${cfg.sky[3]},${cfg.sky[4]},${cfg.sky[5]})`, mote: cfg.sky[6] } : {});
  const plinth = cfg.plinth || (cfg.pl ? { top: cfg.pl[0], earth1: cfg.pl[1], earth2: cfg.pl[2] } : {});
  return { ...cfg, set, setLabel, duration, palette, plinth, P, diffs: cfg.diffs || cfg.buildDiffs(P) };
};
export const da = (a, b, c, d, e, f, g, h) => typeof a === 'number' ? diffAnchor(BASE_P, a, b, c, d, e, f, g || 'Detail') : diffAnchor(a, b, c, d, e, f, g, h || 'Detail');
export const wt = (x, y, w, d, depth, shallow, deep, rim) => ({ x, y, w, d, depth, shallow, deep, rim });
export const pd = (x, y, w, d, c, tex = 'cobble', o = {}) => ({ x, y, w, d, c, tex, ...o });
export const B = (x, y, dx, dy, dz, c, roof, o = {}) => ({ k: 'bldg', x, y, dx, dy, dz, c, roof, ...o });
export const C = (x, y, r, h, c, o = {}) => ({ k: 'cyl', x, y, r, h, c, ...o });
export const Dm = (x, y, z, r, h, c, o = {}) => ({ k: 'dome', x, y, z, r, h, c, ...o });
export const T = (x, y, r, c, o = {}) => ({ k: 'tree', x, y, r, c, ...o });
export const Pn = (x, y, h, r, c, o = {}) => ({ k: 'pine', x, y, h, r, c, ...o });
export const Pl = (x, y, h, c, o = {}) => ({ k: 'palm', x, y, h, c, ...o });
export const Bt = (x, y, z, len, axis, c, o = {}) => ({ k: 'boat', x, y, z, len, axis, c, ...o });
export const Lt = (x, y, z, h, c, o = {}) => ({ k: 'lantern', x, y, z, h, c, ...o });
export const U = (x, y, z, r, a, o = {}) => ({ k: 'umb', x, y, z, r, a, ...o });
export const Fg = (x, y, z, h, c, o = {}) => ({ k: 'flag', x, y, z, h, c, ...o });
export const Bx = (x, y, dx, dy, z, dz, c, o = {}) => ({ k: 'box', x, y, dx, dy, z, dz, c, ...o });
export const Vn = (x, y, z, r, c, o = {}) => ({ k: 'vane', x, y, z, r, c, ...o });
export const Aw = (f, x, y, z, w, a, o = {}) => ({ t: 'awn', f, x, y, z, w, a, ...o });
export const Wn = (f, x, y, z, o = {}) => ({ t: 'win', f, x, y, z, ...o });
export const Dr = (f, x, y, c, o = {}) => ({ t: 'door', f, x, y, c, ...o });
export const Ck = (f, x, y, z, r, hDeg, altH, mDeg, altM) => ({ t: 'clock', f, x, y, z, r, hDeg, altH, mDeg, altM });

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function mixHex(hexA, hexB, t) {
  const [r1, g1, b1] = hexToRgb(hexA), [r2, g2, b2] = hexToRgb(hexB);
  return `rgb(${Math.round(r1 + (r2 - r1) * t)},${Math.round(g1 + (g2 - g1) * t)},${Math.round(b1 + (b2 - b1) * t)})`;
}

export function sunFaces(baseHex, dusk = false, strokeAlpha = 0.34) {
  return {
    top: dusk ? mixHex(baseHex, '#5E6B9C', 0.22) : mixHex(baseHex, '#FFFDF5', 0.22),
    left: dusk ? mixHex(baseHex, '#1D274A', 0.34) : baseHex,
    right: dusk ? mixHex(baseHex, '#0F152B', 0.5) : mixHex(baseHex, '#28324F', 0.32),
    ink: `rgba(18, 22, 34, ${dusk ? strokeAlpha + 0.12 : strokeAlpha})`,
  };
}

export function poly(ctx, pts, fill, stroke = null, lw = 0.85) {
  ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); }
}

const lineSeg = (ctx, a, b, col, lw = 1.5) => {
  ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
};
const dot = (ctx, x, y, r, fill, stroke = null, lw = 0.85) => {
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
};

export function drawBackdrop(ctx, palette, dusk, time) {
  const g = ctx.createLinearGradient(0, 0, 0, LOGICAL_H);
  if (dusk) {
    g.addColorStop(0, '#111730'); g.addColorStop(0.55, '#253055'); g.addColorStop(1, '#684461');
  } else {
    g.addColorStop(0, palette.skyTop); g.addColorStop(0.58, palette.skyMid); g.addColorStop(1, palette.skyBot);
  }
  ctx.fillStyle = g; ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

  if (dusk) {
    for (let i = 0; i < 24; i++) dot(ctx, ((i * 97 + 23) % 520) + 20, ((i * 53 + 17) % 135) + 14, 0.85 + Math.sin(time * 2.5 + i) * 0.45, 'rgba(255,248,220,0.78)');
    dot(ctx, 482, 46, 13.5, '#FEF08A'); dot(ctx, 488, 42, 11.5, '#141B36');
  } else {
    const sg = ctx.createRadialGradient(78, 50, 8, 78, 50, 245);
    sg.addColorStop(0, 'rgba(255,250,220,0.8)'); sg.addColorStop(0.45, 'rgba(255,232,175,0.24)'); sg.addColorStop(1, 'rgba(255,232,175,0)');
    ctx.fillStyle = sg; ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    poly(ctx, [{ x: 30, y: 0 }, { x: 110, y: 0 }, { x: 280, y: 310 }, { x: 170, y: 310 }], 'rgba(255,249,224,0.1)');
    poly(ctx, [{ x: 140, y: 0 }, { x: 210, y: 0 }, { x: 390, y: 290 }, { x: 305, y: 290 }], 'rgba(255,249,224,0.08)');
  }
  ctx.fillStyle = dusk ? 'rgba(18,22,42,0.34)' : 'rgba(120,145,178,0.16)';
  ctx.beginPath(); ctx.moveTo(0, 290); ctx.quadraticCurveTo(140, 242, 285, 278); ctx.quadraticCurveTo(430, 236, 560, 282); ctx.lineTo(560, LOGICAL_H); ctx.lineTo(0, LOGICAL_H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = dusk ? 'rgba(14,18,36,0.45)' : 'rgba(100,128,162,0.19)';
  ctx.beginPath(); ctx.moveTo(0, 342); ctx.quadraticCurveTo(135, 296, 265, 326); ctx.quadraticCurveTo(410, 286, 560, 330); ctx.lineTo(560, LOGICAL_H); ctx.lineTo(0, LOGICAL_H); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = dusk ? 'rgba(255,240,200,0.08)' : 'rgba(40,55,85,0.08)'; ctx.lineWidth = 1; ctx.strokeRect(8, 8, LOGICAL_W - 16, LOGICAL_H - 16);
  const drift = (time * 4.2) % (LOGICAL_W + 160), cCol = dusk ? 'rgba(165,175,215,0.16)' : 'rgba(255,253,246,0.72)';
  drawCloud(ctx, (drift + 36) % (LOGICAL_W + 140) - 70, 48, 0.85, cCol);
  drawCloud(ctx, (drift * 0.72 + 310) % (LOGICAL_W + 140) - 70, 70, 0.68, cCol);
  const mCol = dusk ? 'rgba(253,224,71,0.35)' : (palette.mote || 'rgba(255,252,240,0.55)');
  for (let i = 0; i < 10; i++) dot(ctx, ((i * 67 + time * (4 + (i % 3))) % (LOGICAL_W - 40)) + 20, ((i * 43 + Math.sin(time * 0.9 + i) * 14) % 240) + 30, 1.5, mCol);
}

function drawCloud(ctx, x, y, s, color) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  dot(ctx, 0, 0, 14, color); dot(ctx, 15, -4, 17, color); dot(ctx, 32, 0, 13, color);
  ctx.restore();
}

export function isoPlinth(ctx, P, colors, dusk) {
  const c = P.p(GRID_SIZE * 0.5, GRID_SIZE * 0.5, -1.72);
  ctx.fillStyle = dusk ? 'rgba(6, 8, 18, 0.38)' : 'rgba(18, 24, 38, 0.24)';
  ctx.beginPath(); ctx.ellipse(c.x + 6, c.y + 10, GRID_SIZE * P.s * 0.63, GRID_SIZE * P.s * 0.33, 0, 0, Math.PI * 2); ctx.fill();
  isoBox(ctx, P, 0.14, 0.14, -1.18, GRID_SIZE - 0.28, GRID_SIZE - 0.28, 0.68, colors.earth2, dusk);
  isoBox(ctx, P, 0, 0, -0.5, GRID_SIZE, GRID_SIZE, 0.5, colors.earth1, dusk, { topOverride: colors.top });
  ctx.fillStyle = dusk ? '#2B5B44' : '#5F9E54';
  for (let i = 1; i < 11; i += 2.2) {
    const p1 = P.p(i, GRID_SIZE, -0.02), p2 = P.p(GRID_SIZE, i, -0.02);
    ctx.beginPath(); ctx.arc(p1.x, p1.y + 2, 3.1, 0, Math.PI); ctx.fill();
    ctx.beginPath(); ctx.arc(p2.x, p2.y + 2, 2.9, 0, Math.PI); ctx.fill();
  }
}

export function isoBox(ctx, P, x, y, z, dx, dy, dz, baseHex, dusk = false, opts = {}) {
  const f = typeof baseHex === 'string' ? sunFaces(baseHex, dusk, opts.strokeAlpha) : baseHex;
  const topCol = opts.topOverride ? (dusk ? mixHex(opts.topOverride, '#20294B', 0.32) : opts.topOverride) : f.top;
  const p001 = P.p(x, y, z + dz), p101 = P.p(x + dx, y, z + dz), p111 = P.p(x + dx, y + dy, z + dz), p011 = P.p(x, y + dy, z + dz);
  const p100 = P.p(x + dx, y, z), p110 = P.p(x + dx, y + dy, z), p010 = P.p(x, y + dy, z);
  poly(ctx, [p011, p111, p110, p010], f.left, f.ink, opts.lw || 0.85);
  poly(ctx, [p101, p111, p110, p100], f.right, f.ink, opts.lw || 0.85);
  poly(ctx, [p001, p101, p111, p011], topCol, f.ink, opts.lw || 0.85);

  if (opts.courses) {
    for (let i = 1; i < opts.courses; i++) {
      const cz = z + (dz * i) / opts.courses;
      lineSeg(ctx, P.p(x, y + dy, cz), P.p(x + dx, y + dy, cz), 'rgba(20,26,38,0.14)', 0.65);
      lineSeg(ctx, P.p(x + dx, y + dy, cz), P.p(x + dx, y, cz), 'rgba(20,26,38,0.14)', 0.65);
    }
  }
  if (opts.tex === 'cobble' || opts.tex === 'tile') {
    const col = opts.tex === 'tile' ? 'rgba(255,255,255,0.22)' : 'rgba(30,36,52,0.14)';
    const step = opts.tex === 'tile' ? 0.7 : 0.85;
    for (let gx = step; gx < dx; gx += step) lineSeg(ctx, P.p(x + gx, y, z + dz), P.p(x + gx, y + dy, z + dz), col, 0.7);
    for (let gy = step; gy < dy; gy += step) lineSeg(ctx, P.p(x, y + gy, z + dz), P.p(x + dx, y + gy, z + dz), col, 0.7);
  } else if (opts.tex === 'plank') {
    for (let gy = 0.38; gy < dy; gy += 0.38) lineSeg(ctx, P.p(x, y + gy, z + dz), P.p(x + dx, y + gy, z + dz), 'rgba(40,24,12,0.22)', 0.7);
  }
}

export function isoWater(ctx, P, x, y, w, d, depth, time, colors, dusk) {
  const rim = dusk ? mixHex(colors.rim || '#C8BEA8', '#202948', 0.35) : (colors.rim || '#C8BEA8');
  const p000 = P.p(x, y, -depth), p100 = P.p(x + w, y, -depth), p010 = P.p(x, y + d, -depth);
  const p001 = P.p(x, y, 0), p101 = P.p(x + w, y, 0), p011 = P.p(x, y + d, 0);
  poly(ctx, [p001, p101, p100, p000], mixHex(rim, '#2B354B', 0.28), 'rgba(20,26,38,0.3)', 0.8);
  poly(ctx, [p001, p011, p010, p000], mixHex(rim, '#2B354B', 0.14), 'rgba(20,26,38,0.3)', 0.8);

  const wz = -depth * 0.44;
  const w0 = P.p(x, y, wz), w1 = P.p(x + w, y, wz), w2 = P.p(x + w, y + d, wz), w3 = P.p(x, y + d, wz);
  const g = ctx.createLinearGradient(w0.x, w0.y, w2.x, w2.y);
  g.addColorStop(0, dusk ? mixHex(colors.shallow || '#38BDF8', '#152A4A', 0.48) : (colors.shallow || '#38BDF8'));
  g.addColorStop(1, dusk ? mixHex(colors.deep || '#0E7490', '#0B162C', 0.56) : (colors.deep || '#0E7490'));
  poly(ctx, [w0, w1, w2, w3], g, 'rgba(14, 52, 68, 0.35)', 0.8);

  // Shore-foam highlight along recessed sunlit rim
  lineSeg(ctx, P.p(x + 0.08, y + 0.08, wz), P.p(x + w - 0.08, y + 0.08, wz), 'rgba(255, 255, 255, 0.48)', 1.4);
  lineSeg(ctx, P.p(x + 0.08, y + 0.08, wz), P.p(x + 0.08, y + d - 0.08, wz), 'rgba(255, 255, 255, 0.38)', 1.2);

  ctx.save();
  ctx.beginPath(); ctx.moveTo(w0.x, w0.y); ctx.lineTo(w1.x, w1.y); ctx.lineTo(w2.x, w2.y); ctx.lineTo(w3.x, w3.y); ctx.closePath(); ctx.clip();
  const n = Math.max(5, Math.floor((w + d) * 1.1));
  const waveCol = dusk ? 'rgba(253, 224, 71, 0.38)' : 'rgba(255, 255, 255, 0.44)';
  for (let i = 0; i < n; i++) {
    const rx = x + ((i * 1.37 + 0.35) % Math.max(0.7, w - 0.6));
    const ry = y + ((i * 0.91 + 0.25) % Math.max(0.7, d - 0.4));
    const wave = Math.sin(time * 2.1 + i * 1.4) * 0.16;
    lineSeg(ctx, P.p(rx + wave, ry, wz), P.p(rx + 0.52 + wave, ry, wz), waveCol, 1.1);
  }
  ctx.restore();
}

export function isoRoofGable(ctx, P, x, y, z, dx, dy, ridgeH, axis, roofHex, wallHex, dusk, shingles = 4) {
  const rf = sunFaces(roofHex, dusk), wf = sunFaces(wallHex, dusk), ov = 0.14;
  const trimCol = dusk ? 'rgba(30, 38, 60, 0.85)' : 'rgba(62, 42, 26, 0.55)';
  if (axis === 'x') {
    const midY = y + dy * 0.5;
    const r0 = P.p(x - ov, midY, z + ridgeH), r1 = P.p(x + dx + ov, midY, z + ridgeH);
    const b0 = P.p(x - ov, y + dy + ov, z), b1 = P.p(x + dx + ov, y + dy + ov, z);
    poly(ctx, [r0, r1, P.p(x + dx + ov, y - ov, z), P.p(x - ov, y - ov, z)], rf.right, rf.ink);
    poly(ctx, [P.p(x + dx, y, z), P.p(x + dx, y + dy, z), P.p(x + dx, midY, z + ridgeH)], wf.right, wf.ink);
    poly(ctx, [r0, r1, b1, b0], rf.top, rf.ink, 0.9);
    lineSeg(ctx, b0, b1, trimCol, 1.8);
    for (let i = 1; i < shingles; i++) {
      const t = i / shingles;
      lineSeg(ctx, P.p(x - ov, midY + (dy * 0.5 + ov) * t, z + ridgeH * (1 - t)), P.p(x + dx + ov, midY + (dy * 0.5 + ov) * t, z + ridgeH * (1 - t)), 'rgba(20,26,38,0.18)', 0.65);
    }
  } else {
    const midX = x + dx * 0.5;
    const r0 = P.p(midX, y - ov, z + ridgeH), r1 = P.p(midX, y + dy + ov, z + ridgeH);
    const b0 = P.p(x + dx + ov, y - ov, z), b1 = P.p(x + dx + ov, y + dy + ov, z);
    poly(ctx, [r0, r1, P.p(x - ov, y + dy + ov, z), P.p(x - ov, y - ov, z)], rf.top, rf.ink);
    poly(ctx, [P.p(x, y + dy, z), P.p(x + dx, y + dy, z), P.p(midX, y + dy, z + ridgeH)], wf.left, wf.ink);
    poly(ctx, [r0, r1, b1, b0], rf.right, rf.ink, 0.9);
    lineSeg(ctx, b0, b1, trimCol, 1.8);
    for (let i = 1; i < shingles; i++) {
      const t = i / shingles;
      lineSeg(ctx, P.p(midX + (dx * 0.5 + ov) * t, y - ov, z + ridgeH * (1 - t)), P.p(midX + (dx * 0.5 + ov) * t, y + dy + ov, z + ridgeH * (1 - t)), 'rgba(20,26,38,0.18)', 0.65);
    }
  }
}

export function isoRoofPyramid(ctx, P, x, y, z, dx, dy, h, roofHex, dusk, finialHex = null) {
  const rf = sunFaces(roofHex, dusk), ov = 0.14, apex = P.p(x + dx * 0.5, y + dy * 0.5, z + h);
  const p00 = P.p(x - ov, y - ov, z), p10 = P.p(x + dx + ov, y - ov, z), p11 = P.p(x + dx + ov, y + dy + ov, z), p01 = P.p(x - ov, y + dy + ov, z);
  poly(ctx, [p00, p10, apex], rf.top, rf.ink, 0.8);
  poly(ctx, [p00, p01, apex], rf.left, rf.ink, 0.8);
  poly(ctx, [p01, p11, apex], rf.top, rf.ink, 0.85);
  poly(ctx, [p10, p11, apex], rf.right, rf.ink, 0.85);
  lineSeg(ctx, p01, p11, 'rgba(42, 30, 20, 0.45)', 1.6);
  lineSeg(ctx, p10, p11, 'rgba(42, 30, 20, 0.55)', 1.6);
  if (finialHex) {
    const tip = P.p(x + dx * 0.5, y + dy * 0.5, z + h + 0.38);
    lineSeg(ctx, apex, tip, finialHex, 2);
    ctx.fillStyle = finialHex; ctx.beginPath(); ctx.arc(tip.x, tip.y, 2.5, 0, Math.PI * 2); ctx.fill();
  }
}

export function isoCylinder(ctx, P, cx, cy, z, r, h, bodyHex, dusk, topHex = null) {
  const segs = 16, bot = [], top = [];
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * TAU;
    bot.push(P.p(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z));
    top.push(P.p(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z + h));
  }
  const f = sunFaces(bodyHex, dusk);
  for (let i = 0; i < segs; i++) {
    const aMid = ((i + 0.5) / segs) * TAU;
    if (Math.cos(aMid) + Math.sin(aMid) > -0.18) poly(ctx, [top[i], top[i + 1], bot[i + 1], bot[i]], Math.cos(aMid) > Math.sin(aMid) ? f.right : f.left);
  }
  ctx.strokeStyle = f.ink; ctx.lineWidth = 0.8; ctx.beginPath();
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * TAU;
    if (Math.cos(a) + Math.sin(a) >= -0.22) (i === 0 ? ctx.moveTo(bot[i].x, bot[i].y) : ctx.lineTo(bot[i].x, bot[i].y));
  }
  ctx.stroke();
  poly(ctx, top.slice(0, segs), topHex || f.top, f.ink, 0.85);
}

export function isoDome(ctx, P, cx, cy, z, r, h, domeHex, dusk, ribs = 6, capHex = '#F4C95D') {
  const f = sunFaces(domeHex, dusk), center = P.p(cx, cy, z), rx = r * P.s * 1.22;
  ctx.save();
  const g = ctx.createLinearGradient(center.x - rx, center.y - h * P.s, center.x + rx, center.y);
  g.addColorStop(0, f.top); g.addColorStop(0.55, f.left); g.addColorStop(1, f.right);
  ctx.fillStyle = g; ctx.strokeStyle = f.ink; ctx.lineWidth = 0.95;
  ctx.beginPath(); ctx.ellipse(center.x, center.y, rx, r * P.s * 0.52, 0, 0, Math.PI, false);
  ctx.arc(center.x, center.y, rx, 0, Math.PI, true); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,253,244,0.34)'; ctx.lineWidth = 0.8;
  for (let i = 1; i < ribs; i++) {
    ctx.beginPath(); ctx.ellipse(center.x, center.y, Math.abs((i / ribs - 0.5) * 2) * rx * 0.92, rx, 0, Math.PI, 0, false); ctx.stroke();
  }
  if (capHex) dot(ctx, center.x, center.y - rx - 2.5, 3, capHex, f.ink);
  ctx.restore();
}

function drawWallFeature(ctx, P, cx, cy, z, w, h, face, fill, stroke, dusk, opts = {}) {
  const hw = w * 0.5, isL = face === 'left';
  const pts = isL
    ? [P.p(cx - hw, cy, z + h), P.p(cx + hw, cy, z + h), P.p(cx + hw, cy, z), P.p(cx - hw, cy, z)]
    : [P.p(cx, cy - hw, z + h), P.p(cx, cy + hw, z + h), P.p(cx, cy + hw, z), P.p(cx, cy - hw, z)];
  poly(ctx, pts, dusk && opts.lit ? '#FDE68A' : fill, stroke, 1.4);
  if (opts.lit) {
    // Stone window sill beneath recessed frame + crossbars
    const s0 = isL ? P.p(cx - hw - 0.06, cy, z - 0.04) : P.p(cx, cy - hw - 0.06, z - 0.04);
    const s1 = isL ? P.p(cx + hw + 0.06, cy, z - 0.04) : P.p(cx, cy + hw + 0.06, z - 0.04);
    lineSeg(ctx, s0, s1, '#D6CBB3', 2.2);
    lineSeg(ctx, { x: (pts[0].x + pts[1].x) * 0.5, y: (pts[0].y + pts[1].y) * 0.5 }, { x: (pts[2].x + pts[3].x) * 0.5, y: (pts[2].y + pts[3].y) * 0.5 }, stroke, 0.85);
  }
  if (dusk && opts.lit) {
    const mid = P.p(cx, cy, z + h * 0.5), rg = ctx.createRadialGradient(mid.x, mid.y, 1, mid.x, mid.y, 14);
    rg.addColorStop(0, 'rgba(253, 224, 71, 0.45)'); rg.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(mid.x, mid.y, 14, 0, Math.PI * 2); ctx.fill();
  }
  if (opts.shutter) {
    const sw = w * 0.34;
    if (isL) {
      poly(ctx, [P.p(cx - hw - sw, cy, z + h), P.p(cx - hw, cy, z + h), P.p(cx - hw, cy, z), P.p(cx - hw - sw, cy, z)], opts.shutter, 'rgba(20,26,38,0.35)', 0.7);
      poly(ctx, [P.p(cx + hw, cy, z + h), P.p(cx + hw + sw, cy, z + h), P.p(cx + hw + sw, cy, z), P.p(cx + hw, cy, z)], opts.shutter, 'rgba(20,26,38,0.35)', 0.7);
    } else {
      poly(ctx, [P.p(cx, cy - hw - sw, z + h), P.p(cx, cy - hw, z + h), P.p(cx, cy - hw, z), P.p(cx, cy - hw - sw, z)], opts.shutter, 'rgba(20,26,38,0.35)', 0.7);
      poly(ctx, [P.p(cx, cy + hw, z + h), P.p(cx, cy + hw + sw, z + h), P.p(cx, cy + hw + sw, z), P.p(cx, cy + hw, z)], opts.shutter, 'rgba(20,26,38,0.35)', 0.7);
    }
  }
  if (opts.flowerBox) {
    isoBox(ctx, P, isL ? cx - hw - 0.05 : cx - 0.04, isL ? cy - 0.04 : cy - hw - 0.05, z - 0.16, isL ? w + 0.1 : 0.24, isL ? 0.24 : w + 0.1, 0.16, '#8B5A3C', dusk);
    ctx.fillStyle = opts.flowerColor || '#F43F5E';
    for (let i = -1; i <= 1; i++) {
      const fp = isL ? P.p(cx + i * hw * 0.55, cy + 0.14, z + 0.04) : P.p(cx + 0.14, cy + i * hw * 0.55, z + 0.04);
      ctx.beginPath(); ctx.arc(fp.x, fp.y, 2.5, 0, Math.PI * 2); ctx.fill();
    }
  }
}

function drawAwningFeature(ctx, P, cx, cy, z, w, d, h, face, colA, colB) {
  const hw = w * 0.5;
  for (let i = 0; i < 4; i++) {
    const col = i % 2 === 0 ? colA : colB, t0 = -hw + (w * i) / 4, t1 = -hw + (w * (i + 1)) / 4;
    const pts = face === 'left'
      ? [P.p(cx + t0, cy, z + h), P.p(cx + t1, cy, z + h), P.p(cx + t1, cy + d, z), P.p(cx + t0, cy + d, z)]
      : [P.p(cx, cy + t0, z + h), P.p(cx, cy + t1, z + h), P.p(cx + d, cy + t1, z), P.p(cx + d, cy + t0, z)];
    poly(ctx, pts, col, 'rgba(20,26,38,0.28)', 0.65);
  }
}

function drawClockFeature(ctx, P, cx, cy, z, r, face, hDeg, mDeg, rim) {
  const c = P.p(cx, cy, z), rx = r * P.s * 0.78, ry = r * P.s;
  ctx.save(); ctx.translate(c.x, c.y); ctx.transform(1, face === 'left' ? 0.36 : -0.36, 0, 1, 0, 0);
  ctx.fillStyle = '#FFFDF7'; ctx.strokeStyle = rim || '#D97706'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  const hr = (hDeg - 90) * (Math.PI / 180), mr = (mDeg - 90) * (Math.PI / 180);
  ctx.strokeStyle = '#1E293B'; ctx.lineCap = 'round';
  ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(hr) * rx * 0.56, Math.sin(hr) * ry * 0.56); ctx.stroke();
  ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(mr) * rx * 0.8, Math.sin(mr) * ry * 0.8); ctx.stroke();
  ctx.restore();
}

function topoSortIso(items) {
  const n = items.length, adj = Array.from({ length: n }, () => []), deg = new Int16Array(n);
  for (let i = 0; i < n; i++) {
    const a = items[i];
    for (let j = i + 1; j < n; j++) {
      const b = items[j];
      if (a.z1 <= b.z0 + 0.04) { adj[i].push(j); deg[j]++; }
      else if (b.z1 <= a.z0 + 0.04) { adj[j].push(i); deg[i]++; }
      else {
        const ab = a.x1 <= b.x0 + 0.04 || a.y1 <= b.y0 + 0.04, ba = b.x1 <= a.x0 + 0.04 || b.y1 <= a.y0 + 0.04;
        if (ab && !ba) { adj[i].push(j); deg[j]++; } else if (ba && !ab) { adj[j].push(i); deg[i]++; }
      }
    }
  }
  const done = new Uint8Array(n), out = [];
  for (let step = 0; step < n; step++) {
    let pick = -1, best = Infinity;
    for (let pass = 0; pass < 2 && pick === -1; pass++) {
      for (let i = 0; i < n; i++) {
        if (done[i] || (pass === 0 && deg[i] > 0)) continue;
        const s = items[i].x0 + items[i].x1 + items[i].y0 + items[i].y1 + items[i].z0 * 0.2;
        if (s < best) { best = s; pick = i; }
      }
    }
    done[pick] = 1; out.push(items[pick]);
    for (const nxt of adj[pick]) deg[nxt]--;
  }
  return out;
}

function drawTreeObj(ctx, P, cx, cy, z, th, r, leafHex, dusk, blossomHex = null) {
  const sh = P.p(cx + 0.2, cy + 0.2, z + 0.02);
  ctx.fillStyle = 'rgba(20, 26, 44, 0.16)'; ctx.beginPath(); ctx.ellipse(sh.x, sh.y, r * P.s * 0.85, r * P.s * 0.42, 0, 0, Math.PI * 2); ctx.fill();
  isoBox(ctx, P, cx - 0.12, cy - 0.12, z, 0.24, 0.24, th, '#7A5236', dusk);
  const bl = dusk ? mixHex(leafHex, '#182442', 0.34) : leafHex;
  for (let i = 0; i < 4; i++) {
    const pt = P.p(cx + [0.2, -0.24, 0.1, 0][i], cy + [0.2, 0.16, -0.22, 0][i], z + th + r * [0.45, 0.52, 0.56, 0.82][i]);
    const col = [mixHex(bl, '#1C2540', 0.22), bl, mixHex(bl, '#FFFBEB', 0.08), mixHex(bl, '#FFFBEB', 0.18)][i];
    dot(ctx, pt.x, pt.y, r * [0.72, 0.74, 0.72, 0.82][i] * P.s, col, 'rgba(20,26,40,0.22)', 0.75);
  }
  if (blossomHex) {
    for (const [bx, by, bz] of [[-0.18, -0.14, 0.22], [0.22, 0.08, 0.14], [-0.04, 0.22, 0.08], [0.05, -0.18, 0.34]]) {
      const bp = P.p(cx + bx, cy + by, z + th + r * (0.65 + bz));
      dot(ctx, bp.x, bp.y, 2.3, blossomHex);
    }
  }
}

function drawPineObj(ctx, P, cx, cy, z, h, r, pineHex, dusk, snow = false) {
  isoBox(ctx, P, cx - 0.11, cy - 0.11, z, 0.22, 0.22, h * 0.3, '#6F4A32', dusk);
  for (let i = 0; i < 3; i++) {
    const tz = z + h * (0.24 + i * 0.22), tr = r * (1 - i * 0.22);
    isoRoofPyramid(ctx, P, cx - tr, cy - tr, tz, tr * 2, tr * 2, h * 0.34, snow && i === 2 ? '#F1F5F9' : mixHex(pineHex, '#FFFDF5', i * 0.08), dusk);
  }
}

function drawPalmObj(ctx, P, cx, cy, z, h, trunkHex, frondHex, dusk) {
  const b = P.p(cx, cy, z), t = P.p(cx + 0.15, cy - 0.1, z + h);
  ctx.strokeStyle = dusk ? mixHex(trunkHex, '#182038', 0.3) : trunkHex; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.quadraticCurveTo(b.x - 4, (b.y + t.y) * 0.5, t.x, t.y); ctx.stroke();
  ctx.strokeStyle = dusk ? mixHex(frondHex, '#182442', 0.3) : frondHex; ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2, tipX = t.x + Math.cos(a) * 17, tipY = t.y + Math.sin(a) * 9 + 4;
    ctx.beginPath(); ctx.moveTo(t.x, t.y); ctx.quadraticCurveTo((t.x + tipX) * 0.5, t.y - 5, tipX, tipY); ctx.stroke();
  }
}

function drawLanternObj(ctx, P, cx, cy, z, postH, glowHex, dusk, time) {
  const b = P.p(cx, cy, z), t = P.p(cx, cy, z + postH), rad = (dusk ? 20 : 12) * (1 + Math.sin(time * 3 + cx) * 0.1), rg = ctx.createRadialGradient(t.x, t.y, 1, t.x, t.y, rad);
  lineSeg(ctx, b, t, '#31394D', 1.9);
  rg.addColorStop(0, glowHex); rg.addColorStop(1, 'rgba(255,255,255,0)');
  dot(ctx, t.x, t.y, rad, rg); dot(ctx, t.x, t.y, 3.8, glowHex, '#1E2433');
}

function drawFlagObj(ctx, P, cx, cy, z, h, flagHex, time) {
  const b = P.p(cx, cy, z), t = P.p(cx, cy, z + h), wave = Math.sin(time * 4 + cx) * 2;
  lineSeg(ctx, b, t, '#334155', 1.6);
  poly(ctx, [t, { x: t.x + 14, y: t.y + 3.5 + wave }, { x: t.x, y: t.y + 8.5 }], flagHex, 'rgba(20,26,38,0.35)', 0.75);
}

function drawUmbrellaObj(ctx, P, cx, cy, z, r, colA, colB, dusk) {
  const b = P.p(cx, cy, z), t = P.p(cx, cy, z + 0.9), rx = r * P.s, ry = r * P.s * 0.56;
  lineSeg(ctx, b, t, '#78350F', 1.7);
  for (let i = 0; i < 6; i++) {
    const a0 = (i * Math.PI) / 3, a1 = ((i + 1) * Math.PI) / 3, raw = i % 2 === 0 ? colA : colB;
    poly(ctx, [{ x: t.x, y: t.y - 5.5 }, { x: t.x + Math.cos(a0) * rx, y: t.y + Math.sin(a0) * ry }, { x: t.x + Math.cos(a1) * rx, y: t.y + Math.sin(a1) * ry }], dusk ? mixHex(raw, '#1E2748', 0.25) : raw, 'rgba(20,26,38,0.28)', 0.7);
  }
}

function drawBoatObj(ctx, P, cx, cy, z, len, axis, hullHex, sailHex, cabinHex, dusk, time) {
  const bz = z + Math.sin(time * 2.1 + cx + cy) * 0.05, w = len * 0.4, lx = axis === 'x' ? len : w, ly = axis === 'x' ? w : len;
  isoBox(ctx, P, cx - lx * 0.5, cy - ly * 0.5, bz, lx, ly, 0.3, hullHex, dusk);
  const mb = P.p(cx, cy, bz + 0.3), mt = P.p(cx, cy, bz + 1.55);
  lineSeg(ctx, mb, mt, '#5C3D28', 2);
  if (sailHex) {
    const st = axis === 'x' ? P.p(cx + len * 0.44, cy, bz + 0.52) : P.p(cx, cy + len * 0.44, bz + 0.52);
    poly(ctx, [mt, st, P.p(cx, cy, bz + 0.48)], dusk ? mixHex(sailHex, '#334155', 0.2) : sailHex, 'rgba(20,26,38,0.32)', 0.85);
  }
  if (cabinHex) isoBox(ctx, P, cx - lx * 0.22, cy - ly * 0.22, bz + 0.3, lx * 0.44, ly * 0.44, 0.26, cabinHex, dusk);
}

function drawWindmillVanes(ctx, P, cx, cy, z, r, vaneHex, time) {
  const hub = P.p(cx, cy, z), px = r * P.s, ang = time * 0.65;
  for (let i = 0; i < 4; i++) {
    const a = ang + (i * Math.PI) / 2, tx = hub.x + Math.cos(a) * px, ty = hub.y + Math.sin(a) * px * 0.88;
    const nx = -Math.sin(a) * 4.5, ny = Math.cos(a) * 4.5;
    lineSeg(ctx, hub, { x: tx, y: ty }, '#473020', 1.8);
    poly(ctx, [
      { x: hub.x + Math.cos(a) * px * 0.2, y: hub.y + Math.sin(a) * px * 0.2 * 0.88 },
      { x: tx, y: ty }, { x: tx + nx, y: ty + ny },
      { x: hub.x + Math.cos(a) * px * 0.2 + nx, y: hub.y + Math.sin(a) * px * 0.2 * 0.88 + ny },
    ], vaneHex, 'rgba(20,26,38,0.35)', 0.75);
  }
  ctx.fillStyle = '#B45309'; ctx.beginPath(); ctx.arc(hub.x, hub.y, 3.6, 0, Math.PI * 2); ctx.fill();
}

export function drawSeagull(ctx, x, y, s = 1) {
  ctx.strokeStyle = '#F8FAFC'; ctx.lineWidth = 1.7 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 6 * s, y + 1); ctx.quadraticCurveTo(x - 2.5 * s, y - 3.5 * s, x, y);
  ctx.quadraticCurveTo(x + 2.5 * s, y - 3.5 * s, x + 6 * s, y + 1); ctx.stroke();
}

const pick = (val, twin, alt) => (twin && alt !== undefined ? alt : val);
const shouldShow = (item, twin) => !(((item.only === 'orig' || item.o === 1) && twin) || ((item.only === 'twin' || item.o === 2) && !twin));

export function renderDioramaScene(ctx, world, side, rot, dusk, time, P) {
  const twin = side === 'twin';
  drawBackdrop(ctx, world.palette, dusk, time);
  isoPlinth(ctx, P, world.plinth, dusk);

  const grounds = [];
  for (const w of world.waters || []) {
    if (!shouldShow(w, twin)) continue;
    const rb = rotBox(w.x, w.y, w.w, w.d, rot);
    grounds.push({ z: -0.5, d: rb.x + rb.y, draw: () => isoWater(ctx, P, rb.x, rb.y, rb.dx, rb.dy, w.depth || 0.56, time, w, dusk) });
  }
  for (const pad of world.pads || []) {
    if (!shouldShow(pad, twin)) continue;
    const rb = rotBox(pad.x, pad.y, pad.w, pad.d, rot);
    grounds.push({ z: pad.z || 0, d: rb.x + rb.y, draw: () => isoBox(ctx, P, rb.x, rb.y, pad.z || 0, rb.dx, rb.dy, pad.h || 0.12, pick(pad.c, twin, pad.alt), dusk, { tex: pad.tex }) });
  }
  grounds.sort((a, b) => a.z - b.z || a.d - b.d);
  for (const g of grounds) g.draw();

  const vols = [], pushVol = (x0, y0, z0, x1, y1, z1, draw) => vols.push({ x0, y0, z0, x1, y1, z1, draw });
  for (const it of world.items) {
    if (!shouldShow(it, twin)) continue;
    const k = it.k;
    if (k === 'bldg') {
      const rb = rotBox(it.x, it.y, it.dx, it.dy, rot), z0 = it.z || 0, wallCol = pick(it.c, twin, it.altC), roofCol = pick(it.roof, twin, it.altRoof), rH = it.rh || 0.9;
      pushVol(rb.x, rb.y, z0, rb.x + rb.dx, rb.y + rb.dy, z0 + it.dz + rH, () => {
        if (!it.noShadow) {
          const sh = it.dz * 0.22;
          poly(ctx, [P.p(rb.x + sh, rb.y + sh, z0 + 0.01), P.p(rb.x + rb.dx + sh, rb.y + sh, z0 + 0.01), P.p(rb.x + rb.dx + sh, rb.y + rb.dy + sh, z0 + 0.01), P.p(rb.x + sh, rb.y + rb.dy + sh, z0 + 0.01)], 'rgba(20, 26, 44, 0.16)');
        }
        isoBox(ctx, P, rb.x, rb.y, z0, rb.dx, rb.dy, it.dz, wallCol, dusk, { courses: it.courses || 3 });
        if (it.rType === 'pyr') isoRoofPyramid(ctx, P, rb.x, rb.y, z0 + it.dz, rb.dx, rb.dy, rH, roofCol, dusk, pick(it.finial, twin, it.altFinial));
        else if (it.rType !== 'flat') isoRoofGable(ctx, P, rb.x, rb.y, z0 + it.dz, rb.dx, rb.dy, rH, rotAxis(it.ax || it.axis || 'x', rot), roofCol, wallCol, dusk, 4);
        for (const feat of it.f || it.feats || []) {
          if (!shouldShow(feat, twin)) continue;
          const fFace = rotFace(feat.f, rot);
          if (!fFace) continue;
          const rp = rotPoint(feat.x, feat.y, rot);
          if (feat.t === 'win') drawWallFeature(ctx, P, rp.x, rp.y, z0 + feat.z, feat.w || 0.72, feat.h || 0.68, fFace, pick(feat.glass || '#BAE6FD', twin, feat.altGlass), '#5C3A21', dusk, { lit: true, shutter: pick(feat.shutter, twin, feat.altShutter), flowerBox: feat.flower ? (feat.flowerOnly === 'orig' ? !twin : true) : false, flowerColor: feat.flowerCol });
          else if (feat.t === 'door') drawWallFeature(ctx, P, rp.x, rp.y, z0 + (feat.z || 0), feat.w || 0.68, feat.h || 0.96, fFace, pick(feat.c || '#7C2D12', twin, feat.altC), 'rgba(20,26,38,0.55)', dusk);
          else if (feat.t === 'awn') drawAwningFeature(ctx, P, rp.x, rp.y, z0 + feat.z, feat.w || 1.5, feat.d || 0.56, feat.h || 0.38, fFace, pick(feat.a, twin, feat.altA), feat.b || '#FFFDF5');
          else if (feat.t === 'clock') drawClockFeature(ctx, P, rp.x, rp.y, z0 + feat.z, feat.r || 0.42, fFace, twin && feat.altH !== undefined ? feat.altH : feat.hDeg, twin && feat.altM !== undefined ? feat.altM : feat.mDeg, feat.rim);
        }
      });
    } else if (k === 'cyl') {
      const rp = rotPoint(it.x, it.y, rot), z0 = it.z || 0, r = it.r || 0.9;
      pushVol(rp.x - r, rp.y - r, z0, rp.x + r, rp.y + r, z0 + it.h + (it.rh || 0), () => {
        isoCylinder(ctx, P, rp.x, rp.y, z0, r, it.h, pick(it.c, twin, it.altC), dusk, pick(it.top, twin, it.altTop));
        if (it.roof) isoRoofPyramid(ctx, P, rp.x - r, rp.y - r, z0 + it.h, r * 2, r * 2, it.rh || 0.9, pick(it.roof, twin, it.altRoof), dusk, pick(it.finial, twin, it.altFinial));
        if (it.dome) isoDome(ctx, P, rp.x, rp.y, z0 + it.h, r, it.rh || 1.0, pick(it.dome, twin, it.altDome), dusk, 6, pick(it.finial, twin, it.altFinial));
      });
    } else if (k === 'dome') {
      const rp = rotPoint(it.x, it.y, rot), z0 = it.z || 0, r = it.r || 1.2;
      pushVol(rp.x - r, rp.y - r, z0, rp.x + r, rp.y + r, z0 + (it.h || 1.3), () => isoDome(ctx, P, rp.x, rp.y, z0, r, it.h || 1.3, pick(it.c, twin, it.altC), dusk, it.ribs || 6, pick(it.cap, twin, it.altCap)));
    } else if (k === 'tree') {
      const rp = rotPoint(it.x, it.y, rot), z0 = it.z || 0, r = it.r || 0.72;
      pushVol(rp.x - r, rp.y - r, z0, rp.x + r, rp.y + r, z0 + (it.th || 0.85) + r * 1.4, () => drawTreeObj(ctx, P, rp.x, rp.y, z0, it.th || 0.85, r, pick(it.c, twin, it.altC), dusk, pick(it.blossom, twin, it.altBlossom)));
    } else if (k === 'pine') {
      const rp = rotPoint(it.x, it.y, rot), z0 = it.z || 0, r = it.r || 0.62;
      pushVol(rp.x - r, rp.y - r, z0, rp.x + r, rp.y + r, z0 + (it.h || 2.1), () => drawPineObj(ctx, P, rp.x, rp.y, z0, it.h || 2.1, r, pick(it.c, twin, it.altC), dusk, it.snow));
    } else if (k === 'palm') {
      const rp = rotPoint(it.x, it.y, rot), z0 = it.z || 0;
      pushVol(rp.x - 0.5, rp.y - 0.5, z0, rp.x + 0.5, rp.y + 0.5, z0 + (it.h || 1.8), () => drawPalmObj(ctx, P, rp.x, rp.y, z0, it.h || 1.8, '#78350F', pick(it.c || '#16A34A', twin, it.altC), dusk));
    } else if (k === 'boat') {
      const rp = rotPoint(it.x, it.y, rot), ax = rotAxis(it.axis || 'x', rot), len = it.len || 1.7, w = len * 0.4;
      const lx = (ax === 'x' ? len : w) * 0.5, ly = (ax === 'x' ? w : len) * 0.5;
      pushVol(rp.x - lx, rp.y - ly, it.z, rp.x + lx, rp.y + ly, it.z + 1.5, () => drawBoatObj(ctx, P, rp.x, rp.y, it.z, len, ax, pick(it.c, twin, it.altC), pick(it.sail, twin, it.altSail), pick(it.cabin, twin, it.altCabin), dusk, time));
    } else if (k === 'lantern') {
      const rp = rotPoint(it.x, it.y, rot), z0 = it.z || 0;
      pushVol(rp.x - 0.25, rp.y - 0.25, z0, rp.x + 0.25, rp.y + 0.25, z0 + (it.h || 0.8), () => drawLanternObj(ctx, P, rp.x, rp.y, z0, it.h || 0.8, pick(it.c || '#FDE047', twin, it.altC), dusk, time));
    } else if (k === 'umb') {
      const rp = rotPoint(it.x, it.y, rot), z0 = it.z || 0, r = it.r || 0.78;
      pushVol(rp.x - r, rp.y - r, z0, rp.x + r, rp.y + r, z0 + 1.1, () => drawUmbrellaObj(ctx, P, rp.x, rp.y, z0, r, pick(it.a, twin, it.altA), it.b || '#FFFDF7', dusk));
    } else if (k === 'flag') {
      const rp = rotPoint(it.x, it.y, rot), z0 = it.z || 0;
      pushVol(rp.x - 0.2, rp.y - 0.2, z0, rp.x + 0.2, rp.y + 0.2, z0 + (it.h || 0.7), () => drawFlagObj(ctx, P, rp.x, rp.y, z0, it.h || 0.7, pick(it.c, twin, it.altC), time));
    } else if (k === 'box') {
      const rb = rotBox(it.x, it.y, it.dx, it.dy, rot), z0 = it.z || 0;
      pushVol(rb.x, rb.y, z0, rb.x + rb.dx, rb.y + rb.dy, z0 + it.dz, () => isoBox(ctx, P, rb.x, rb.y, z0, rb.dx, rb.dy, it.dz, pick(it.c, twin, it.altC), dusk, { courses: it.courses, tex: it.tex }));
    } else if (k === 'vane') {
      const rp = rotPoint(it.x, it.y, rot);
      pushVol(rp.x - 0.2, rp.y - 0.2, it.z, rp.x + 0.2, rp.y + 0.2, it.z + 1.2, () => drawWindmillVanes(ctx, P, rp.x, rp.y, it.z, it.r || 1.25, pick(it.c, twin, it.altC), time));
    } else if (k === 'custom') {
      const rp = rotPoint(it.x, it.y, rot), z0 = it.z || 0;
      pushVol(rp.x - 0.4, rp.y - 0.4, z0, rp.x + 0.4, rp.y + 0.4, z0 + (it.h || 1.0), () => it.draw(ctx, P, rp.x, rp.y, z0, twin, rot, dusk, time));
    }
  }
  for (const v of topoSortIso(vols)) v.draw();

  if (world.gulls) {
    const gx = 402 + Math.sin(time * 0.9) * 14;
    drawSeagull(ctx, gx, 62 + Math.cos(time * 1.4) * 4, 0.95);
    drawSeagull(ctx, gx + 22, 74 + Math.sin(time * 1.2) * 3.5, 0.74);
  }
}

export function drawOverlays(ctx, sourceBuf, origBuf, state, side, time) {
  const { world, foundIds, findOrder, hintId, hintUntil, pointer, loupeActive, blinkUntil, rot, sparkles, missMark } = state;
  const isBlinking = time < blinkUntil && side === 'twin' && Math.floor((blinkUntil - time) * 6) % 2 === 0;

  if ((loupeActive || time < blinkUntil) && pointer.inside) {
    const lx = pointer.x, ly = pointer.y, rad = 52, zoom = loupeActive ? 2.5 : 1.8, sampleBuf = isBlinking ? origBuf : sourceBuf;
    ctx.save(); ctx.shadowColor = 'rgba(10,15,25,0.52)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4;
    dot(ctx, lx, ly, rad, '#000'); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, rad, 0, TAU); ctx.clip();
    const srcRad = rad / zoom;
    ctx.drawImage(sampleBuf, (lx - srcRad) * BUFFER_SCALE, (ly - srcRad) * BUFFER_SCALE, srcRad * 2 * BUFFER_SCALE, srcRad * 2 * BUFFER_SCALE, lx - rad, ly - rad, rad * 2, rad * 2);
    const sheen = ctx.createRadialGradient(lx - rad * 0.35, ly - rad * 0.35, 4, lx, ly, rad);
    sheen.addColorStop(0, 'rgba(255,255,255,0.22)'); sheen.addColorStop(0.55, 'rgba(255,255,255,0.02)'); sheen.addColorStop(1, 'rgba(15,23,42,0.14)');
    ctx.fillStyle = sheen; ctx.fillRect(lx - rad, ly - rad, rad * 2, rad * 2);
    const retCol = isBlinking ? 'rgba(52,211,153,0.9)' : 'rgba(253,224,71,0.85)';
    lineSeg(ctx, { x: lx - 10, y: ly }, { x: lx + 10, y: ly }, retCol, 1);
    lineSeg(ctx, { x: lx, y: ly - 10 }, { x: lx, y: ly + 10 }, retCol, 1);
    ctx.restore();
    ctx.save();
    dot(ctx, lx, ly, rad, null, isBlinking ? '#10B981' : '#B45309', 4.5);
    dot(ctx, lx, ly, rad - 1, null, '#FDE047', 1.4);
    ctx.fillStyle = '#181D27'; ctx.strokeStyle = '#FDE047'; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.roundRect(lx + rad * 0.44, ly + rad * 0.56, 38, 17, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FEF08A'; ctx.font = 'bold 10px "Segoe UI", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(isBlinking ? 'BLINK' : `${zoom.toFixed(1)}×`, lx + rad * 0.44 + 19, ly + rad * 0.56 + 8.5);
    ctx.restore();
  }

  findOrder.forEach((id, idx) => {
    const d = world.diffs.find((item) => item.id === id);
    if (!d) return;
    const pt = projectDiff(world.P, d, rot), rad = Math.max(17, d.r * 0.7), bx = pt.x + rad * 0.72, by = pt.y - rad * 0.72;
    dot(ctx, pt.x, pt.y, rad, 'rgba(16,185,129,0.14)', 'rgba(255,253,245,0.9)', 4.2);
    dot(ctx, pt.x, pt.y, rad, null, '#059669', 2.4);
    dot(ctx, bx, by, 9, '#059669', '#FDE047', 1.5);
    ctx.fillStyle = '#FFFFFF'; ctx.font = '800 9.5px "Segoe UI", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(idx + 1), bx, by + 0.5);
  });

  if (hintId && time < hintUntil && !foundIds.has(hintId)) {
    const hd = world.diffs.find((item) => item.id === hintId);
    if (hd) {
      const pt = projectDiff(world.P, hd, rot), pulse = (time * 1.45) % 1;
      ctx.save();
      for (const off of [0, 0.5]) {
        const p = (pulse + off) % 1;
        ctx.strokeStyle = `rgba(250, 204, 21, ${0.95 * (1 - p)})`; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, 16 + p * 26, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 24, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
  }

  for (const sp of sparkles) {
    const p = (time - sp.t0) / 0.75;
    if (p < 0 || p > 1) continue;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + sp.seed, dist = 7 + p * 30;
      ctx.fillStyle = i % 2 === 0 ? `rgba(253, 224, 71, ${1 - p})` : `rgba(52, 211, 153, ${1 - p})`;
      ctx.beginPath(); ctx.arc(sp.x + Math.cos(a) * dist, sp.y + Math.sin(a) * dist, 3 * (1 - p * 0.5), 0, Math.PI * 2); ctx.fill();
    }
  }

  if (missMark && time < missMark.until) {
    const col = `rgba(239, 68, 68, ${Math.max(0, (missMark.until - time) / 0.55)})`;
    lineSeg(ctx, { x: missMark.x - 8, y: missMark.y - 8 }, { x: missMark.x + 8, y: missMark.y + 8 }, col, 3);
    lineSeg(ctx, { x: missMark.x + 8, y: missMark.y - 8 }, { x: missMark.x - 8, y: missMark.y + 8 }, col, 3);
  }

  if (pointer.inside && !loupeActive && time >= blinkUntil) {
    const col = pointer.side === side ? 'rgba(24, 30, 44, 0.55)' : 'rgba(234, 179, 8, 0.85)';
    ctx.strokeStyle = col; ctx.lineWidth = 1.25; ctx.beginPath(); ctx.arc(pointer.x, pointer.y, 11, 0, Math.PI * 2); ctx.stroke();
    lineSeg(ctx, { x: pointer.x - 16, y: pointer.y }, { x: pointer.x - 5, y: pointer.y }, col, 1.25);
    lineSeg(ctx, { x: pointer.x + 5, y: pointer.y }, { x: pointer.x + 16, y: pointer.y }, col, 1.25);
    lineSeg(ctx, { x: pointer.x, y: pointer.y - 16 }, { x: pointer.x, y: pointer.y - 5 }, col, 1.25);
    lineSeg(ctx, { x: pointer.x, y: pointer.y + 5 }, { x: pointer.x, y: pointer.y + 16 }, col, 1.25);
  }
}
