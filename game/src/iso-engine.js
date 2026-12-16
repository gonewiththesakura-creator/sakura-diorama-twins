// 2.5D Sunlit Isometric Diorama Engine & Overlay Renderer

export const LOGICAL_W = 560;
export const LOGICAL_H = 440;
export const BUFFER_SCALE = 2.25;

export function createProjector(ox, oy, scale = 18) {
  const cos30 = 0.866;
  const sin30 = 0.5;
  return {
    ox,
    oy,
    s: scale,
    p(wx, wy, wz = 0) {
      return {
        x: ox + (wx - wy) * cos30 * scale,
        y: oy + (wx + wy) * sin30 * scale - wz * scale,
      };
    },
  };
}

export function diffAnchor(P, wx, wy, wz, r, id, label, category) {
  const pt = P.p(wx, wy, wz);
  return {
    id,
    x: Math.round(pt.x * 10) / 10,
    y: Math.round(pt.y * 10) / 10,
    r,
    label,
    category,
  };
}

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function mixHex(hexA, hexB, t) {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const r = Math.round(r1 + (r2 - r1) * t);
  const g = Math.round(g1 + (g2 - g1) * t);
  const b = Math.round(b1 + (b2 - b1) * t);
  return `rgb(${r},${g},${b})`;
}

export function sunFaces(baseHex, strokeAlpha = 0.34) {
  return {
    top: mixHex(baseHex, '#FFFDF5', 0.22),
    left: baseHex,
    right: mixHex(baseHex, '#28324F', 0.32),
    ink: `rgba(24, 30, 44, ${strokeAlpha})`,
  };
}

export function poly(ctx, pts, fill, stroke = null, lineWidth = 1) {
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

export function drawBackdrop(ctx, palette, time) {
  const g = ctx.createLinearGradient(0, 0, 0, LOGICAL_H);
  g.addColorStop(0, palette.skyTop);
  g.addColorStop(0.62, palette.skyMid);
  g.addColorStop(1, palette.skyBot);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

  // Subtle warm sun halo in upper-left
  const sunG = ctx.createRadialGradient(84, 62, 6, 84, 62, 220);
  sunG.addColorStop(0, palette.sunCore || 'rgba(255, 248, 214, 0.72)');
  sunG.addColorStop(0.45, palette.sunGlow || 'rgba(255, 232, 175, 0.22)');
  sunG.addColorStop(1, 'rgba(255, 232, 175, 0)');
  ctx.fillStyle = sunG;
  ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

  // Soft distant silhouette ridge
  ctx.fillStyle = palette.horizon || 'rgba(120, 145, 175, 0.16)';
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.quadraticCurveTo(130, 295, 250, 326);
  ctx.quadraticCurveTo(395, 285, 560, 332);
  ctx.lineTo(560, LOGICAL_H);
  ctx.lineTo(0, LOGICAL_H);
  ctx.closePath();
  ctx.fill();

  // Subtle architectural drafting lines at corners
  ctx.strokeStyle = 'rgba(45, 60, 88, 0.08)';
  ctx.lineWidth = 1;
  ctx.strokeRect(10, 10, LOGICAL_W - 20, LOGICAL_H - 20);

  // Drifting sunlit clouds (identical on both twins)
  const drift = (time * 5.5) % (LOGICAL_W + 160);
  drawCloud(ctx, (drift + 40) % (LOGICAL_W + 140) - 70, 56, 0.9, palette.cloud || 'rgba(255,253,246,0.78)');
  drawCloud(ctx, (drift * 0.7 + 320) % (LOGICAL_W + 140) - 70, 82, 0.72, palette.cloud || 'rgba(255,253,246,0.64)');
}

function drawCloud(ctx, x, y, scale, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, 0, 15, 0, Math.PI * 2);
  ctx.arc(16, -4, 18, 0, Math.PI * 2);
  ctx.arc(34, 0, 14, 0, Math.PI * 2);
  ctx.arc(17, 6, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function isoPlinth(ctx, P, w, d, h, colors) {
  // Soft floating plinth drop shadow
  const c = P.p(w * 0.5, d * 0.5, -h - 0.55);
  ctx.save();
  ctx.fillStyle = 'rgba(18, 24, 38, 0.22)';
  ctx.beginPath();
  ctx.ellipse(c.x + 8, c.y + 12, w * P.s * 0.62, d * P.s * 0.34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Lower cliff stratum
  isoBox(ctx, P, 0.12, 0.12, -h, w - 0.24, d - 0.24, h * 0.62, {
    top: colors.earth2,
    left: colors.earth2,
    right: mixHex(colors.earth2, '#1A2033', 0.35),
    ink: 'rgba(24, 30, 44, 0.28)',
  });
  // Upper soil stratum
  isoBox(ctx, P, 0, 0, -h * 0.38, w, d, h * 0.38, {
    top: colors.top,
    left: colors.rimLeft || colors.earth1,
    right: colors.rimRight || mixHex(colors.earth1, '#1E273D', 0.34),
    ink: 'rgba(24, 30, 44, 0.32)',
  });
}

export function isoShadow(ctx, P, x, y, z, dx, dy, dz, alpha = 0.18) {
  const shift = dz * 0.26;
  const pts = [
    P.p(x + shift, y + shift, z + 0.01),
    P.p(x + dx + shift, y + shift, z + 0.01),
    P.p(x + dx + shift, y + dy + shift, z + 0.01),
    P.p(x + shift, y + dy + shift, z + 0.01),
  ];
  poly(ctx, pts, `rgba(28, 36, 58, ${alpha})`);
}

export function isoBox(ctx, P, x, y, z, dx, dy, dz, faces, opts = {}) {
  const f = typeof faces === 'string' ? sunFaces(faces) : faces;
  const p001 = P.p(x, y, z + dz);
  const p101 = P.p(x + dx, y, z + dz);
  const p111 = P.p(x + dx, y + dy, z + dz);
  const p011 = P.p(x, y + dy, z + dz);

  const p100 = P.p(x + dx, y, z);
  const p110 = P.p(x + dx, y + dy, z);
  const p010 = P.p(x, y + dy, z);

  // Left-front face (+y side)
  poly(ctx, [p011, p111, p110, p010], f.left, f.ink, opts.lw || 0.9);
  // Right-front face (+x side)
  poly(ctx, [p101, p111, p110, p100], f.right, f.ink, opts.lw || 0.9);
  // Top face
  poly(ctx, [p001, p101, p111, p011], f.top, f.ink, opts.lw || 0.9);

  if (opts.courses) {
    ctx.strokeStyle = 'rgba(24, 30, 44, 0.14)';
    ctx.lineWidth = 0.7;
    for (let i = 1; i < opts.courses; i++) {
      const cz = z + (dz * i) / opts.courses;
      const a = P.p(x, y + dy, cz);
      const b = P.p(x + dx, y + dy, cz);
      const c = P.p(x + dx, y, cz);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.lineTo(c.x, c.y);
      ctx.stroke();
    }
  }
}

export function isoWaterBasin(ctx, P, x, y, w, d, depth, time, colors) {
  const rim = colors.rim || '#C8BEA8';
  // Recessed inner walls visible along back-left edges
  const p000 = P.p(x, y, -depth);
  const p100 = P.p(x + w, y, -depth);
  const p010 = P.p(x, y + d, -depth);
  const p001 = P.p(x, y, 0);
  const p101 = P.p(x + w, y, 0);
  const p011 = P.p(x, y + d, 0);

  poly(ctx, [p001, p101, p100, p000], mixHex(rim, '#2B354B', 0.25), 'rgba(24,30,44,0.28)', 0.8);
  poly(ctx, [p001, p011, p010, p000], mixHex(rim, '#2B354B', 0.12), 'rgba(24,30,44,0.28)', 0.8);

  // Water surface slightly recessed
  const wz = -depth * 0.42;
  const w0 = P.p(x, y, wz);
  const w1 = P.p(x + w, y, wz);
  const w2 = P.p(x + w, y + d, wz);
  const w3 = P.p(x, y + d, wz);
  const g = ctx.createLinearGradient(w0.x, w0.y, w2.x, w2.y);
  g.addColorStop(0, colors.shallow || '#48C9B0');
  g.addColorStop(1, colors.deep || '#1E8898');
  poly(ctx, [w0, w1, w2, w3], g, 'rgba(18, 68, 82, 0.35)', 0.8);

  // Animated water shimmer lines
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(w0.x, w0.y);
  ctx.lineTo(w1.x, w1.y);
  ctx.lineTo(w2.x, w2.y);
  ctx.lineTo(w3.x, w3.y);
  ctx.closePath();
  ctx.clip();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.36)';
  ctx.lineWidth = 1.1;
  const count = Math.max(4, Math.floor((w + d) * 0.9));
  for (let i = 0; i < count; i++) {
    const rx = x + ((i * 1.37 + 0.4) % Math.max(0.8, w - 0.6));
    const ry = y + ((i * 0.93 + 0.3) % Math.max(0.8, d - 0.4));
    const wave = Math.sin(time * 2.1 + i * 1.4) * 0.18;
    const a = P.p(rx + wave, ry, wz);
    const b = P.p(rx + 0.55 + wave, ry, wz);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
  ctx.restore();
}

export function isoRoofGable(ctx, P, x, y, z, dx, dy, ridgeH, axis, roofHex, wallHex, shingleRows = 4) {
  const rf = sunFaces(roofHex);
  const wf = sunFaces(wallHex);
  const ov = 0.16;
  if (axis === 'x') {
    const midY = y + dy * 0.5;
    const r0 = P.p(x - ov, midY, z + ridgeH);
    const r1 = P.p(x + dx + ov, midY, z + ridgeH);
    const a0 = P.p(x - ov, y - ov, z);
    const a1 = P.p(x + dx + ov, y - ov, z);
    const b0 = P.p(x - ov, y + dy + ov, z);
    const b1 = P.p(x + dx + ov, y + dy + ov, z);
    // Back slope
    poly(ctx, [r0, r1, a1, a0], rf.right, rf.ink, 0.9);
    // Front gable triangle (+x)
    poly(ctx, [P.p(x + dx, y, z), P.p(x + dx, y + dy, z), P.p(x + dx, midY, z + ridgeH)], wf.right, wf.ink, 0.9);
    // Front slope (+y)
    poly(ctx, [r0, r1, b1, b0], rf.top, rf.ink, 0.95);
    // Shingle lines
    ctx.strokeStyle = 'rgba(24, 30, 44, 0.18)';
    ctx.lineWidth = 0.7;
    for (let i = 1; i < shingleRows; i++) {
      const t = i / shingleRows;
      const s0 = P.p(x - ov, midY + (dy * 0.5 + ov) * t, z + ridgeH * (1 - t));
      const s1 = P.p(x + dx + ov, midY + (dy * 0.5 + ov) * t, z + ridgeH * (1 - t));
      ctx.beginPath();
      ctx.moveTo(s0.x, s0.y);
      ctx.lineTo(s1.x, s1.y);
      ctx.stroke();
    }
  } else {
    const midX = x + dx * 0.5;
    const r0 = P.p(midX, y - ov, z + ridgeH);
    const r1 = P.p(midX, y + dy + ov, z + ridgeH);
    const a0 = P.p(x - ov, y - ov, z);
    const a1 = P.p(x - ov, y + dy + ov, z);
    const b0 = P.p(x + dx + ov, y - ov, z);
    const b1 = P.p(x + dx + ov, y + dy + ov, z);
    // Left slope
    poly(ctx, [r0, r1, a1, a0], rf.top, rf.ink, 0.9);
    // Front gable triangle (+y)
    poly(ctx, [P.p(x, y + dy, z), P.p(x + dx, y + dy, z), P.p(midX, y + dy, z + ridgeH)], wf.left, wf.ink, 0.9);
    // Right slope (+x)
    poly(ctx, [r0, r1, b1, b0], rf.right, rf.ink, 0.95);
    ctx.strokeStyle = 'rgba(24, 30, 44, 0.18)';
    ctx.lineWidth = 0.7;
    for (let i = 1; i < shingleRows; i++) {
      const t = i / shingleRows;
      const s0 = P.p(midX + (dx * 0.5 + ov) * t, y - ov, z + ridgeH * (1 - t));
      const s1 = P.p(midX + (dx * 0.5 + ov) * t, y + dy + ov, z + ridgeH * (1 - t));
      ctx.beginPath();
      ctx.moveTo(s0.x, s0.y);
      ctx.lineTo(s1.x, s1.y);
      ctx.stroke();
    }
  }
}

export function isoRoofPyramid(ctx, P, x, y, z, dx, dy, h, roofHex, finialHex = null) {
  const rf = sunFaces(roofHex);
  const ov = 0.16;
  const apex = P.p(x + dx * 0.5, y + dy * 0.5, z + h);
  const p00 = P.p(x - ov, y - ov, z);
  const p10 = P.p(x + dx + ov, y - ov, z);
  const p11 = P.p(x + dx + ov, y + dy + ov, z);
  const p01 = P.p(x - ov, y + dy + ov, z);
  poly(ctx, [p00, p10, apex], rf.top, rf.ink, 0.85);
  poly(ctx, [p00, p01, apex], rf.left, rf.ink, 0.85);
  poly(ctx, [p01, p11, apex], rf.top, rf.ink, 0.9);
  poly(ctx, [p10, p11, apex], rf.right, rf.ink, 0.9);
  if (finialHex) {
    const tip = P.p(x + dx * 0.5, y + dy * 0.5, z + h + 0.42);
    ctx.strokeStyle = finialHex;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(apex.x, apex.y);
    ctx.lineTo(tip.x, tip.y);
    ctx.stroke();
    ctx.fillStyle = finialHex;
    ctx.beginPath();
    ctx.arc(tip.x, tip.y, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function isoCylinder(ctx, P, cx, cy, z, r, h, bodyHex, topHex = null) {
  const segs = 18;
  const botPts = [];
  const topPts = [];
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const vx = cx + Math.cos(a) * r;
    const vy = cy + Math.sin(a) * r;
    botPts.push(P.p(vx, vy, z));
    topPts.push(P.p(vx, vy, z + h));
  }
  const f = sunFaces(bodyHex);
  for (let i = 0; i < segs; i++) {
    const aMid = ((i + 0.5) / segs) * Math.PI * 2;
    // Front-facing half in iso (+x +y)
    if (Math.cos(aMid) + Math.sin(aMid) > -0.18) {
      const col = Math.cos(aMid) > Math.sin(aMid) ? f.right : f.left;
      poly(ctx, [topPts[i], topPts[i + 1], botPts[i + 1], botPts[i]], col);
    }
  }
  // Rim outline
  ctx.strokeStyle = f.ink;
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    if (Math.cos(a) + Math.sin(a) >= -0.25) {
      const pt = botPts[i];
      if (i === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
  }
  ctx.stroke();
  poly(ctx, topPts.slice(0, segs), topHex || f.top, f.ink, 0.9);
}

export function isoDome(ctx, P, cx, cy, z, r, h, domeHex, ribs = 6, capHex = '#F4C95D') {
  const f = sunFaces(domeHex);
  const center = P.p(cx, cy, z);
  const rx = r * P.s * 1.24;
  const ry = h * P.s * 1.05;
  ctx.save();
  const g = ctx.createLinearGradient(center.x - rx, center.y - ry, center.x + rx, center.y);
  g.addColorStop(0, f.top);
  g.addColorStop(0.55, f.left);
  g.addColorStop(1, f.right);
  ctx.fillStyle = g;
  ctx.strokeStyle = f.ink;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(center.x, center.y, rx, r * P.s * 0.55, 0, 0, Math.PI, false);
  ctx.arc(center.x, center.y, rx, 0, Math.PI, true);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Meridian ribs
  ctx.strokeStyle = 'rgba(255, 253, 244, 0.36)';
  ctx.lineWidth = 0.85;
  for (let i = 1; i < ribs; i++) {
    const t = (i / ribs - 0.5) * 2;
    ctx.beginPath();
    ctx.ellipse(center.x, center.y, Math.abs(t) * rx * 0.92, rx, 0, Math.PI, 0, false);
    ctx.stroke();
  }
  if (capHex) {
    const topPt = { x: center.x, y: center.y - rx - 3 };
    ctx.fillStyle = capHex;
    ctx.beginPath();
    ctx.arc(topPt.x, topPt.y, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = f.ink;
    ctx.stroke();
  }
  ctx.restore();
}

export function isoWindow(ctx, P, x, y, z, w, h, face, frameHex, glassHex, opts = {}) {
  let pts;
  if (face === 'left') {
    pts = [P.p(x, y, z + h), P.p(x + w, y, z + h), P.p(x + w, y, z), P.p(x, y, z)];
  } else {
    pts = [P.p(x, y, z + h), P.p(x, y + w, z + h), P.p(x, y + w, z), P.p(x, y, z)];
  }
  poly(ctx, pts, glassHex, frameHex, 1.8);
  // Pane crossbars
  ctx.strokeStyle = frameHex;
  ctx.lineWidth = 0.9;
  const midTop = { x: (pts[0].x + pts[1].x) * 0.5, y: (pts[0].y + pts[1].y) * 0.5 };
  const midBot = { x: (pts[2].x + pts[3].x) * 0.5, y: (pts[2].y + pts[3].y) * 0.5 };
  ctx.beginPath();
  ctx.moveTo(midTop.x, midTop.y);
  ctx.lineTo(midBot.x, midBot.y);
  ctx.stroke();

  if (opts.shutterHex) {
    const sw = w * 0.34;
    if (face === 'left') {
      poly(ctx, [P.p(x - sw, y, z + h), P.p(x, y, z + h), P.p(x, y, z), P.p(x - sw, y, z)], opts.shutterHex, 'rgba(24,30,44,0.3)', 0.7);
      poly(ctx, [P.p(x + w, y, z + h), P.p(x + w + sw, y, z + h), P.p(x + w + sw, y, z), P.p(x + w, y, z)], opts.shutterHex, 'rgba(24,30,44,0.3)', 0.7);
    } else {
      poly(ctx, [P.p(x, y - sw, z + h), P.p(x, y, z + h), P.p(x, y, z), P.p(x, y - sw, z)], opts.shutterHex, 'rgba(24,30,44,0.3)', 0.7);
      poly(ctx, [P.p(x, y + w, z + h), P.p(x, y + w + sw, z + h), P.p(x, y + w + sw, z), P.p(x, y + w, z)], opts.shutterHex, 'rgba(24,30,44,0.3)', 0.7);
    }
  }
  if (opts.flowerBox) {
    if (face === 'left') {
      isoBox(ctx, P, x - 0.05, y - 0.02, z - 0.16, w + 0.1, 0.24, 0.18, '#8B5A3C');
      for (let i = 0; i < 3; i++) {
        const fp = P.p(x + w * (0.2 + i * 0.3), y + 0.14, z + 0.05);
        ctx.fillStyle = opts.flowerColor || '#F43F5E';
        ctx.beginPath();
        ctx.arc(fp.x, fp.y, 2.7, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      isoBox(ctx, P, x - 0.02, y - 0.05, z - 0.16, 0.24, w + 0.1, 0.18, '#8B5A3C');
      for (let i = 0; i < 3; i++) {
        const fp = P.p(x + 0.14, y + w * (0.2 + i * 0.3), z + 0.05);
        ctx.fillStyle = opts.flowerColor || '#F43F5E';
        ctx.beginPath();
        ctx.arc(fp.x, fp.y, 2.7, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
}

export function isoDoor(ctx, P, x, y, z, w, h, face, doorHex, arch = false) {
  let pts;
  if (face === 'left') {
    pts = [P.p(x, y, z + h), P.p(x + w, y, z + h), P.p(x + w, y, z), P.p(x, y, z)];
  } else {
    pts = [P.p(x, y, z + h), P.p(x, y + w, z + h), P.p(x, y + w, z), P.p(x, y, z)];
  }
  poly(ctx, pts, doorHex, 'rgba(24,30,44,0.55)', 1.2);
  if (arch) {
    const cx = (pts[0].x + pts[1].x) * 0.5;
    const cy = (pts[0].y + pts[1].y) * 0.5;
    ctx.fillStyle = doorHex;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) * 0.45, Math.PI, 0);
    ctx.fill();
  }
  // Brass knob
  const kp = face === 'left' ? P.p(x + w * 0.78, y, z + h * 0.46) : P.p(x, y + w * 0.78, z + h * 0.46);
  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.arc(kp.x, kp.y, 1.8, 0, Math.PI * 2);
  ctx.fill();
}

export function isoStairs(ctx, P, x, y, z, w, d, h, steps, axis, faces) {
  for (let i = 0; i < steps; i++) {
    const t0 = i / steps;
    const stepH = h * (1 - t0);
    if (axis === 'x') {
      isoBox(ctx, P, x + (w * i) / steps, y, z, w / steps, d, stepH, faces);
    } else {
      isoBox(ctx, P, x, y + (d * i) / steps, z, w, d / steps, stepH, faces);
    }
  }
}

export function isoTree(ctx, P, cx, cy, z, trunkH, crownR, leafHex, blossomHex = null) {
  // Ground shadow
  const sh = P.p(cx + 0.25, cy + 0.25, z + 0.02);
  ctx.fillStyle = 'rgba(24, 32, 52, 0.16)';
  ctx.beginPath();
  ctx.ellipse(sh.x, sh.y, crownR * P.s * 0.85, crownR * P.s * 0.44, 0, 0, Math.PI * 2);
  ctx.fill();

  // Trunk
  isoBox(ctx, P, cx - 0.13, cy - 0.13, z, 0.26, 0.26, trunkH, '#7A5236');

  // Foliage clusters
  const lobes = [
    [0.25, 0.25, trunkH + crownR * 0.45, crownR * 0.72, mixHex(leafHex, '#202A44', 0.24)],
    [-0.28, 0.18, trunkH + crownR * 0.52, crownR * 0.76, leafHex],
    [0.12, -0.26, trunkH + crownR * 0.56, crownR * 0.74, mixHex(leafHex, '#FFFBEB', 0.1)],
    [0, 0, trunkH + crownR * 0.82, crownR * 0.84, mixHex(leafHex, '#FFFBEB', 0.22)],
  ];
  for (const [lx, ly, lz, lr, col] of lobes) {
    const pt = P.p(cx + lx, cy + ly, z + lz);
    ctx.fillStyle = col;
    ctx.strokeStyle = 'rgba(24, 32, 44, 0.22)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, lr * P.s, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  if (blossomHex) {
    const offsets = [[-0.2, -0.15, 0.2], [0.24, 0.1, 0.12], [-0.05, 0.26, 0.05], [0.05, -0.2, 0.35]];
    ctx.fillStyle = blossomHex;
    for (const [bx, by, bz] of offsets) {
      const bp = P.p(cx + bx, cy + by, z + trunkH + crownR * (0.65 + bz));
      ctx.beginPath();
      ctx.arc(bp.x, bp.y, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function isoPine(ctx, P, cx, cy, z, h, r, pineHex, snow = false) {
  const sh = P.p(cx + 0.2, cy + 0.2, z + 0.02);
  ctx.fillStyle = 'rgba(24, 32, 52, 0.16)';
  ctx.beginPath();
  ctx.ellipse(sh.x, sh.y, r * P.s * 0.8, r * P.s * 0.42, 0, 0, Math.PI * 2);
  ctx.fill();

  isoBox(ctx, P, cx - 0.12, cy - 0.12, z, 0.24, 0.24, h * 0.3, '#6F4A32');
  const tiers = 3;
  for (let i = 0; i < tiers; i++) {
    const tz = z + h * (0.24 + i * 0.22);
    const tr = r * (1 - i * 0.22);
    const th = h * 0.34;
    const col = snow && i === tiers - 1 ? '#F1F5F9' : mixHex(pineHex, '#FFFDF5', i * 0.09);
    isoRoofPyramid(ctx, P, cx - tr, cy - tr, tz, tr * 2, tr * 2, th, col);
  }
}

export function isoPalm(ctx, P, cx, cy, z, h, trunkHex, frondHex) {
  const base = P.p(cx, cy, z);
  const top = P.p(cx + 0.18, cy - 0.1, z + h);
  ctx.strokeStyle = trunkHex;
  ctx.lineWidth = 4.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(base.x, base.y);
  ctx.quadraticCurveTo(base.x - 5, (base.y + top.y) * 0.5, top.x, top.y);
  ctx.stroke();

  const angles = [0, 1.05, 2.1, 3.14, 4.2, 5.25];
  for (const a of angles) {
    const tip = { x: top.x + Math.cos(a) * 18, y: top.y + Math.sin(a) * 10 + 4 };
    ctx.strokeStyle = frondHex;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(top.x, top.y);
    ctx.quadraticCurveTo((top.x + tip.x) * 0.5, top.y - 6, tip.x, tip.y);
    ctx.stroke();
  }
}

export function isoBoat(ctx, P, cx, cy, z, len, dir, hullHex, sailHex, time, opts = {}) {
  const bob = Math.sin(time * 2.2 + cx + cy) * 0.06;
  const bz = z + bob;
  const w = len * 0.38;
  const d = dir === 'x' ? w : len;
  const lx = dir === 'x' ? len : w;

  // Hull
  isoBox(ctx, P, cx - lx * 0.5, cy - d * 0.5, bz, lx, d, 0.32, hullHex);
  // Mast
  const mastBot = P.p(cx, cy, bz + 0.32);
  const mastTop = P.p(cx, cy, bz + 1.65);
  ctx.strokeStyle = '#5C3D28';
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.moveTo(mastBot.x, mastBot.y);
  ctx.lineTo(mastTop.x, mastTop.y);
  ctx.stroke();

  if (sailHex) {
    const sailTip = dir === 'x' ? P.p(cx + len * 0.45, cy, bz + 0.55) : P.p(cx, cy + len * 0.45, bz + 0.55);
    const sailLow = P.p(cx, cy, bz + 0.5);
    poly(ctx, [mastTop, sailTip, sailLow], sailHex, 'rgba(24,30,44,0.32)', 0.9);
  }
  if (opts.cabinHex) {
    isoBox(ctx, P, cx - lx * 0.2, cy - d * 0.2, bz + 0.32, lx * 0.4, d * 0.4, 0.25, opts.cabinHex);
  }
}

export function isoLantern(ctx, P, cx, cy, z, postH, glowHex, time) {
  const b = P.p(cx, cy, z);
  const t = P.p(cx, cy, z + postH);
  ctx.strokeStyle = '#31394D';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(b.x, b.y);
  ctx.lineTo(t.x, t.y);
  ctx.stroke();

  const pulse = 1 + Math.sin(time * 3 + cx) * 0.1;
  const rg = ctx.createRadialGradient(t.x, t.y, 1, t.x, t.y, 13 * pulse);
  rg.addColorStop(0, glowHex);
  rg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.arc(t.x, t.y, 13 * pulse, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = glowHex;
  ctx.strokeStyle = '#1E2433';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.arc(t.x, t.y, 4.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

export function isoAwning(ctx, P, x, y, z, w, d, h, face, colA, colB, stripes = 4) {
  for (let i = 0; i < stripes; i++) {
    const col = i % 2 === 0 ? colA : colB;
    if (face === 'left') {
      const x0 = x + (w * i) / stripes;
      const x1 = x + (w * (i + 1)) / stripes;
      poly(ctx, [P.p(x0, y, z + h), P.p(x1, y, z + h), P.p(x1, y + d, z), P.p(x0, y + d, z)], col, 'rgba(24,30,44,0.28)', 0.7);
    } else {
      const y0 = y + (d * i) / stripes;
      const y1 = y + (d * (i + 1)) / stripes;
      poly(ctx, [P.p(x, y0, z + h), P.p(x, y1, z + h), P.p(x + w, y1, z), P.p(x + w, y0, z)], col, 'rgba(24,30,44,0.28)', 0.7);
    }
  }
}

export function isoClock(ctx, P, cx, cy, z, r, face, hourDeg, minDeg, rimHex = '#D97706') {
  const c = P.p(cx, cy, z);
  const rx = r * P.s * 0.78;
  const ry = r * P.s;
  const tilt = face === 'left' ? 0.38 : -0.38;

  ctx.save();
  ctx.translate(c.x, c.y);
  ctx.transform(1, tilt, 0, 1, 0, 0);
  ctx.fillStyle = '#FFFDF7';
  ctx.strokeStyle = rimHex;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const hr = (hourDeg - 90) * (Math.PI / 180);
  const mr = (minDeg - 90) * (Math.PI / 180);
  ctx.strokeStyle = '#1E293B';
  ctx.lineCap = 'round';
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(hr) * rx * 0.56, Math.sin(hr) * ry * 0.56);
  ctx.stroke();

  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(mr) * rx * 0.8, Math.sin(mr) * ry * 0.8);
  ctx.stroke();
  ctx.restore();
}

export function isoWindmillVanes(ctx, P, cx, cy, z, r, angle, vaneHex, missingIdx = -1) {
  const hub = P.p(cx, cy, z);
  const px = r * P.s;
  for (let i = 0; i < 4; i++) {
    if (i === missingIdx) continue;
    const a = angle + (i * Math.PI) / 2;
    const tipX = hub.x + Math.cos(a) * px;
    const tipY = hub.y + Math.sin(a) * px * 0.88;
    const nx = -Math.sin(a) * 5;
    const ny = Math.cos(a) * 5;
    ctx.strokeStyle = '#473020';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hub.x, hub.y);
    ctx.lineTo(tipX, tipY);
    ctx.stroke();

    ctx.fillStyle = vaneHex;
    ctx.strokeStyle = 'rgba(24,30,44,0.35)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(hub.x + Math.cos(a) * px * 0.22, hub.y + Math.sin(a) * px * 0.22 * 0.88);
    ctx.lineTo(tipX, tipY);
    ctx.lineTo(tipX + nx, tipY + ny);
    ctx.lineTo(hub.x + Math.cos(a) * px * 0.22 + nx, hub.y + Math.sin(a) * px * 0.22 * 0.88 + ny);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = '#B45309';
  ctx.beginPath();
  ctx.arc(hub.x, hub.y, 4, 0, Math.PI * 2);
  ctx.fill();
}

export function isoFlag(ctx, P, cx, cy, z, h, flagHex, time) {
  const b = P.p(cx, cy, z);
  const t = P.p(cx, cy, z + h);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(b.x, b.y);
  ctx.lineTo(t.x, t.y);
  ctx.stroke();
  const wave = Math.sin(time * 4 + cx) * 2;
  ctx.fillStyle = flagHex;
  ctx.strokeStyle = 'rgba(24,30,44,0.35)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(t.x, t.y);
  ctx.lineTo(t.x + 15, t.y + 4 + wave);
  ctx.lineTo(t.x, t.y + 9);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

export function isoBollard(ctx, P, cx, cy, z, bodyHex, capHex = '#F59E0B') {
  isoCylinder(ctx, P, cx, cy, z, 0.16, 0.42, bodyHex, capHex);
}

export function isoUmbrella(ctx, P, cx, cy, z, r, colA, colB) {
  const b = P.p(cx, cy, z);
  const t = P.p(cx, cy, z + 0.95);
  ctx.strokeStyle = '#78350F';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(b.x, b.y);
  ctx.lineTo(t.x, t.y);
  ctx.stroke();
  const rx = r * P.s;
  const ry = r * P.s * 0.56;
  for (let i = 0; i < 6; i++) {
    const a0 = (i * Math.PI) / 3;
    const a1 = ((i + 1) * Math.PI) / 3;
    ctx.fillStyle = i % 2 === 0 ? colA : colB;
    ctx.strokeStyle = 'rgba(24,30,44,0.28)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(t.x, t.y - 6);
    ctx.lineTo(t.x + Math.cos(a0) * rx, t.y + Math.sin(a0) * ry);
    ctx.lineTo(t.x + Math.cos(a1) * rx, t.y + Math.sin(a1) * ry);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

export function isoSeagull(ctx, x, y, scale = 1) {
  ctx.strokeStyle = '#F8FAFC';
  ctx.lineWidth = 1.8 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 7 * scale, y + 1);
  ctx.quadraticCurveTo(x - 3 * scale, y - 4 * scale, x, y);
  ctx.quadraticCurveTo(x + 3 * scale, y - 4 * scale, x + 7 * scale, y + 1);
  ctx.stroke();
}

export function drawOverlays(ctx, sourceBuf, state, side, time) {
  const { world, foundIds, findOrder, hintId, hintUntil, pointer, loupeActive, sparkles, missMark } = state;

  // 1. Loupe 2.2x optical lens (blitted directly from high-res buffer)
  if (loupeActive && pointer.inside) {
    const lx = pointer.x;
    const ly = pointer.y;
    const rad = 52;
    const zoom = 2.2;

    ctx.save();
    // Outer soft drop shadow
    ctx.shadowColor = 'rgba(10, 15, 25, 0.5)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 4;
    ctx.beginPath();
    ctx.arc(lx, ly, rad, 0, Math.PI * 2);
    ctx.fillStyle = '#000';
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(lx, ly, rad, 0, Math.PI * 2);
    ctx.clip();

    const srcRad = rad / zoom;
    const sx = (lx - srcRad) * BUFFER_SCALE;
    const sy = (ly - srcRad) * BUFFER_SCALE;
    const sw = srcRad * 2 * BUFFER_SCALE;
    const sh = srcRad * 2 * BUFFER_SCALE;
    ctx.drawImage(sourceBuf, sx, sy, sw, sh, lx - rad, ly - rad, rad * 2, rad * 2);

    // Subtle glass sheen inside lens
    const sheen = ctx.createRadialGradient(lx - rad * 0.35, ly - rad * 0.35, 4, lx, ly, rad);
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
    sheen.addColorStop(0.55, 'rgba(255, 255, 255, 0.02)');
    sheen.addColorStop(1, 'rgba(15, 23, 42, 0.14)');
    ctx.fillStyle = sheen;
    ctx.fillRect(lx - rad, ly - rad, rad * 2, rad * 2);

    // Optical center reticle
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(lx - 10, ly);
    ctx.lineTo(lx + 10, ly);
    ctx.moveTo(lx, ly - 10);
    ctx.lineTo(lx, ly + 10);
    ctx.stroke();
    ctx.restore();

    // Brass optical rim + 2.2x badge
    ctx.save();
    ctx.strokeStyle = '#B45309';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(lx, ly, rad, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#FDE047';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(lx, ly, rad - 1, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#181D27';
    ctx.strokeStyle = '#FDE047';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(lx + rad * 0.45, ly + rad * 0.56, 36, 17, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FEF08A';
    ctx.font = 'bold 10px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('2.2×', lx + rad * 0.45 + 18, ly + rad * 0.56 + 8.5);
    ctx.restore();
  }

  // 2. Found Markers (inked emerald-gold numbered stamp rings on BOTH panels)
  findOrder.forEach((id, idx) => {
    const d = world.diffs.find((item) => item.id === id);
    if (!d) return;
    const rad = Math.max(20, d.r * 0.82);

    ctx.save();
    // Soft translucent emerald fill
    ctx.fillStyle = 'rgba(16, 185, 129, 0.14)';
    ctx.beginPath();
    ctx.arc(d.x, d.y, rad, 0, Math.PI * 2);
    ctx.fill();

    // White halo for contrast on dark or bright roofs
    ctx.strokeStyle = 'rgba(255, 253, 245, 0.9)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(d.x, d.y, rad, 0, Math.PI * 2);
    ctx.stroke();

    // Emerald stamp ring
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(d.x, d.y, rad, 0, Math.PI * 2);
    ctx.stroke();

    // Numbered gold-rimmed seal tag
    const bx = d.x + rad * 0.72;
    const by = d.y - rad * 0.72;
    ctx.fillStyle = '#059669';
    ctx.strokeStyle = '#FDE047';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(bx, by, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 10.5px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(idx + 1), bx, by + 0.5);
    ctx.restore();
  });

  // 3. Golden Radar Hint Pulse
  if (hintId && time < hintUntil && !foundIds.has(hintId)) {
    const hd = world.diffs.find((item) => item.id === hintId);
    if (hd) {
      const pulse = (time * 1.45) % 1;
      const r1 = 18 + pulse * 26;
      const r2 = 18 + ((pulse + 0.5) % 1) * 26;
      ctx.save();
      for (const [rr, alpha] of [[r1, 1 - pulse], [r2, 1 - ((pulse + 0.5) % 1)]]) {
        ctx.strokeStyle = `rgba(250, 204, 21, ${0.95 * alpha})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(hd.x, hd.y, rr, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(hd.x, hd.y, 26, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  // 4. Celebratory Sparkle Bursts
  for (const sp of sparkles) {
    const p = (time - sp.t0) / 0.75;
    if (p < 0 || p > 1) continue;
    ctx.save();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + sp.seed;
      const dist = 8 + p * 34;
      const sx = sp.x + Math.cos(a) * dist;
      const sy = sp.y + Math.sin(a) * dist;
      ctx.fillStyle = i % 2 === 0 ? `rgba(253, 224, 71, ${1 - p})` : `rgba(52, 211, 153, ${1 - p})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 3.2 * (1 - p * 0.5), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 5. Miss Marker
  if (missMark && time < missMark.until) {
    const alpha = Math.max(0, (missMark.until - time) / 0.55);
    ctx.save();
    ctx.strokeStyle = `rgba(239, 68, 68, ${alpha})`;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(missMark.x - 9, missMark.y - 9);
    ctx.lineTo(missMark.x + 9, missMark.y + 9);
    ctx.moveTo(missMark.x + 9, missMark.y - 9);
    ctx.lineTo(missMark.x - 9, missMark.y + 9);
    ctx.stroke();
    ctx.restore();
  }

  // 6. Synchronized Crosshair on both panels when pointer hovers
  if (pointer.inside && !loupeActive) {
    ctx.save();
    ctx.strokeStyle = pointer.side === side ? 'rgba(24, 30, 44, 0.55)' : 'rgba(234, 179, 8, 0.85)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.arc(pointer.x, pointer.y, 12, 0, Math.PI * 2);
    ctx.moveTo(pointer.x - 18, pointer.y);
    ctx.lineTo(pointer.x - 6, pointer.y);
    ctx.moveTo(pointer.x + 6, pointer.y);
    ctx.lineTo(pointer.x + 18, pointer.y);
    ctx.moveTo(pointer.x, pointer.y - 18);
    ctx.lineTo(pointer.x, pointer.y - 6);
    ctx.moveTo(pointer.x, pointer.y + 6);
    ctx.lineTo(pointer.x, pointer.y + 18);
    ctx.stroke();
    ctx.restore();
  }
}
