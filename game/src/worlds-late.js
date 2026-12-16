import { createProjector, diffAnchor, isoBox, poly } from './iso-engine.js';

function makeWorld(cfg) {
  const P = createProjector(280, 108, 22.6);
  return { ...cfg, P, diffs: cfg.buildDiffs(P) };
}

export const LATE_WORLDS = [
  // 9. Desert Oasis Observatory (Set III · 12 diffs)
  makeWorld({
    id: 'desert-observatory',
    index: 9,
    title: 'Desert Oasis Observatory',
    set: 'SET III',
    setLabel: 'Horizons & Citadels',
    subtitle: 'Sandstone citadel, brass telescope dome & cerulean oasis',
    duration: 145,
    palette: {
  skyTop: '#64B5E5',
  skyMid: '#BDE2F4',
  skyBot: '#FCE2B8',
  swatch: 'linear-gradient(90deg, #F59E0B, #0EA5E9, #B45309)',
    },
    plinth: { top: '#EBD09E', earth1: '#C99B63', earth2: '#8B5E34' },
    waters: [{ x: 5.6, y: 6.2, w: 5.2, d: 4.8, depth: 0.54, shallow: '#38BDF8', deep: '#0284C7', rim: '#DEC18E' }],
    pads: [
  { x: 0.4, y: 0.4, w: 11.2, d: 5.4, c: '#E6C68E', tex: 'tile' },
  { x: 0.4, y: 5.8, w: 4.8, d: 5.8, c: '#E2BE84', tex: 'cobble' },
    ],
    items: [
  { k: 'bldg', x: 2.6, y: 1.3, dx: 4.8, dy: 3.1, z: 0.1, dz: 2.2, c: '#E7C896', rType: 'flat', courses: 4, feats: [
    { t: 'door', f: 'S', x: 5.0, y: 4.4, c: '#7C2D12' },
    { t: 'win', f: 'S', x: 3.4, y: 4.4, z: 1.0, shutter: '#0284C7', altShutter: '#DC2626' },
  ]},
  { k: 'dome', x: 5.0, y: 2.8, z: 2.3, r: 1.35, h: 1.45, c: '#B45309', cap: '#FDE047' },
  { k: 'custom', x: 5.2, y: 2.9, z: 3.4, h: 0.9, draw: (ctx, P, rx, ry, rz, twin) => {
    const b = P.p(rx, ry, rz);
    const t = twin ? P.p(rx + 0.85, ry + 0.35, rz + 0.85) : P.p(rx + 1.05, ry - 0.1, rz + 0.3);
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 4.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(t.x, t.y);
    ctx.stroke();
  }},
  { k: 'flag', x: 2.9, y: 4.1, z: 2.3, h: 0.9, c: '#0D9488', only: 'orig' },
  { k: 'bldg', x: 0.8, y: 1.2, dx: 1.5, dy: 1.5, z: 0.1, dz: 3.2, c: '#DFBD85', roof: '#0F766E', rType: 'pyr', rh: 0.95, finial: '#FDE047', altFinial: null },
  { k: 'bldg', x: 8.2, y: 1.5, dx: 2.6, dy: 2.4, z: 0.1, dz: 1.75, c: '#E4C28E', roof: '#D97706', rh: 0.65, axis: 'x', feats: [
    { t: 'awn', f: 'S', x: 9.5, y: 3.9, z: 1.05, w: 1.9, a: '#DC2626', altA: '#3730A3', b: '#FDE047' },
    { t: 'win', f: 'E', x: 10.8, y: 2.7, z: 0.9, shutter: '#0F766E', altShutter: '#DC2626' },
  ]},
  { k: 'cyl', x: 1.2, y: 5.0, z: 0.1, r: 0.28, h: 0.72, c: '#B45309', top: '#F59E0B', only: 'orig' },
  { k: 'box', x: 1.8, y: 7.4, dx: 0.9, dy: 0.9, z: 0.1, dz: 0.55, c: '#D7B279' },
  { k: 'custom', x: 2.25, y: 7.85, z: 0.95, h: 0.5, only: 'orig', draw: (ctx, P, rx, ry, rz) => {
    const ap = P.p(rx, ry, rz);
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(ap.x, ap.y, 8.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(ap.x, ap.y, 8.5, 3.6, 0.4, 0, Math.PI * 2);
    ctx.stroke();
  }},
  { k: 'umb', x: 4.1, y: 8.6, z: 0.1, r: 0.78, a: '#B45309', altA: '#0D9488' },
  { k: 'custom', x: 7.0, y: 8.0, z: -0.15, h: 0.2, only: 'orig', draw: (ctx, P, rx, ry, rz) => {
    const op = P.p(rx, ry, rz);
    ctx.fillStyle = '#15803D';
    ctx.beginPath();
    ctx.ellipse(op.x, op.y, 9.5, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#F43F5E';
    ctx.beginPath();
    ctx.arc(op.x, op.y - 3, 4, 0, Math.PI * 2);
    ctx.fill();
  }},
  { k: 'boat', x: 9.2, y: 9.2, z: -0.22, len: 1.65, axis: 'x', c: '#78350F', sail: '#FEF3C7' },
  { k: 'palm', x: 1.4, y: 10.2, z: 0.1, h: 1.9, c: '#16A34A' },
  { k: 'palm', x: 10.6, y: 6.8, z: 0.1, h: 1.85, c: '#16A34A', altC: '#D97706' },
  { k: 'lantern', x: 8.1, y: 5.5, z: 0.1, h: 0.85, c: '#FDE047', altC: '#22D3EE' },
    ],
    buildDiffs: (P) => [
  diffAnchor(P, 1.55, 1.95, 4.35, 22, 'w9-minaret', 'Minaret Finial', 'Prop'),
  diffAnchor(P, 10.8, 2.7, 1.2, 24, 'w9-dome', 'Pavilion Shutters', 'Color'),
  diffAnchor(P, 5.8, 2.95, 3.65, 32, 'w9-scope', 'Brass Telescope', 'Geometry'),
  diffAnchor(P, 2.9, 4.1, 2.8, 22, 'w9-flag', 'Citadel Pennant', 'Prop'),
  diffAnchor(P, 3.4, 4.4, 1.25, 22, 'w9-shutter', 'Citadel Shutters', 'Color'),
  diffAnchor(P, 9.5, 4.15, 1.15, 30, 'w9-carpet', 'Bazaar Canopy', 'Color'),
  diffAnchor(P, 1.2, 5.0, 0.45, 22, 'w9-jar', 'Water Jar', 'Prop'),
  diffAnchor(P, 2.25, 7.85, 0.95, 22, 'w9-astro', 'Brass Astrolabe', 'Prop'),
  diffAnchor(P, 4.1, 8.6, 0.85, 24, 'w9-umb', 'Oasis Parasol', 'Color'),
  diffAnchor(P, 7.0, 8.0, -0.1, 23, 'w9-lotus', 'Oasis Lotus', 'Prop'),
  diffAnchor(P, 8.1, 5.5, 0.85, 22, 'w9-lamp', 'Terrace Lamp', 'Color'),
  diffAnchor(P, 10.6, 6.8, 1.5, 30, 'w9-palm', 'Date Palm', 'Color'),
    ],
  }),

  // 10. Autumn Pagoda Garden (Set III · 12 diffs)
  makeWorld({
    id: 'autumn-pagoda',
    index: 10,
    title: 'Autumn Pagoda Garden',
    set: 'SET III',
    setLabel: 'Horizons & Citadels',
    subtitle: 'Three-tier crimson pagoda, koi bridge & zen rock court',
    duration: 145,
    palette: {
  skyTop: '#9EC5E0',
  skyMid: '#E6E2DC',
  skyBot: '#FCE2C4',
  swatch: 'linear-gradient(90deg, #DC2626, #F97316, #0D9488)',
    },
    plinth: { top: '#B5BA78', earth1: '#8E795E', earth2: '#574939' },
    waters: [{ x: 4.8, y: 5.5, w: 4.0, d: 5.2, depth: 0.52, shallow: '#2DD4BF', deep: '#0F766E', rim: '#CBD5E1' }],
    pads: [
  { x: 0.4, y: 0.4, w: 11.2, d: 4.8, c: '#C6C5A2', tex: 'cobble' },
  { x: 9.0, y: 6.2, w: 2.5, d: 4.8, c: '#E2E8F0', tex: 'tile' },
    ],
    items: [
  { k: 'bldg', x: 3.8, y: 1.2, dx: 2.8, dy: 2.8, z: 0.1, dz: 1.3, c: '#B91C1C', roof: '#334155', rType: 'pyr', rh: 0.65 },
  { k: 'bldg', x: 4.15, y: 1.55, dx: 2.1, dy: 2.1, z: 1.65, dz: 1.05, c: '#DC2626', roof: '#334155', rType: 'pyr', rh: 0.6 },
  { k: 'bldg', x: 4.5, y: 1.9, dx: 1.4, dy: 1.4, z: 2.95, dz: 0.9, c: '#EF4444', roof: '#1E293B', rType: 'pyr', rh: 0.72, finial: '#FBBF24', altFinial: null },
  { k: 'lantern', x: 4.5, y: 4.15, z: 1.4, h: 0.55, c: '#FDE047', altC: '#34D399' },
  { k: 'bldg', x: 8.2, y: 1.5, dx: 2.5, dy: 2.5, z: 0.1, dz: 1.5, c: '#F2E5CD', roof: '#475569', rType: 'pyr', rh: 0.85, feats: [
    { t: 'win', f: 'S', x: 9.45, y: 4.0, z: 0.35, w: 1.2, h: 0.9, glass: '#FDE68A', altGlass: '#0F766E' },
  ]},
  { k: 'bldg', x: 0.9, y: 1.4, dx: 2.2, dy: 2.2, z: 0.1, dz: 1.4, c: '#EFE2C8', roof: '#78350F', rh: 0.75, axis: 'x', feats: [
    { t: 'door', f: 'S', x: 1.6, y: 3.6, c: '#5C3A21', altC: '#0D9488' },
  ]},
  { k: 'tree', x: 1.8, y: 5.8, z: 0.1, r: 0.85, c: '#EA580C', altC: '#EAB308' },
  { k: 'tree', x: 10.4, y: 7.4, z: 0.1, r: 0.72, c: '#D97706', blossom: '#FEF08A', altBlossom: null },
  { k: 'box', x: 4.6, y: 7.1, dx: 4.4, dy: 1.25, z: 0.25, dz: 0.3, c: '#9A3412' },
  { k: 'lantern', x: 6.8, y: 7.25, z: 0.55, h: 0.5, c: '#FDE047', only: 'orig' },
  { k: 'boat', x: 6.7, y: 9.7, z: -0.22, len: 1.65, axis: 'x', c: '#78350F', cabin: '#FDE047', altCabin: null },
  { k: 'box', x: 9.6, y: 8.8, dx: 0.55, dy: 0.55, z: 0.1, dz: 0.58, c: '#64748B', only: 'orig' },
  { k: 'bldg', x: 9.52, y: 8.72, dx: 0.71, dy: 0.71, z: 0.68, dz: 0.04, c: '#475569', roof: '#475569', rType: 'pyr', rh: 0.3, only: 'orig' },
  { k: 'box', x: 2.2, y: 9.6, dx: 0.26, dy: 0.26, z: 0.1, dz: 1.55, c: '#DC2626' },
  { k: 'box', x: 3.7, y: 9.6, dx: 0.26, dy: 0.26, z: 0.1, dz: 1.55, c: '#DC2626' },
  { k: 'box', x: 1.95, y: 9.55, dx: 2.25, dy: 0.36, z: 1.48, dz: 0.22, c: '#B91C1C' },
  { k: 'box', x: 2.9, y: 9.53, dx: 0.36, dy: 0.4, z: 1.18, dz: 0.34, c: '#F59E0B', only: 'orig' },
  { k: 'umb', x: 7.3, y: 1.4, z: 0.1, r: 0.75, a: '#B91C1C', altA: '#0D9488' },
  { k: 'flag', x: 7.4, y: 4.3, z: 0.1, h: 1.0, c: '#EA580C', only: 'orig' },
    ],
    buildDiffs: (P) => [
  diffAnchor(P, 5.2, 2.6, 4.7, 22, 'w10-spire', 'Pagoda Spire', 'Prop'),
  diffAnchor(P, 4.5, 4.15, 1.9, 22, 'w10-lantern', 'Eaves Lantern', 'Color'),
  diffAnchor(P, 1.6, 3.6, 0.5, 24, 'w10-gate', 'Gatehouse Door', 'Color'),
  diffAnchor(P, 9.45, 4.0, 0.8, 24, 'w10-shoji', 'Shoji Screen', 'Color'),
  diffAnchor(P, 7.4, 4.3, 1.0, 22, 'w10-flag', 'Court Banner', 'Prop'),
  diffAnchor(P, 1.8, 5.8, 1.4, 26, 'w10-maple', 'Maple Canopy', 'Color'),
  diffAnchor(P, 10.4, 7.4, 1.35, 23, 'w10-ginkgo', 'Ginkgo Blooms', 'Prop'),
  diffAnchor(P, 6.8, 7.25, 0.95, 22, 'w10-bridge', 'Bridge Post', 'Prop'),
  diffAnchor(P, 6.7, 9.7, 0.15, 24, 'w10-boat', 'Pond Skiff', 'Prop'),
  diffAnchor(P, 9.88, 9.08, 0.55, 22, 'w10-zen', 'Zen Stone Lamp', 'Prop'),
  diffAnchor(P, 3.08, 9.73, 1.35, 22, 'w10-torii', 'Torii Plaque', 'Prop'),
  diffAnchor(P, 7.3, 1.4, 0.85, 24, 'w10-umb', 'Tea Parasol', 'Color'),
    ],
  }),

  // 11. Winter Mountain Chalet (Set III · 12 diffs)
  makeWorld({
    id: 'winter-chalet',
    index: 11,
    title: 'Winter Mountain Chalet',
    set: 'SET III',
    setLabel: 'Horizons & Citadels',
    subtitle: 'Alpine ski lodge, frozen skating pond & snow-dusted pines',
    duration: 145,
    palette: {
  skyTop: '#7BA9D1',
  skyMid: '#CBE0F2',
  skyBot: '#F7EFE8',
  swatch: 'linear-gradient(90deg, #E2E8F0, #38BDF8, #DC2626)',
    },
    plinth: { top: '#F1F5F9', earth1: '#94A3B8', earth2: '#475569' },
    waters: [{ x: 6.4, y: 6.4, w: 4.5, d: 4.4, depth: 0.28, shallow: '#BAE6FD', deep: '#7DD3FC', rim: '#E2E8F0' }],
    pads: [{ x: 1.0, y: 5.5, w: 4.6, d: 5.4, c: '#DCE4EE', tex: 'plank' }],
    items: [
  { k: 'pine', x: 1.4, y: 2.3, z: 0.1, h: 2.8, r: 0.78, c: '#1E6B52', snow: true },
  { k: 'box', x: 1.32, y: 2.22, dx: 0.18, dy: 0.18, z: 2.95, dz: 0.22, c: '#FACC15', only: 'orig' },
  { k: 'bldg', x: 3.1, y: 2.2, dx: 3.8, dy: 3.4, z: 0.1, dz: 2.1, c: '#9A5B32', roof: '#E2E8F0', rh: 1.3, axis: 'y', courses: 4, feats: [
    { t: 'door', f: 'S', x: 4.6, y: 5.6, c: '#451A03' },
    { t: 'win', f: 'S', x: 5.9, y: 5.6, z: 0.7, glass: '#FDE68A', shutter: '#15803D', altShutter: '#B91C1C' },
  ]},
  { k: 'box', x: 5.8, y: 2.45, dx: 0.54, dy: 0.54, z: 2.95, dz: 0.95, c: '#64748B' },
  { k: 'box', x: 5.72, y: 2.37, dx: 0.7, dy: 0.7, z: 3.9, dz: 0.18, c: '#D97706', only: 'orig' },
  { k: 'custom', x: 5.0, y: 5.62, z: 2.35, h: 0.4, only: 'orig', draw: (ctx, P, rx, ry, rz) => {
    const wp = P.p(rx, ry, rz);
    ctx.strokeStyle = '#15803D';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(wp.x, wp.y, 7.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.arc(wp.x, wp.y + 6.8, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }},
  { k: 'bldg', x: 7.9, y: 1.8, dx: 2.3, dy: 2.2, z: 0.1, dz: 1.45, c: '#A6683C', roof: '#CBD5E1', rh: 0.7, axis: 'x', feats: [
    { t: 'win', f: 'S', x: 9.05, y: 4.0, z: 0.55, glass: '#FDE68A' },
  ]},
  { k: 'flag', x: 9.05, y: 2.9, z: 2.25, h: 0.7, c: '#DC2626', altC: '#2563EB' },
  { k: 'custom', x: 8.6, y: 4.02, z: 0.1, h: 1.2, only: 'orig', draw: (ctx, P, rx, ry, rz) => {
    for (const ox of [-0.15, 0.15]) {
      const b = P.p(rx + ox, ry, rz);
      const t = P.p(rx + ox, ry, rz + 1.15);
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(t.x, t.y);
      ctx.stroke();
    }
  }},
  { k: 'bldg', x: 1.1, y: 6.2, dx: 1.8, dy: 1.8, z: 0.1, dz: 1.6, c: '#8B5A3C', roof: '#E2E8F0', rType: 'pyr', rh: 0.75, feats: [
    { t: 'clock', f: 'S', x: 2.0, y: 8.02, z: 1.0, r: 0.34, hDeg: 270, altH: 60, mDeg: 0, altM: 180 },
  ]},
  { k: 'lantern', x: 3.3, y: 6.4, z: 0.1, h: 0.95, c: '#FBBF24', altC: '#22D3EE' },
  { k: 'box', x: 2.6, y: 9.6, dx: 1.35, dy: 0.78, z: 0.12, dz: 0.42, c: '#DC2626', altC: '#0D9488' },
  { k: 'custom', x: 5.1, y: 9.8, z: 0.1, h: 1.0, draw: (ctx, P, rx, ry, rz, twin) => {
    const s1 = P.p(rx, ry, rz + 0.24);
    const s2 = P.p(rx, ry, rz + 0.68);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(s1.x, s1.y, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(s2.x, s2.y, 5.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = twin ? '#2563EB' : '#F43F5E';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(s2.x - 5, s2.y + 4);
    ctx.lineTo(s2.x + 6, s2.y + 4);
    ctx.stroke();
  }},
  { k: 'box', x: 8.2, y: 8.3, dx: 0.95, dy: 0.58, z: -0.04, dz: 0.22, c: '#B45309', only: 'orig' },
  { k: 'pine', x: 10.6, y: 5.2, z: 0.1, h: 1.85, r: 0.55, c: '#1E6B52', snow: true },
    ],
    buildDiffs: (P) => [
  diffAnchor(P, 1.4, 2.3, 3.05, 22, 'w11-star', 'Pine Star', 'Prop'),
  diffAnchor(P, 6.07, 2.72, 3.95, 22, 'w11-chimney', 'Chimney Cap', 'Prop'),
  diffAnchor(P, 5.0, 5.62, 2.35, 22, 'w11-wreath', 'Gable Wreath', 'Prop'),
  diffAnchor(P, 5.9, 5.6, 0.95, 22, 'w11-shutter', 'Chalet Shutters', 'Color'),
  diffAnchor(P, 9.05, 2.9, 2.6, 22, 'w11-flag', 'Shed Pennant', 'Color'),
  diffAnchor(P, 8.6, 4.02, 0.7, 22, 'w11-skis', 'Ski Rack', 'Prop'),
  diffAnchor(P, 2.0, 8.02, 1.0, 22, 'w11-clock', 'Tower Clock', 'Geometry'),
  diffAnchor(P, 3.3, 6.4, 0.95, 22, 'w11-lamp', 'Porch Lantern', 'Color'),
  diffAnchor(P, 3.28, 9.99, 0.35, 24, 'w11-sleigh', 'Porch Sleigh', 'Color'),
  diffAnchor(P, 5.1, 9.8, 0.78, 22, 'w11-snowman', 'Snowman Scarf', 'Color'),
  diffAnchor(P, 8.68, 8.59, 0.08, 23, 'w11-sled', 'Pond Sled', 'Prop'),
  diffAnchor(P, 7.6, 9.8, 0.35, 22, 'w11-lantern2', 'Ice Edge Lamp', 'Prop'),
    ],
  }),

  // 12. Terracotta Cliff Monastery (Set III · 12 diffs)
  makeWorld({
    id: 'terracotta-monastery',
    index: 12,
    title: 'Terracotta Cliff Monastery',
    set: 'SET III',
    setLabel: 'Horizons & Citadels',
    subtitle: 'Sun-baked cloister arches, bell dome & olive herb terraces',
    duration: 145,
    palette: {
  skyTop: '#76BEE6',
  skyMid: '#CDEAFB',
  skyBot: '#FBE5C8',
  swatch: 'linear-gradient(90deg, #C85A3F, #F59E0B, #4D8B55)',
    },
    plinth: { top: '#DFD2B8', earth1: '#C59B76', earth2: '#7C5A41' },
    waters: [{ x: 7.4, y: 7.2, w: 3.8, d: 3.8, depth: 0.48, shallow: '#38BDF8', deep: '#0E7490', rim: '#E2D4BA' }],
    pads: [
  { x: 0.4, y: 0.4, w: 11.2, d: 5.4, z: 0, h: 0.55, c: '#E6D6BC', tex: 'cobble' },
  { x: 0.4, y: 5.8, w: 6.6, d: 5.8, z: 0, h: 0.14, c: '#DFCFAF', tex: 'tile' },
    ],
    items: [
  { k: 'bldg', x: 3.4, y: 1.0, dx: 3.6, dy: 2.8, z: 0.55, dz: 2.3, c: '#F5E7CE', rType: 'flat', feats: [
    { t: 'door', f: 'S', x: 5.2, y: 3.8, h: 1.35, c: '#7C2D12' },
    { t: 'win', f: 'S', x: 4.0, y: 3.8, z: 1.2, shutter: '#0F766E', altShutter: '#B91C1C' },
  ]},
  { k: 'dome', x: 5.2, y: 2.4, z: 2.85, r: 1.2, h: 1.35, c: '#C85A3F', altC: '#0284C7', cap: '#FDE047' },
  { k: 'bldg', x: 0.8, y: 1.2, dx: 2.1, dy: 2.1, z: 0.55, dz: 2.8, c: '#EFE0C4', roof: '#B45309', rType: 'pyr', rh: 0.95, finial: '#FDE047', altFinial: null, feats: [
    { t: 'clock', f: 'S', x: 1.85, y: 3.32, z: 1.9, r: 0.38, hDeg: 330, altH: 150, mDeg: 90, altM: 270 },
    { t: 'clock', f: 'N', x: 1.85, y: 1.18, z: 1.9, r: 0.38, hDeg: 330, altH: 150, mDeg: 90, altM: 270 },
  ]},
  { k: 'bldg', x: 7.8, y: 1.2, dx: 2.8, dy: 2.5, z: 0.55, dz: 1.85, c: '#F2E4CB', roof: '#C85A3F', rh: 0.78, axis: 'x', feats: [
    { t: 'awn', f: 'S', x: 9.2, y: 3.7, z: 1.05, w: 1.8, a: '#B45309', altA: '#0D9488' },
    { t: 'awn', f: 'N', x: 9.2, y: 1.2, z: 1.05, w: 1.8, a: '#B45309', altA: '#0D9488' },
  ]},
  { k: 'bldg', x: 0.9, y: 6.4, dx: 2.6, dy: 2.4, z: 0.14, dz: 1.75, c: '#F4EAD5', roof: '#475569', rh: 0.72, axis: 'y', feats: [
    { t: 'win', f: 'S', x: 2.2, y: 8.8, z: 0.75, flower: true, flowerOnly: 'orig', flowerCol: '#F43F5E' },
    { t: 'door', f: 'E', x: 3.5, y: 7.6, c: '#7C2D12', altC: '#0F766E' },
  ]},
  { k: 'cyl', x: 9.3, y: 9.1, z: -0.1, r: 0.75, h: 0.55, c: '#E5D8BF', top: '#F8F2E4', finial: '#F59E0B' },
  { k: 'box', x: 9.24, y: 9.04, dx: 0.14, dy: 0.14, z: 0.5, dz: 0.35, c: '#F59E0B' },
  { k: 'tree', x: 4.5, y: 6.4, z: 0.14, r: 0.72, c: '#4D8B55', blossom: '#F59E0B', altBlossom: null },
  { k: 'tree', x: 6.1, y: 9.8, z: 0.14, r: 0.68, c: '#3F8F47' },
  { k: 'umb', x: 5.5, y: 10.2, z: 0.14, r: 0.8, a: '#C85A3F', altA: '#2563EB' },
  { k: 'lantern', x: 6.5, y: 5.9, z: 0.14, h: 0.9, c: '#FDE047', altC: '#34D399' },
  { k: 'cyl', x: 1.5, y: 10.2, z: 0.14, r: 0.25, h: 0.6, c: '#C2593F', top: '#E68A5C', only: 'orig' },
  { k: 'flag', x: 10.2, y: 1.8, z: 2.95, h: 0.95, c: '#EF4444', only: 'orig' },
    ],
    buildDiffs: (P) => [
  diffAnchor(P, 5.2, 2.4, 3.45, 38, 'w12-dome', 'Sanctuary Dome', 'Color'),
  diffAnchor(P, 4.0, 3.8, 1.85, 22, 'w12-shutter', 'Cloister Shutters', 'Color'),
  diffAnchor(P, 1.85, 2.25, 4.45, 22, 'w12-finial', 'Tower Finial', 'Prop'),
  diffAnchor(P, 1.85, 3.32, 2.45, 22, 'w12-clock', 'Library Clock', 'Geometry'),
  diffAnchor(P, 9.2, 3.9, 1.45, 29, 'w12-awning', 'Pilgrim Awning', 'Color'),
  diffAnchor(P, 10.2, 1.8, 3.6, 22, 'w12-flag', 'Terrace Pennant', 'Prop'),
  diffAnchor(P, 3.5, 7.6, 0.5, 24, 'w12-roof', 'Dormitory Door', 'Color'),
  diffAnchor(P, 2.2, 8.8, 0.85, 22, 'w12-flower', 'Dormitory Flowers', 'Prop'),
  diffAnchor(P, 4.5, 6.4, 1.35, 28, 'w12-olive', 'Citrus Tree', 'Prop'),
  diffAnchor(P, 5.5, 10.2, 0.95, 24, 'w12-umb', 'Courtyard Parasol', 'Color'),
  diffAnchor(P, 6.5, 5.9, 0.95, 22, 'w12-lamp', 'Cloister Lamp', 'Color'),
  diffAnchor(P, 1.5, 10.2, 0.45, 22, 'w12-amphora', 'Garden Amphora', 'Prop'),
    ],
  }),

  // 13. Bamboo Watermill Hamlet (Set IV · 14 diffs)
  makeWorld({
    id: 'bamboo-hamlet',
    index: 13,
    title: 'Bamboo Watermill Hamlet',
    set: 'SET IV',
    setLabel: 'Master Guild Ateliers',
    subtitle: 'Spinning millwheel, bamboo stream & thatched tea cottages',
    duration: 155,
    palette: {
  skyTop: '#90C9E8',
  skyMid: '#DCEFF7',
  skyBot: '#F7ECD5',
  swatch: 'linear-gradient(90deg, #16A34A, #D97706, #0EA5E9)',
    },
    plinth: { top: '#7EB36B', earth1: '#8D795B', earth2: '#554736' },
    waters: [{ x: 4.5, y: 0.4, w: 2.8, d: 11.2, depth: 0.56, shallow: '#2DD4BF', deep: '#0D9488', rim: '#CBD5E1' }],
    pads: [
  { x: 0.4, y: 0.4, w: 4.0, d: 11.2, c: '#92BC7A', tex: 'cobble' },
  { x: 7.4, y: 0.4, w: 4.2, d: 11.2, c: '#DCD4C0', tex: 'cobble' },
    ],
    items: [
  { k: 'bldg', x: 1.0, y: 1.0, dx: 2.8, dy: 2.5, z: 0.1, dz: 1.9, c: '#F3E7D0', roof: '#78350F', rh: 1.0, axis: 'x', feats: [
    { t: 'win', f: 'S', x: 2.4, y: 3.5, z: 0.8, shutter: '#15803D', altShutter: '#B91C1C' },
  ]},
  { k: 'vane', x: 3.85, y: 2.25, z: 1.25, r: 1.1, c: '#B45309', altC: '#0EA5E9' },
  { k: 'bldg', x: 8.0, y: 1.1, dx: 2.7, dy: 2.4, z: 0.1, dz: 1.65, c: '#EFE0C4', roof: '#334155', rh: 0.85, axis: 'y', feats: [
    { t: 'win', f: 'S', x: 9.35, y: 3.5, z: 0.65, glass: '#FEF3C7', flower: true, flowerOnly: 'orig', flowerCol: '#F43F5E' },
    { t: 'door', f: 'E', x: 10.7, y: 2.3, c: '#7C2D12', altC: '#0D9488' },
  ]},
  { k: 'bldg', x: 8.1, y: 4.5, dx: 2.5, dy: 2.2, z: 0.1, dz: 1.45, c: '#F4EAD5', roof: '#475569', rh: 0.72, axis: 'x', feats: [
    { t: 'awn', f: 'S', x: 9.35, y: 6.7, z: 0.9, w: 1.6, a: '#0F766E', altA: '#DC2626' },
  ]},
  { k: 'bldg', x: 0.9, y: 4.5, dx: 2.4, dy: 2.2, z: 0.1, dz: 1.4, c: '#EFE2C8', roof: '#9A3412', rh: 0.72, axis: 'y', feats: [
    { t: 'door', f: 'S', x: 2.1, y: 6.7, c: '#5C3A21', altC: '#0F766E' },
  ]},
  { k: 'box', x: 3.9, y: 5.5, dx: 3.9, dy: 1.3, z: 0.25, dz: 0.3, c: '#854D0E' },
  { k: 'lantern', x: 5.85, y: 5.65, z: 0.55, h: 0.65, c: '#FDE047', altC: '#34D399' },
  { k: 'tree', x: 1.4, y: 8.2, z: 0.1, r: 0.8, c: '#22C55E', blossom: '#F472B6', altBlossom: null },
  { k: 'pine', x: 10.6, y: 8.0, z: 0.1, h: 1.9, r: 0.55, c: '#15803D' },
  { k: 'boat', x: 5.9, y: 9.4, z: -0.22, len: 1.75, axis: 'y', c: '#78350F', cabin: '#FDE68A', altCabin: null },
  { k: 'umb', x: 8.9, y: 9.8, z: 0.1, r: 0.82, a: '#DC2626', altA: '#2563EB' },
  { k: 'box', x: 2.4, y: 9.8, dx: 0.5, dy: 0.5, z: 0.1, dz: 0.55, c: '#CBD5E1', only: 'orig' },
  { k: 'bldg', x: 2.34, y: 9.74, dx: 0.62, dy: 0.62, z: 0.65, dz: 0.04, c: '#475569', roof: '#475569', rType: 'pyr', rh: 0.28, only: 'orig' },
  { k: 'flag', x: 2.4, y: 2.25, z: 3.0, h: 0.75, c: '#F59E0B', only: 'orig' },
  { k: 'cyl', x: 10.7, y: 9.0, z: 0.1, r: 0.26, h: 0.58, c: '#B45309', top: '#F59E0B', only: 'orig' },
  { k: 'lantern', x: 7.7, y: 7.6, z: 0.1, h: 0.8, c: '#FBBF24', altC: '#FB7185' },
    ],
    buildDiffs: (P) => [
  diffAnchor(P, 2.4, 3.5, 1.0, 22, 'w13-shutter', 'Mill Shutters', 'Color'),
  diffAnchor(P, 3.85, 2.25, 1.25, 25, 'w13-wheel', 'Waterwheel Rim', 'Color'),
  diffAnchor(P, 2.4, 2.25, 3.4, 22, 'w13-flag', 'Mill Pennant', 'Prop'),
  diffAnchor(P, 10.7, 2.3, 0.5, 24, 'w13-roof', 'Teahouse Door', 'Color'),
  diffAnchor(P, 9.35, 3.5, 0.75, 22, 'w13-flower', 'Tea Flowerbox', 'Prop'),
  diffAnchor(P, 9.35, 6.9, 1.0, 24, 'w13-awning', 'Shop Awning', 'Color'),
  diffAnchor(P, 2.1, 6.7, 0.5, 22, 'w13-door', 'Cottage Door', 'Color'),
  diffAnchor(P, 5.85, 5.65, 1.15, 22, 'w13-bridgelamp', 'Bridge Lamp', 'Color'),
  diffAnchor(P, 1.4, 8.2, 1.35, 24, 'w13-blossom', 'Tree Blossoms', 'Prop'),
  diffAnchor(P, 5.9, 9.4, 0.12, 24, 'w13-skiff', 'Skiff Cargo', 'Prop'),
  diffAnchor(P, 8.9, 9.8, 0.9, 24, 'w13-umb', 'Tea Parasol', 'Color'),
  diffAnchor(P, 2.65, 10.05, 0.55, 22, 'w13-stonelamp', 'Stone Lantern', 'Prop'),
  diffAnchor(P, 7.7, 7.6, 0.8, 22, 'w13-banklamp', 'Bank Lamp', 'Color'),
  diffAnchor(P, 10.7, 9.0, 0.4, 22, 'w13-jar', 'Rice Storage Jar', 'Prop'),
    ],
  }),

  // 14. Starlight Lantern Wharf (Set IV · 14 diffs)
  makeWorld({
    id: 'lantern-wharf',
    index: 14,
    title: 'Starlight Lantern Wharf',
    set: 'SET IV',
    setLabel: 'Master Guild Ateliers',
    subtitle: 'Harbor lantern tower, night market stalls & moored sampans',
    duration: 155,
    gulls: true,
    palette: {
  skyTop: '#67A9D8',
  skyMid: '#C3E3F7',
  skyBot: '#FCE2C0',
  swatch: 'linear-gradient(90deg, #F59E0B, #DC2626, #0EA5E9)',
    },
    plinth: { top: '#DFD2BC', earth1: '#A78B6B', earth2: '#634E3C' },
    waters: [{ x: 6.0, y: 5.5, w: 5.6, d: 6.1, depth: 0.65, shallow: '#22D3EE', deep: '#0369A1', rim: '#D6C9B2' }],
    pads: [
  { x: 0.4, y: 0.4, w: 11.2, d: 4.9, c: '#D8C8AE', tex: 'cobble' },
  { x: 0.4, y: 5.5, w: 5.4, d: 6.1, c: '#D6C6AA', tex: 'cobble' },
  { x: 5.8, y: 6.5, w: 4.8, d: 1.4, z: 0.05, h: 0.22, c: '#8B5A3C', tex: 'plank' },
    ],
    items: [
  { k: 'cyl', x: 2.0, y: 2.0, z: 0.12, r: 1.0, h: 3.3, c: '#F4EAD5', roof: '#DC2626', altRoof: '#0F766E', rh: 1.15, finial: '#FDE047' },
  { k: 'bldg', x: 4.1, y: 1.1, dx: 2.8, dy: 2.3, z: 0.12, dz: 1.8, c: '#F5E7CE', roof: '#334155', rh: 0.8, axis: 'x', feats: [
    { t: 'awn', f: 'S', x: 5.5, y: 3.4, z: 1.0, w: 2.0, a: '#DC2626', altA: '#0284C7', b: '#FDE047' },
  ]},
  { k: 'bldg', x: 7.7, y: 1.1, dx: 2.9, dy: 2.3, z: 0.12, dz: 1.9, c: '#EFE0C4', roof: '#B45309', rh: 0.82, axis: 'y', feats: [
    { t: 'win', f: 'S', x: 9.15, y: 3.4, z: 0.85, shutter: '#0F766E', altShutter: '#C2410C' },
    { t: 'clock', f: 'E', x: 10.62, y: 2.25, z: 1.1, r: 0.34, hDeg: 300, altH: 120, mDeg: 30, altM: 210 },
  ]},
  { k: 'bldg', x: 0.9, y: 5.8, dx: 2.6, dy: 2.4, z: 0.12, dz: 1.8, c: '#F3E5CA', roof: '#475569', rh: 0.85, axis: 'x', feats: [
    { t: 'win', f: 'S', x: 2.2, y: 8.2, z: 0.75, flower: true, flowerOnly: 'orig', flowerCol: '#F43F5E' },
    { t: 'door', f: 'E', x: 3.5, y: 7.0, c: '#78350F', altC: '#0F766E' },
  ]},
  { k: 'bldg', x: 1.0, y: 9.0, dx: 2.2, dy: 1.8, z: 0.12, dz: 1.4, c: '#E9DCC3', roof: '#0F766E', rh: 0.65, axis: 'y', feats: [
    { t: 'awn', f: 'S', x: 2.1, y: 10.8, z: 0.85, w: 1.5, a: '#F59E0B', altA: '#9F1239' },
  ]},
  { k: 'lantern', x: 4.5, y: 4.5, z: 0.12, h: 1.0, c: '#FDE047', altC: '#34D399' },
  { k: 'lantern', x: 11.0, y: 5.4, z: 0.12, h: 1.0, c: '#FB7185', altC: '#FDE047' },
  { k: 'box', x: 6.4, y: 6.8, dx: 0.68, dy: 0.68, z: 0.27, dz: 0.52, c: '#A16207' },
  { k: 'box', x: 6.5, y: 6.9, dx: 0.48, dy: 0.48, z: 0.79, dz: 0.38, c: '#F59E0B', only: 'orig' },
  { k: 'cyl', x: 10.1, y: 6.75, z: 0.27, r: 0.16, h: 0.45, c: '#475569', top: '#FBBF24', only: 'orig' },
  { k: 'boat', x: 7.5, y: 9.7, z: -0.24, len: 1.8, axis: 'x', c: '#9A3412', sail: '#FFFBEB', altSail: '#F59E0B' },
  { k: 'boat', x: 10.1, y: 9.5, z: -0.24, len: 1.5, axis: 'y', c: '#1E293B', cabin: '#EF4444', altCabin: null },
  { k: 'tree', x: 5.3, y: 10.7, z: 0.12, r: 0.66, c: '#3F8F47', blossom: '#FDE047', altBlossom: null },
    ],
    buildDiffs: (P) => [
  diffAnchor(P, 2.0, 2.0, 3.85, 28, 'w14-towerroof', 'Lighthouse Roof', 'Color'),
  diffAnchor(P, 5.3, 10.7, 1.25, 23, 'w14-finial', 'Wharf Blossoms', 'Prop'),
  diffAnchor(P, 5.5, 3.6, 1.1, 24, 'w14-stall1', 'Market Awning', 'Color'),
  diffAnchor(P, 9.15, 3.4, 1.05, 22, 'w14-shutter', 'Tavern Shutters', 'Color'),
  diffAnchor(P, 10.62, 2.25, 1.2, 22, 'w14-clock', 'Wharf Clock', 'Geometry'),
  diffAnchor(P, 4.5, 4.5, 1.05, 22, 'w14-lamp1', 'West Wharf Lamp', 'Color'),
  diffAnchor(P, 11.0, 5.4, 1.05, 22, 'w14-lamp2', 'East Wharf Lamp', 'Color'),
  diffAnchor(P, 3.5, 7.0, 0.5, 24, 'w14-guildroof', 'Warehouse Door', 'Color'),
  diffAnchor(P, 2.2, 8.2, 0.85, 22, 'w14-flower', 'Window Flowers', 'Prop'),
  diffAnchor(P, 2.1, 11.0, 0.9, 24, 'w14-shedawn', 'Shed Awning', 'Color'),
  diffAnchor(P, 6.74, 7.14, 0.9, 22, 'w14-crate', 'Pier Crate', 'Prop'),
  diffAnchor(P, 10.1, 6.75, 0.5, 22, 'w14-bollard', 'Pier Bollard', 'Prop'),
  diffAnchor(P, 7.5, 9.7, 0.45, 24, 'w14-sail', 'Sampan Sail', 'Color'),
  diffAnchor(P, 10.1, 9.5, 0.15, 24, 'w14-cabin', 'Sampan Cabin', 'Prop'),
    ],
  }),

  // 15. Royal Botanical Pavilion (Set IV · 14 diffs)
  makeWorld({
    id: 'royal-botanical',
    index: 15,
    title: 'Royal Botanical Pavilion',
    set: 'SET IV',
    setLabel: 'Master Guild Ateliers',
    subtitle: 'Twin glass domes, orangery arches, rose pergola & fountains',
    duration: 155,
    palette: {
  skyTop: '#87C6EB',
  skyMid: '#D8EEFB',
  skyBot: '#FAF0DC',
  swatch: 'linear-gradient(90deg, #10B981, #7DD3FC, #F59E0B)',
    },
    plinth: { top: '#7EB36E', earth1: '#C5B08B', earth2: '#7C674E' },
    waters: [
  { x: 4.5, y: 6.2, w: 3.0, d: 4.2, depth: 0.42, shallow: '#38BDF8', deep: '#0284C7', rim: '#E5D8BF' },
    ],
    pads: [
  { x: 0.5, y: 0.5, w: 11.0, d: 5.2, c: '#E5D8C2', tex: 'tile' },
  { x: 0.5, y: 6.0, w: 3.6, d: 5.5, c: '#DFD2B9', tex: 'cobble' },
  { x: 7.9, y: 6.0, w: 3.6, d: 5.5, c: '#DFD2B9', tex: 'cobble' },
    ],
    items: [
  { k: 'bldg', x: 3.8, y: 1.2, dx: 4.4, dy: 3.0, z: 0.12, dz: 1.7, c: '#F5EFE2', rType: 'flat', feats: [
    { t: 'door', f: 'S', x: 6.0, y: 4.2, h: 1.35, c: '#0F766E' },
    { t: 'win', f: 'S', x: 4.6, y: 4.2, z: 0.45, glass: '#A5F3FC', altGlass: '#FDE68A' },
    { t: 'win', f: 'S', x: 7.4, y: 4.2, z: 0.45, glass: '#A5F3FC', flower: true, flowerOnly: 'orig', flowerCol: '#EC4899' },
  ]},
  { k: 'dome', x: 6.0, y: 2.7, z: 1.82, r: 1.45, h: 1.75, c: '#7DD3FC', altC: '#34D399', cap: '#F59E0B' },
  { k: 'bldg', x: 0.9, y: 1.4, dx: 2.3, dy: 2.3, z: 0.12, dz: 1.4, c: '#EFE2C9', rType: 'flat' },
  { k: 'dome', x: 2.05, y: 2.55, z: 1.52, r: 0.98, h: 1.1, c: '#7DD3FC', cap: '#F59E0B', altCap: null },
  { k: 'bldg', x: 8.8, y: 1.4, dx: 2.3, dy: 2.3, z: 0.12, dz: 1.4, c: '#EFE2C9', rType: 'flat' },
  { k: 'dome', x: 9.95, y: 2.55, z: 1.52, r: 0.98, h: 1.1, c: '#7DD3FC', cap: '#F59E0B' },
  { k: 'flag', x: 9.95, y: 2.55, z: 2.6, h: 0.65, c: '#EC4899', only: 'orig' },
  { k: 'cyl', x: 6.0, y: 8.3, z: -0.1, r: 0.72, h: 0.55, c: '#E5D8BF', top: '#F8F2E4', finial: '#F59E0B', altFinial: null },
  { k: 'box', x: 5.94, y: 8.24, dx: 0.14, dy: 0.14, z: 0.45, dz: 0.35, c: '#F59E0B', only: 'orig' },
  { k: 'bldg', x: 1.0, y: 6.4, dx: 2.2, dy: 2.0, z: 0.12, dz: 1.4, c: '#F4EAD5', roof: '#B45309', altRoof: '#0F766E', rType: 'pyr', rh: 0.85 },
  { k: 'bldg', x: 8.8, y: 6.4, dx: 2.2, dy: 2.0, z: 0.12, dz: 1.4, c: '#F4EAD5', roof: '#0F766E', rh: 0.85, rType: 'pyr', feats: [
    { t: 'awn', f: 'S', x: 9.9, y: 8.4, z: 0.9, w: 1.5, a: '#EC4899', altA: '#F59E0B' },
  ]},
  { k: 'tree', x: 1.8, y: 10.1, z: 0.12, r: 0.7, c: '#22C55E', blossom: '#F97316', altBlossom: null },
  { k: 'tree', x: 10.2, y: 10.1, z: 0.12, r: 0.7, c: '#16A34A', blossom: '#F472B6' },
  { k: 'umb', x: 3.3, y: 9.8, z: 0.12, r: 0.74, a: '#0F766E', altA: '#E11D48' },
  { k: 'lantern', x: 3.7, y: 6.4, z: 0.12, h: 0.85, c: '#FDE047', altC: '#34D399' },
  { k: 'lantern', x: 8.3, y: 6.4, z: 0.12, h: 0.85, c: '#FDE047', altC: '#FB7185' },
  { k: 'cyl', x: 8.5, y: 10.4, z: 0.12, r: 0.24, h: 0.55, c: '#C2593F', top: '#E68A5C', only: 'orig' },
  { k: 'box', x: 5.7, y: 5.2, dx: 0.65, dy: 0.55, z: 0.12, dz: 0.38, c: '#9A3412', only: 'orig' },
    ],
    buildDiffs: (P) => [
  diffAnchor(P, 6.0, 2.7, 2.75, 32, 'w15-maindome', 'Main Glass Dome', 'Color'),
  diffAnchor(P, 4.6, 4.2, 0.85, 22, 'w15-westpane', 'West Glass Pane', 'Color'),
  diffAnchor(P, 7.4, 4.2, 0.75, 22, 'w15-eastflower', 'East Flowerbox', 'Prop'),
  diffAnchor(P, 2.05, 2.55, 2.65, 22, 'w15-westcap', 'West Dome Cap', 'Prop'),
  diffAnchor(P, 9.95, 2.55, 2.95, 22, 'w15-eastflag', 'East Dome Flag', 'Prop'),
  diffAnchor(P, 6.02, 5.48, 0.35, 22, 'w15-crate', 'Entry Planter', 'Prop'),
  diffAnchor(P, 3.7, 6.4, 0.85, 22, 'w15-lamp1', 'West Garden Lamp', 'Color'),
  diffAnchor(P, 8.3, 6.4, 0.85, 22, 'w15-lamp2', 'East Garden Lamp', 'Color'),
  diffAnchor(P, 2.1, 7.4, 1.85, 24, 'w15-gazebo', 'West Gazebo Roof', 'Color'),
  diffAnchor(P, 9.9, 8.6, 0.95, 24, 'w15-awning', 'East Canopy', 'Color'),
  diffAnchor(P, 6.0, 8.3, 0.65, 22, 'w15-spout', 'Fountain Spout', 'Prop'),
  diffAnchor(P, 1.8, 10.1, 1.25, 23, 'w15-citrus', 'Citrus Blooms', 'Prop'),
  diffAnchor(P, 3.3, 9.8, 0.85, 23, 'w15-umb', 'Garden Parasol', 'Color'),
  diffAnchor(P, 8.5, 10.4, 0.4, 22, 'w15-urn', 'Terracotta Urn', 'Prop'),
    ],
  }),

  // 16. Skyship Drydock Atelier (Set IV · 14 diffs)
  makeWorld({
    id: 'skyship-drydock',
    index: 16,
    title: 'Skyship Drydock Atelier',
    set: 'SET IV',
    setLabel: 'Master Guild Ateliers',
    subtitle: 'Moored brass airship, gantry crane, steam tanks & atelier',
    duration: 155,
    palette: {
  skyTop: '#6BA7D6',
  skyMid: '#BFE0F5',
  skyBot: '#F7E1BE',
  swatch: 'linear-gradient(90deg, #D97706, #0D9488, #E11D48)',
    },
    plinth: { top: '#D8CEBA', earth1: '#8D7F71', earth2: '#524942' },
    pads: [
  { x: 4.4, y: 2.2, w: 6.4, d: 5.6, z: 0, h: 0.14, c: '#A67249', tex: 'plank' },
  { x: 0.4, y: 0.4, w: 3.8, d: 11.2, c: '#CFC5B1', tex: 'cobble' },
    ],
    items: [
  { k: 'bldg', x: 9.0, y: 1.2, dx: 1.3, dy: 1.3, z: 0.14, dz: 3.5, c: '#475569', rType: 'flat', courses: 5, feats: [
    { t: 'door', f: 'S', x: 9.65, y: 2.5, c: '#78350F', altC: '#0D9488' },
  ]},
  { k: 'flag', x: 9.65, y: 1.85, z: 3.64, h: 0.9, c: '#EF4444', altC: '#FBBF24' },
  { k: 'box', x: 0.9, y: 1.2, dx: 0.65, dy: 0.65, z: 0.14, dz: 3.6, c: '#B45309' },
  { k: 'box', x: 0.9, y: 1.2, dx: 1.6, dy: 0.5, z: 3.74, dz: 0.34, c: '#D97706' },
  { k: 'custom', x: 2.1, y: 2.2, z: 2.8, h: 1.0, only: 'orig', draw: (ctx, P, rx, ry, rz) => {
    const t = P.p(rx, ry, rz + 0.94);
    const e = P.p(rx, ry, rz);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(t.x, t.y);
    ctx.lineTo(e.x, e.y);
    ctx.stroke();
    isoBox(ctx, P, rx - 0.32, ry - 0.32, rz - 0.6, 0.65, 0.65, 0.6, '#C08552', false);
  }},
  { k: 'bldg', x: 1.1, y: 6.2, dx: 3.0, dy: 2.6, z: 0.14, dz: 1.65, c: '#EFE3CC', roof: '#334155', rh: 1.0, axis: 'x', feats: [
    { t: 'win', f: 'S', x: 2.6, y: 8.8, z: 0.55, glass: '#FDE68A', altGlass: '#38BDF8' },
    { t: 'clock', f: 'E', x: 4.12, y: 7.5, z: 0.95, r: 0.34, hDeg: 300, altH: 150, mDeg: 60, altM: 240 },
  ]},
  { k: 'box', x: 2.3, y: 7.3, dx: 0.72, dy: 0.55, z: 2.2, dz: 0.12, c: '#FBBF24', altC: '#38BDF8' },
  { k: 'bldg', x: 0.8, y: 3.7, dx: 2.0, dy: 1.8, z: 0.14, dz: 1.8, c: '#B85D43', roof: '#475569', rh: 0.7, axis: 'y', feats: [
    { t: 'door', f: 'E', x: 2.8, y: 4.6, c: '#78350F', altC: '#F59E0B' },
  ]},
  { k: 'box', x: 1.5, y: 4.3, dx: 0.45, dy: 0.45, z: 2.3, dz: 0.7, c: '#64748B' },
  { k: 'box', x: 1.44, y: 4.24, dx: 0.57, dy: 0.57, z: 3.0, dz: 0.16, c: '#F59E0B', only: 'orig' },
  { k: 'bldg', x: 5.8, y: 3.8, dx: 2.0, dy: 1.0, z: 2.1, dz: 0.65, c: '#78350F', rType: 'flat' },
  { k: 'dome', x: 6.8, y: 4.3, z: 3.5, r: 1.32, h: 1.5, c: '#DC2626', altC: '#0D9488', cap: '#FDE047' },
  { k: 'custom', x: 7.8, y: 4.3, z: 2.1, h: 1.0, only: 'orig', draw: (ctx, P, rx, ry, rz) => {
    const t0 = P.p(rx, ry, rz + 0.52);
    const t1 = P.p(rx + 0.95, ry, rz + 0.98);
    const t2 = P.p(rx + 0.75, ry, rz + 0.12);
    poly(ctx, [t0, t1, t2], '#F59E0B', '#1E293B', 1);
  }},
  { k: 'cyl', x: 6.2, y: 9.1, z: 0.14, r: 0.48, h: 0.92, c: '#B45309', top: '#F59E0B' },
  { k: 'custom', x: 6.2, y: 9.1, z: 1.2, h: 0.4, only: 'orig', draw: (ctx, P, rx, ry, rz) => {
    const gp = P.p(rx, ry, rz);
    ctx.fillStyle = '#FFFDF5';
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(gp.x, gp.y, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }},
  { k: 'boat', x: 9.2, y: 9.0, z: 0.14, len: 1.6, axis: 'x', c: '#92400E', sail: '#FFFBEB', altSail: '#0EA5E9' },
  { k: 'box', x: 1.5, y: 9.8, dx: 1.2, dy: 0.65, z: 0.14, dz: 0.5, c: '#854D0E' },
  { k: 'box', x: 1.72, y: 9.92, dx: 0.72, dy: 0.4, z: 0.64, dz: 0.1, c: '#38BDF8', only: 'orig' },
  { k: 'lantern', x: 4.5, y: 9.4, z: 0.14, h: 0.9, c: '#FDE047', altC: '#FB7185' },
  { k: 'lantern', x: 10.6, y: 5.5, z: 0.14, h: 0.9, c: '#FDE047', altC: '#34D399' },
    ],
    buildDiffs: (P) => [
  diffAnchor(P, 6.8, 4.3, 4.15, 34, 'w16-envelope', 'Skyship Canopy', 'Color'),
  diffAnchor(P, 9.65, 2.5, 0.55, 24, 'w16-gondola', 'Mast Tower Door', 'Color'),
  diffAnchor(P, 8.45, 4.3, 2.55, 23, 'w16-rudder', 'Skyship Tailfin', 'Prop'),
  diffAnchor(P, 9.65, 1.85, 4.15, 22, 'w16-flag', 'Mooring Pennant', 'Color'),
  diffAnchor(P, 2.1, 2.2, 2.5, 24, 'w16-crane', 'Gantry Crate', 'Prop'),
  diffAnchor(P, 2.8, 4.6, 0.55, 23, 'w16-foundry', 'Foundry Door', 'Color'),
  diffAnchor(P, 1.72, 4.52, 3.08, 22, 'w16-chimney', 'Foundry Cap', 'Prop'),
  diffAnchor(P, 2.6, 8.8, 0.9, 22, 'w16-atelierwin', 'Atelier Window', 'Color'),
  diffAnchor(P, 4.12, 7.5, 1.05, 22, 'w16-clock', 'Atelier Clock', 'Geometry'),
  diffAnchor(P, 2.66, 7.57, 2.26, 22, 'w16-skylight', 'Roof Skylight', 'Color'),
  diffAnchor(P, 6.2, 9.1, 1.1, 22, 'w16-tank', 'Steam Gauge', 'Prop'),
  diffAnchor(P, 9.2, 9.0, 0.55, 26, 'w16-anchor', 'Skiff Sail', 'Color'),
  diffAnchor(P, 2.08, 10.12, 0.65, 22, 'w16-scroll', 'Blueprint Scroll', 'Prop'),
  diffAnchor(P, 10.6, 5.5, 0.95, 22, 'w16-eastlamp', 'Drydock Lamp', 'Color'),
    ],
  }),
];
