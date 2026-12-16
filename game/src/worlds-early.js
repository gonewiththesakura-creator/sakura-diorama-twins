import { createProjector, diffAnchor, isoBox, isoRoofPyramid, poly } from './iso-engine.js';

function makeWorld(cfg) {
  const P = createProjector(280, 114, 22.8);
  return { ...cfg, P, diffs: cfg.buildDiffs(P) };
}

export const EARLY_WORLDS = [
  // 1. Coastal Windmill Pier (Set I · 8 diffs)
  makeWorld({
    id: 'coastal-windmill',
    index: 1,
    title: 'Coastal Windmill Pier',
    set: 'SET I',
    setLabel: 'Sunlit Harbors',
    subtitle: 'Windmill sails, harbor cottages, timber pier & fishing boats',
    duration: 130,
    gulls: true,
    palette: {
  skyTop: '#8FCBF0',
  skyMid: '#D8EEF8',
  skyBot: '#F7EBD5',
  swatch: 'linear-gradient(90deg, #38BDF8, #E07A5F, #F4C95D)',
    },
    plinth: { top: '#E8DEC6', earth1: '#C5B08B', earth2: '#8B7355' },
    waters: [{ x: 5.8, y: 5.0, w: 5.8, d: 6.6, depth: 0.65, shallow: '#38BDF8', deep: '#0E7490', rim: '#D6CBB3' }],
    pads: [
  { x: 0.4, y: 0.4, w: 5.2, d: 5.2, c: '#86B373' },
  { x: 5.8, y: 0.4, w: 5.8, d: 4.4, c: '#DCD1BA', tex: 'cobble' },
  { x: 0.4, y: 5.8, w: 5.2, d: 5.8, c: '#DFD5BE', tex: 'cobble' },
  { x: 5.6, y: 6.0, w: 5.0, d: 1.5, z: 0.05, h: 0.2, c: '#A67249', tex: 'plank' },
    ],
    items: [
  { k: 'cyl', x: 2.6, y: 2.5, z: 0.12, r: 1.15, h: 3.1, c: '#F5EFE2', top: '#DFD3BE', roof: '#C85A3F', rh: 1.35, finial: '#F59E0B' },
  { k: 'vane', x: 2.6, y: 3.68, z: 2.65, r: 1.25, c: '#FFF8E7', altC: '#F59E0B' },
  { k: 'bldg', x: 0.8, y: 6.2, dx: 3.0, dy: 2.5, z: 0.12, dz: 1.9, c: '#F4EAD5', roof: '#D46244', rh: 1.0, axis: 'x', feats: [
    { t: 'awn', f: 'S', x: 1.85, y: 8.7, z: 1.05, w: 1.6, a: '#E07A5F', altA: '#0D9488' },
    { t: 'win', f: 'E', x: 3.8, y: 7.4, z: 0.85, shutter: '#2A6F7D', flower: true, flowerOnly: 'orig', flowerCol: '#F43F5E' },
    { t: 'door', f: 'N', x: 2.3, y: 6.2, c: '#7C4A2D' },
    { t: 'win', f: 'W', x: 0.8, y: 7.4, z: 0.85, shutter: '#2A6F7D' },
  ]},
  { k: 'box', x: 1.6, y: 6.6, dx: 0.48, dy: 0.48, z: 2.8, dz: 0.8, c: '#B85D43' },
  { k: 'box', x: 1.52, y: 6.52, dx: 0.64, dy: 0.64, z: 3.6, dz: 0.18, c: '#F59E0B', only: 'orig' },
  { k: 'bldg', x: 6.2, y: 0.9, dx: 2.8, dy: 2.4, z: 0.12, dz: 2.0, c: '#EFE3CA', roof: '#2A6F7D', rh: 0.95, axis: 'y', feats: [
    { t: 'door', f: 'S', x: 7.6, y: 3.3, c: '#78350F', altC: '#0D9488' },
    { t: 'win', f: 'E', x: 9.0, y: 2.1, z: 0.9, shutter: '#C85A3F' },
    { t: 'win', f: 'N', x: 7.6, y: 0.9, z: 0.9 },
  ]},
  { k: 'bldg', x: 9.4, y: 1.2, dx: 1.8, dy: 2.0, z: 0.12, dz: 1.5, c: '#F5E7CE', roof: '#C85A3F', rh: 0.65, axis: 'x', feats: [
    { t: 'awn', f: 'S', x: 10.3, y: 3.2, z: 0.9, w: 1.4, a: '#F59E0B', b: '#FFFDF5' },
  ]},
  { k: 'bldg', x: 0.8, y: 9.2, dx: 2.2, dy: 1.8, z: 0.12, dz: 1.4, c: '#E9DCC3', roof: '#475569', rh: 0.7, axis: 'x', feats: [
    { t: 'win', f: 'S', x: 1.9, y: 11.0, z: 0.55, shutter: '#0F766E' },
  ]},
  { k: 'tree', x: 4.5, y: 1.4, z: 0.12, r: 0.76, c: '#4D8B55' },
  { k: 'tree', x: 4.4, y: 9.8, z: 0.12, r: 0.72, c: '#5B9A58' },
  { k: 'box', x: 4.8, y: 4.2, dx: 0.62, dy: 0.62, z: 0.12, dz: 0.55, c: '#C08552' },
  { k: 'box', x: 5.0, y: 4.4, dx: 0.52, dy: 0.52, z: 0.67, dz: 0.42, c: '#A96D3E', only: 'orig' },
  { k: 'cyl', x: 7.0, y: 6.25, z: 0.25, r: 0.15, h: 0.4, c: '#475569', top: '#FBBF24' },
  { k: 'cyl', x: 10.0, y: 6.25, z: 0.25, r: 0.16, h: 0.44, c: '#475569', top: '#FBBF24', only: 'orig' },
  { k: 'boat', x: 8.6, y: 9.4, z: -0.25, len: 1.85, axis: 'x', c: '#C2410C', sail: '#FFFBEB', cabin: '#F8FAFC', altCabin: null },
  { k: 'boat', x: 10.3, y: 7.8, z: -0.25, len: 1.35, axis: 'y', c: '#0F766E', sail: '#FEF3C7' },
    ],
    buildDiffs: (P) => [
  diffAnchor(P, 2.6, 3.68, 2.65, 36, 'w1-vane', 'Windmill Sails', 'Color'),
  diffAnchor(P, 1.85, 8.9, 1.15, 25, 'w1-awning', 'Cottage Awning', 'Color'),
  diffAnchor(P, 3.9, 7.4, 0.95, 24, 'w1-flower', 'Window Flowerbox', 'Prop'),
  diffAnchor(P, 1.84, 6.84, 3.68, 22, 'w1-chimney', 'Chimney Cap', 'Prop'),
  diffAnchor(P, 7.6, 3.3, 0.6, 25, 'w1-boathouse', 'Boathouse Door', 'Color'),
  diffAnchor(P, 5.26, 4.66, 0.85, 22, 'w1-crate', 'Harbor Crate', 'Prop'),
  diffAnchor(P, 10.0, 6.25, 0.48, 22, 'w1-bollard', 'Pier Bollard', 'Prop'),
  diffAnchor(P, 8.6, 9.4, 0.15, 27, 'w1-boat', 'Boat Cabin', 'Prop'),
    ],
  }),

  // 2. Kyoto Canal Bridge (Set I · 8 diffs)
  makeWorld({
    id: 'kyoto-canal',
    index: 2,
    title: 'Kyoto Canal Bridge',
    set: 'SET I',
    setLabel: 'Sunlit Harbors',
    subtitle: 'Vermilion canal bridge, machiya teahouses & sakura trees',
    duration: 130,
    palette: {
  skyTop: '#B2D8EE',
  skyMid: '#E6ECF5',
  skyBot: '#FCE5DC',
  swatch: 'linear-gradient(90deg, #F472B6, #DC2626, #14B8A6)',
    },
    plinth: { top: '#8AB178', earth1: '#9C8B74', earth2: '#635647' },
    waters: [{ x: 4.5, y: 0.4, w: 3.0, d: 11.2, depth: 0.62, shallow: '#2DD4BF', deep: '#0F766E', rim: '#CBD5E1' }],
    pads: [
  { x: 0.4, y: 0.4, w: 4.0, d: 11.2, c: '#DCD8CD', tex: 'cobble' },
  { x: 7.6, y: 0.4, w: 4.0, d: 11.2, c: '#DCD8CD', tex: 'cobble' },
    ],
    items: [
  { k: 'bldg', x: 0.9, y: 1.1, dx: 2.9, dy: 2.8, z: 0.12, dz: 1.45, c: '#F3E8D2', roof: '#334155', rh: 0.65, axis: 'y', feats: [
    { t: 'door', f: 'S', x: 2.35, y: 3.9, c: '#8B4513' },
    { t: 'win', f: 'E', x: 3.8, y: 2.5, z: 0.45, glass: '#FEF3C7' },
    { t: 'win', f: 'W', x: 0.9, y: 2.5, z: 0.45, glass: '#FEF3C7' },
  ]},
  { k: 'bldg', x: 1.3, y: 1.5, dx: 2.1, dy: 2.0, z: 1.57, dz: 1.0, c: '#EFE2C8', roof: '#1E293B', rType: 'pyr', rh: 0.85, finial: '#FBBF24', altFinial: null },
  { k: 'bldg', x: 8.1, y: 1.2, dx: 2.7, dy: 2.5, z: 0.12, dz: 1.6, c: '#F4EAD6', roof: '#475569', rType: 'pyr', rh: 0.9, feats: [
    { t: 'win', f: 'S', x: 9.45, y: 3.7, z: 0.55, glass: '#FEF9C3', shutter: '#B91C1C', altShutter: '#0D9488' },
    { t: 'door', f: 'N', x: 9.45, y: 1.2, c: '#78350F' },
  ]},
  { k: 'bldg', x: 8.2, y: 4.4, dx: 2.6, dy: 2.2, z: 0.12, dz: 1.4, c: '#EFE0C4', roof: '#334155', rh: 0.72, axis: 'x', feats: [
    { t: 'awn', f: 'S', x: 9.5, y: 6.6, z: 0.88, w: 1.6, a: '#B91C1C', altA: '#0284C7' },
  ]},
  { k: 'bldg', x: 0.9, y: 7.4, dx: 2.5, dy: 2.3, z: 0.12, dz: 1.4, c: '#F2E5CD', roof: '#475569', rh: 0.72, axis: 'y', feats: [
    { t: 'win', f: 'S', x: 2.15, y: 9.7, z: 0.5, glass: '#FEF3C7', flower: true, flowerCol: '#F472B6' },
  ]},
  { k: 'box', x: 3.9, y: 4.8, dx: 1.3, dy: 1.7, z: 0.2, dz: 0.34, c: '#DC2626' },
  { k: 'box', x: 5.05, y: 4.8, dx: 1.9, dy: 1.7, z: 0.45, dz: 0.38, c: '#EF4444' },
  { k: 'box', x: 6.8, y: 4.8, dx: 1.3, dy: 1.7, z: 0.2, dz: 0.34, c: '#DC2626' },
  { k: 'lantern', x: 5.9, y: 4.85, z: 0.83, h: 0.7, c: '#FBBF24', altC: '#34D399' },
  { k: 'lantern', x: 5.9, y: 6.45, z: 0.83, h: 0.7, c: '#FBBF24' },
  { k: 'tree', x: 2.1, y: 5.3, z: 0.12, r: 0.86, c: '#F472B6', blossom: '#FFF1F2' },
  { k: 'tree', x: 10.2, y: 8.0, z: 0.12, r: 0.78, c: '#65A30D' },
  { k: 'box', x: 1.5, y: 10.3, dx: 0.42, dy: 0.42, z: 0.12, dz: 0.58, c: '#CBD5E1', only: 'orig' },
  { k: 'box', x: 1.44, y: 10.24, dx: 0.54, dy: 0.54, z: 0.7, dz: 0.28, c: '#FDE047', only: 'orig' },
  { k: 'boat', x: 6.0, y: 9.2, z: -0.24, len: 1.8, axis: 'y', c: '#854D0E', cabin: '#FDE68A', altCabin: null },
  { k: 'umb', x: 9.1, y: 9.6, z: 0.12, r: 0.86, a: '#DC2626', altA: '#2563EB' },
  { k: 'flag', x: 3.4, y: 4.4, z: 0.12, h: 1.15, c: '#DC2626', only: 'orig' },
    ],
    buildDiffs: (P) => [
  diffAnchor(P, 2.35, 2.5, 3.65, 24, 'w2-finial', 'Pagoda Finial', 'Prop'),
  diffAnchor(P, 5.9, 4.85, 1.5, 23, 'w2-lantern', 'Bridge Lantern', 'Color'),
  diffAnchor(P, 9.45, 3.7, 0.9, 24, 'w2-shutter', 'Pavilion Shutters', 'Color'),
  diffAnchor(P, 9.5, 6.85, 1.0, 24, 'w2-awning', 'Teahouse Awning', 'Color'),
  diffAnchor(P, 1.7, 10.5, 0.75, 22, 'w2-stonelamp', 'Stone Lantern', 'Prop'),
  diffAnchor(P, 6.0, 9.2, 0.05, 25, 'w2-skiff', 'Skiff Cargo', 'Prop'),
  diffAnchor(P, 9.1, 9.6, 0.95, 26, 'w2-parasol', 'Garden Parasol', 'Color'),
  diffAnchor(P, 3.4, 4.4, 1.15, 22, 'w2-banner', 'Canal Banner', 'Prop'),
    ],
  }),

  // 3. Alpine Viaduct Station (Set I · 8 diffs)
  makeWorld({
    id: 'alpine-viaduct',
    index: 3,
    title: 'Alpine Viaduct Station',
    set: 'SET I',
    setLabel: 'Sunlit Harbors',
    subtitle: 'Stone viaduct railway, tramcar, pine forest & chalet station',
    duration: 130,
    palette: {
  skyTop: '#85BCE4',
  skyMid: '#D4EBF9',
  skyBot: '#F2EFE6',
  swatch: 'linear-gradient(90deg, #475569, #10B981, #F1F5F9)',
    },
    plinth: { top: '#78A769', earth1: '#94A3B8', earth2: '#475569' },
    waters: [{ x: 7.8, y: 4.8, w: 3.8, d: 6.8, depth: 0.56, shallow: '#67E8F9', deep: '#0284C7', rim: '#94A3B8' }],
    pads: [
  { x: 1.4, y: 5.0, w: 5.6, d: 5.4, c: '#CBD5E1', tex: 'cobble' },
  { x: 7.4, y: 6.8, w: 4.2, d: 1.5, z: 0.08, h: 0.24, c: '#85583A', tex: 'plank' },
    ],
    items: [
  { k: 'box', x: 0.7, y: 1.3, dx: 0.85, dy: 1.5, z: 0, dz: 1.85, c: '#CBD5E1', courses: 3 },
  { k: 'box', x: 3.3, y: 1.3, dx: 0.85, dy: 1.5, z: 0, dz: 1.85, c: '#CBD5E1', courses: 3 },
  { k: 'box', x: 5.9, y: 1.3, dx: 0.85, dy: 1.5, z: 0, dz: 1.85, c: '#CBD5E1', courses: 3 },
  { k: 'box', x: 8.5, y: 1.3, dx: 0.85, dy: 1.5, z: 0, dz: 1.85, c: '#CBD5E1', courses: 3 },
  { k: 'box', x: 10.6, y: 1.3, dx: 0.85, dy: 1.5, z: 0, dz: 1.85, c: '#CBD5E1', courses: 3 },
  { k: 'box', x: 0.5, y: 1.25, dx: 11.1, dy: 1.6, z: 1.82, dz: 0.45, c: '#E2E8F0' },
  { k: 'bldg', x: 4.2, y: 1.5, dx: 3.0, dy: 1.1, z: 2.27, dz: 0.95, c: '#FFFBEB', roof: '#334155', rh: 0.3, axis: 'x' },
  { k: 'box', x: 4.2, y: 1.48, dx: 3.0, dy: 1.14, z: 2.5, dz: 0.28, c: '#DC2626', altC: '#2563EB' },
  { k: 'bldg', x: 2.3, y: 5.3, dx: 3.3, dy: 2.9, z: 0.12, dz: 1.75, c: '#F5E6CA', roof: '#475569', rh: 1.2, axis: 'y', feats: [
    { t: 'clock', f: 'S', x: 4.2, y: 8.22, z: 1.45, r: 0.36, hDeg: 300, altH: 130, mDeg: 60, altM: 120 },
    { t: 'door', f: 'S', x: 3.0, y: 8.2, c: '#7C2D12' },
    { t: 'win', f: 'E', x: 5.6, y: 6.7, z: 0.75, shutter: '#2D6A4F', altShutter: '#B91C1C' },
  ]},
  { k: 'flag', x: 3.95, y: 6.75, z: 3.0, h: 0.75, c: '#FBBF24', altC: '#EF4444' },
  { k: 'bldg', x: 0.9, y: 3.3, dx: 2.0, dy: 1.7, z: 0.12, dz: 1.3, c: '#E2D4BA', roof: '#78350F', rh: 0.65, axis: 'x' },
  { k: 'bldg', x: 1.2, y: 8.8, dx: 2.1, dy: 1.8, z: 0.12, dz: 1.35, c: '#F3E5CA', roof: '#334155', rh: 0.7, axis: 'x', feats: [
    { t: 'awn', f: 'S', x: 2.25, y: 10.6, z: 0.85, w: 1.4, a: '#0F766E', altA: '#EA580C' },
  ]},
  { k: 'pine', x: 1.3, y: 5.8, z: 0.12, h: 2.35, r: 0.68, c: '#2D6A4F', snow: true },
  { k: 'pine', x: 10.4, y: 4.0, z: 0.12, h: 2.25, r: 0.65, c: '#2D6A4F', snow: true },
  { k: 'pine', x: 9.8, y: 10.2, z: 0.12, h: 1.55, r: 0.52, c: '#1E6B52', snow: true, only: 'orig' },
  { k: 'box', x: 6.2, y: 9.2, dx: 0.68, dy: 0.58, z: 0.12, dz: 0.44, c: '#9A3412' },
  { k: 'box', x: 6.28, y: 9.28, dx: 0.52, dy: 0.42, z: 0.56, dz: 0.34, c: '#EAB308', only: 'orig' },
  { k: 'custom', x: 8.7, y: 3.6, z: 0.12, h: 2.4, draw: (ctx, P, rx, ry, rz, twin) => {
    const b = P.p(rx, ry, rz);
    const t = P.p(rx, ry, rz + 2.35);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(t.x, t.y);
    ctx.stroke();
    ctx.strokeStyle = twin ? '#10B981' : '#EF4444';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(t.x, t.y);
    ctx.lineTo(t.x + 15, twin ? t.y - 9 : t.y + 4);
    ctx.stroke();
  }},
    ],
    buildDiffs: (P) => [
  diffAnchor(P, 5.7, 2.05, 2.75, 28, 'w3-tram', 'Tramcar Livery', 'Color'),
  diffAnchor(P, 4.2, 8.22, 1.55, 23, 'w3-clock', 'Station Clock', 'Geometry'),
  diffAnchor(P, 5.65, 6.7, 0.9, 23, 'w3-shutter', 'Chalet Shutters', 'Color'),
  diffAnchor(P, 3.95, 6.75, 3.45, 23, 'w3-flag', 'Chalet Pennant', 'Color'),
  diffAnchor(P, 8.8, 3.6, 2.35, 24, 'w3-signal', 'Signal Semaphore', 'Geometry'),
  diffAnchor(P, 6.54, 9.57, 0.72, 23, 'w3-luggage', 'Luggage Trunk', 'Prop'),
  diffAnchor(P, 2.25, 10.8, 0.95, 24, 'w3-awning', 'Tavern Awning', 'Color'),
  diffAnchor(P, 9.8, 10.2, 0.85, 25, 'w3-pine', 'Creek Sapling', 'Prop'),
    ],
  }),

  // 4. Mediterranean Harbor Market (Set I · 8 diffs)
  makeWorld({
    id: 'med-harbor',
    index: 4,
    title: 'Mediterranean Harbor Market',
    set: 'SET I',
    setLabel: 'Sunlit Harbors',
    subtitle: 'Stucco cliffside villas, market stalls & harbor felucca',
    duration: 130,
    gulls: true,
    palette: {
  skyTop: '#6EC1E4',
  skyMid: '#C7EAFA',
  skyBot: '#FAECD4',
  swatch: 'linear-gradient(90deg, #0284C7, #F59E0B, #E11D48)',
    },
    plinth: { top: '#EFE4CE', earth1: '#D0B48A', earth2: '#8C6E4E' },
    waters: [{ x: 6.4, y: 6.0, w: 5.2, d: 5.6, depth: 0.65, shallow: '#22D3EE', deep: '#0369A1', rim: '#DFD2B9' }],
    pads: [
  { x: 0.4, y: 0.4, w: 11.2, d: 4.8, z: 0, h: 0.45, c: '#E7DAC0', tex: 'cobble' },
  { x: 0.4, y: 5.4, w: 5.6, d: 6.2, z: 0, h: 0.14, c: '#E9DDC4', tex: 'tile' },
    ],
    items: [
  { k: 'bldg', x: 1.0, y: 1.0, dx: 2.8, dy: 2.8, z: 0.45, dz: 2.1, c: '#FFF8EB', rType: 'flat', feats: [
    { t: 'win', f: 'S', x: 2.4, y: 3.8, z: 1.1, shutter: '#0284C7' },
    { t: 'win', f: 'E', x: 3.8, y: 2.4, z: 1.1, shutter: '#0284C7' },
  ]},
  { k: 'dome', x: 2.4, y: 2.4, z: 2.55, r: 1.1, h: 1.25, c: '#D95D39', altC: '#0284C7', cap: '#FDE047' },
  { k: 'bldg', x: 4.4, y: 1.2, dx: 2.4, dy: 2.3, z: 0.45, dz: 1.85, c: '#FCEFD8', roof: '#C95B3C', rh: 0.72, axis: 'x', feats: [
    { t: 'door', f: 'S', x: 5.6, y: 3.5, c: '#7C4A2D' },
  ]},
  { k: 'bldg', x: 7.4, y: 1.1, dx: 2.6, dy: 2.4, z: 0.45, dz: 1.7, c: '#F8E7CA', roof: '#B45309', rh: 0.65, axis: 'y', feats: [
    { t: 'awn', f: 'S', x: 8.7, y: 3.5, z: 1.15, w: 1.9, a: '#F59E0B', altA: '#E11D48' },
  ]},
  { k: 'bldg', x: 1.1, y: 5.8, dx: 2.6, dy: 2.5, z: 0.14, dz: 1.9, c: '#FCEFD8', roof: '#C95B3C', rh: 0.75, axis: 'x', feats: [
    { t: 'win', f: 'S', x: 2.4, y: 8.3, z: 0.85, shutter: '#0F766E', flower: true, flowerOnly: 'orig', flowerCol: '#F43F5E' },
    { t: 'win', f: 'E', x: 3.7, y: 7.05, z: 0.85, shutter: '#0F766E' },
  ]},
  { k: 'bldg', x: 1.2, y: 9.1, dx: 2.1, dy: 1.7, z: 0.14, dz: 1.3, c: '#F5E4C8', roof: '#0F766E', rh: 0.65, axis: 'y', feats: [
    { t: 'door', f: 'S', x: 2.25, y: 10.8, c: '#7C2D12', altC: '#0F766E' },
  ]},
  { k: 'box', x: 4.7, y: 6.2, dx: 0.75, dy: 0.68, z: 0.14, dz: 0.48, c: '#A16207' },
  { k: 'cyl', x: 5.08, y: 6.54, z: 0.62, r: 0.26, h: 0.24, c: '#FACC15', top: '#FDE047', only: 'orig' },
  { k: 'box', x: 10.2, y: 3.8, dx: 0.9, dy: 0.9, z: 0.45, dz: 0.65, c: '#CBD5E1' },
  { k: 'lantern', x: 10.65, y: 4.25, z: 1.1, h: 0.7, c: '#FBBF24', altC: '#22D3EE' },
  { k: 'boat', x: 9.0, y: 9.2, z: -0.25, len: 2.0, axis: 'x', c: '#7C2D12', sail: '#FFFBEB', altSail: '#EA580C' },
  { k: 'cyl', x: 4.3, y: 10.1, z: 0.14, r: 0.26, h: 0.62, c: '#C2593F', top: '#E68A5C', only: 'orig' },
  { k: 'tree', x: 5.0, y: 4.4, z: 0.45, r: 0.68, c: '#3F8F47' },
  { k: 'umb', x: 8.6, y: 4.9, z: 0.45, r: 0.8, a: '#0284C7', altA: '#EA580C' },
    ],
    buildDiffs: (P) => [
  diffAnchor(P, 2.4, 2.4, 3.25, 29, 'w4-dome', 'Villa Dome', 'Color'),
  diffAnchor(P, 8.7, 3.8, 1.65, 26, 'w4-awning', 'Market Canopy', 'Color'),
  diffAnchor(P, 2.4, 8.3, 0.95, 24, 'w4-flower', 'Villa Flowerbox', 'Prop'),
  diffAnchor(P, 2.25, 10.8, 0.6, 24, 'w4-shedroof', 'Quay Shed Door', 'Color'),
  diffAnchor(P, 5.08, 6.54, 0.72, 23, 'w4-citrus', 'Citrus Basket', 'Prop'),
  diffAnchor(P, 10.65, 4.25, 1.65, 24, 'w4-beacon', 'Seawall Beacon', 'Color'),
  diffAnchor(P, 9.0, 9.2, 0.55, 27, 'w4-sail', 'Felucca Sail', 'Color'),
  diffAnchor(P, 4.3, 10.1, 0.45, 23, 'w4-amphora', 'Wine Amphora', 'Prop'),
    ],
  }),

  // 5. Sunken Courtyard Fountain (Set II · 10 diffs)
  makeWorld({
    id: 'sunken-courtyard',
    index: 5,
    title: 'Sunken Courtyard Fountain',
    set: 'SET II',
    setLabel: 'Courtyards & Squares',
    subtitle: 'Moorish limestone colonnade, mosaic basin & citrus groves',
    duration: 140,
    palette: {
  skyTop: '#7EC8E3',
  skyMid: '#CBEBF7',
  skyBot: '#FBF0D9',
  swatch: 'linear-gradient(90deg, #F59E0B, #06B6D4, #FDE68A)',
    },
    plinth: { top: '#EFE2C8', earth1: '#D2BC95', earth2: '#8B7355' },
    waters: [{ x: 4.1, y: 4.1, w: 3.8, d: 3.8, depth: 0.54, shallow: '#22D3EE', deep: '#0891B2', rim: '#E5D5B5' }],
    pads: [
  { x: 0.4, y: 0.4, w: 11.2, d: 3.5, c: '#E7D8BA', tex: 'tile' },
  { x: 0.4, y: 8.1, w: 11.2, d: 3.5, c: '#E7D8BA', tex: 'tile' },
    ],
    items: [
  { k: 'bldg', x: 0.8, y: 0.8, dx: 6.8, dy: 1.8, z: 0, dz: 2.2, c: '#F3E5CA', roof: '#C95B3C', rh: 0.72, axis: 'x', feats: [
    { t: 'door', f: 'S', x: 2.0, y: 2.6, h: 1.5, c: '#5D4E42' },
    { t: 'door', f: 'S', x: 4.2, y: 2.6, h: 1.5, c: '#5D4E42' },
    { t: 'door', f: 'S', x: 6.4, y: 2.6, h: 1.5, c: '#5D4E42' },
  ]},
  { k: 'box', x: 4.05, y: 2.58, dx: 0.32, dy: 0.1, z: 1.65, dz: 0.28, c: '#D97706', altC: '#1D4ED8' },
  { k: 'bldg', x: 8.2, y: 0.8, dx: 2.8, dy: 2.6, z: 0, dz: 3.3, c: '#EAD9B9', roof: '#B45309', rType: 'pyr', rh: 1.0, finial: '#FDE047', feats: [
    { t: 'win', f: 'S', x: 9.6, y: 3.4, z: 2.0, shutter: '#0F766E', altShutter: '#7C3AED' },
  ]},
  { k: 'bldg', x: 0.8, y: 4.1, dx: 2.0, dy: 4.0, z: 0, dz: 2.2, c: '#EFE0C4', roof: '#C95B3C', rh: 0.72, axis: 'y', feats: [
    { t: 'door', f: 'E', x: 2.8, y: 6.1, h: 1.45, c: '#1D4ED8', altC: '#059669' },
  ]},
  { k: 'bldg', x: 8.9, y: 4.5, dx: 2.2, dy: 3.2, z: 0, dz: 2.0, c: '#F5E7CE', rType: 'flat', feats: [
    { t: 'win', f: 'S', x: 10.0, y: 7.7, z: 0.85, shutter: '#C95B3C' },
  ]},
  { k: 'dome', x: 10.0, y: 6.1, z: 2.0, r: 0.95, h: 1.0, c: '#0891B2', altC: '#D97706', cap: '#FDE047' },
  { k: 'cyl', x: 6.0, y: 6.0, z: -0.2, r: 1.0, h: 0.65, c: '#E5D8BF', top: '#F8F2E4' },
  { k: 'cyl', x: 6.0, y: 6.0, z: 0.45, r: 0.56, h: 0.72, c: '#DDD0B5', top: '#EFE7D4', finial: '#F59E0B', altFinial: null },
  { k: 'box', x: 5.95, y: 5.95, dx: 0.14, dy: 0.14, z: 1.25, dz: 0.35, c: '#F59E0B', only: 'orig' },
  { k: 'box', x: 1.4, y: 9.2, dx: 0.85, dy: 0.85, z: 0, dz: 0.5, c: '#C2593F' },
  { k: 'tree', x: 1.82, y: 9.62, z: 0.5, r: 0.55, c: '#3D8C40', blossom: '#F97316', altBlossom: null },
  { k: 'umb', x: 10.0, y: 9.4, z: 0, r: 0.9, a: '#EA580C', altA: '#0D9488' },
  { k: 'cyl', x: 8.2, y: 10.4, z: 0, r: 0.28, h: 0.68, c: '#C2623D', top: '#E68A5C', only: 'orig' },
  { k: 'lantern', x: 3.7, y: 8.6, z: 0, h: 0.95, c: '#FDE047', altC: '#34D399' },
  { k: 'flag', x: 9.6, y: 2.1, z: 4.3, h: 0.8, c: '#10B981', only: 'orig' },
    ],
    buildDiffs: (P) => [
  diffAnchor(P, 4.21, 2.63, 1.79, 22, 'w5-keystone', 'Arch Keystone', 'Color'),
  diffAnchor(P, 9.6, 3.4, 2.3, 24, 'w5-turret', 'Turret Shutters', 'Color'),
  diffAnchor(P, 9.6, 2.1, 4.7, 22, 'w5-flag', 'Turret Pennant', 'Prop'),
  diffAnchor(P, 2.8, 6.1, 0.75, 24, 'w5-door', 'Pavilion Door', 'Color'),
  diffAnchor(P, 10.0, 6.1, 2.6, 26, 'w5-dome', 'Bathhouse Dome', 'Color'),
  diffAnchor(P, 6.0, 6.0, 1.38, 23, 'w5-spout', 'Fountain Spout', 'Prop'),
  diffAnchor(P, 1.82, 9.62, 1.15, 24, 'w5-citrus', 'Citrus Fruits', 'Prop'),
  diffAnchor(P, 3.7, 8.6, 0.85, 22, 'w5-lantern', 'Courtyard Lamp', 'Color'),
  diffAnchor(P, 8.2, 10.4, 0.35, 23, 'w5-amphora', 'Terrace Amphora', 'Prop'),
  diffAnchor(P, 10.0, 9.4, 0.9, 26, 'w5-parasol', 'Sun Parasol', 'Color'),
    ],
  }),

  // 6. Rooftop Glass Conservatory (Set II · 10 diffs)
  makeWorld({
    id: 'glass-conservatory',
    index: 6,
    title: 'Rooftop Glass Conservatory',
    set: 'SET II',
    setLabel: 'Courtyards & Squares',
    subtitle: 'Victorian glass dome, brick caretakers shed & koi trough',
    duration: 140,
    palette: {
  skyTop: '#95CBEB',
  skyMid: '#D8EEFA',
  skyBot: '#F7ECD8',
  swatch: 'linear-gradient(90deg, #34D399, #38BDF8, #B45309)',
    },
    plinth: { top: '#D8C7B2', earth1: '#A8644B', earth2: '#6B3F31' },
    waters: [{ x: 7.4, y: 7.2, w: 3.4, d: 3.2, depth: 0.35, shallow: '#34D399', deep: '#0F766E', rim: '#CBD5E1' }],
    pads: [{ x: 0.5, y: 0.5, w: 11.0, d: 11.0, c: '#E5D8C5', tex: 'tile' }],
    items: [
  { k: 'bldg', x: 1.5, y: 3.0, dx: 6.4, dy: 3.4, z: 0.12, dz: 1.55, c: '#ECE4D4', rType: 'flat', feats: [
    { t: 'win', f: 'S', x: 2.55, y: 6.4, z: 0.35, w: 1.0, h: 0.9, glass: '#A5F3FC', altGlass: '#FDE68A' },
    { t: 'door', f: 'S', x: 4.7, y: 6.4, w: 1.0, h: 1.25, c: '#0F766E' },
    { t: 'win', f: 'S', x: 6.85, y: 6.4, z: 0.35, w: 1.0, h: 0.9, glass: '#A5F3FC', flower: true, flowerOnly: 'orig', flowerCol: '#EC4899' },
  ]},
  { k: 'dome', x: 4.7, y: 4.6, z: 1.67, r: 1.7, h: 2.0, c: '#7DD3FC', cap: '#F59E0B', altCap: null },
  { k: 'bldg', x: 8.4, y: 1.2, dx: 2.4, dy: 2.5, z: 0.12, dz: 1.75, c: '#B45D44', roof: '#475569', rh: 0.78, axis: 'x', feats: [
    { t: 'win', f: 'S', x: 9.6, y: 3.7, z: 0.65, shutter: '#0F766E', altShutter: '#D97706' },
  ]},
  { k: 'custom', x: 9.6, y: 2.45, z: 2.65, h: 0.9, draw: (ctx, P, rx, ry, rz, twin) => {
    const b = P.p(rx, ry, rz);
    const t = P.p(rx, ry, rz + 0.8);
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(t.x, t.y);
    ctx.stroke();
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(t.x - 10, twin ? t.y + 4 : t.y);
    ctx.lineTo(t.x + 10, twin ? t.y - 4 : t.y);
    ctx.stroke();
  }},
  { k: 'bldg', x: 5.5, y: 0.8, dx: 2.4, dy: 1.5, z: 0.12, dz: 1.15, c: '#F3E7D2', roof: '#B45309', rh: 0.55, axis: 'x', feats: [
    { t: 'door', f: 'S', x: 6.7, y: 2.3, c: '#7C2D12', altC: '#047857' },
  ]},
  { k: 'tree', x: 1.2, y: 6.2, z: 0.12, r: 0.68, c: '#22C55E' },
  { k: 'tree', x: 10.2, y: 5.5, z: 0.12, r: 0.66, c: '#16A34A', blossom: '#F472B6', altBlossom: null },
  { k: 'box', x: 1.2, y: 9.1, dx: 1.6, dy: 0.65, z: 0.12, dz: 0.38, c: '#78350F' },
  { k: 'cyl', x: 2.0, y: 9.1, z: 0.5, r: 0.18, h: 0.32, c: '#D97706', top: '#FDE047', only: 'orig' },
  { k: 'custom', x: 9.1, y: 8.8, z: -0.05, h: 0.2, only: 'orig', draw: (ctx, P, rx, ry, rz) => {
    const lp = P.p(rx, ry, rz);
    ctx.fillStyle = '#16A34A';
    ctx.beginPath();
    ctx.ellipse(lp.x, lp.y, 8, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#F472B6';
    ctx.beginPath();
    ctx.arc(lp.x, lp.y - 2, 3.8, 0, Math.PI * 2);
    ctx.fill();
  }},
  { k: 'lantern', x: 6.4, y: 10.6, z: 0.12, h: 0.9, c: '#FDE047', altC: '#FB7185' },
  { k: 'umb', x: 4.1, y: 9.6, z: 0.12, r: 0.8, a: '#0F766E', altA: '#DC2626' },
  { k: 'box', x: 4.5, y: 7.4, dx: 0.7, dy: 0.6, z: 0.12, dz: 0.42, c: '#9A3412' },
    ],
    buildDiffs: (P) => [
  diffAnchor(P, 4.7, 4.6, 3.65, 24, 'w6-cupola', 'Dome Finial', 'Prop'),
  diffAnchor(P, 2.55, 6.4, 0.85, 25, 'w6-pane', 'West Glass Pane', 'Color'),
  diffAnchor(P, 6.85, 6.4, 0.75, 24, 'w6-orchids', 'Orchid Planter', 'Prop'),
  diffAnchor(P, 9.6, 2.45, 3.25, 22, 'w6-vane', 'Weathervane', 'Geometry'),
  diffAnchor(P, 9.6, 3.7, 0.95, 23, 'w6-shedwin', 'Shed Shutters', 'Color'),
  diffAnchor(P, 6.7, 2.3, 0.7, 24, 'w6-potting', 'Potting Door', 'Color'),
  diffAnchor(P, 2.0, 9.1, 0.65, 22, 'w6-can', 'Watering Can', 'Prop'),
  diffAnchor(P, 4.1, 9.6, 0.9, 24, 'w6-umb', 'Terrace Parasol', 'Color'),
  diffAnchor(P, 6.4, 10.6, 0.95, 22, 'w6-lamp', 'Balustrade Lamp', 'Color'),
  diffAnchor(P, 9.1, 8.8, -0.05, 24, 'w6-lotus', 'Koi Pond Lotus', 'Prop'),
    ],
  }),

  // 7. Clockwork Belltower Plaza (Set II · 10 diffs)
  makeWorld({
    id: 'clockwork-plaza',
    index: 7,
    title: 'Clockwork Belltower Plaza',
    set: 'SET II',
    setLabel: 'Courtyards & Squares',
    subtitle: 'Grand cobblestone square, brass clocktower & café awnings',
    duration: 140,
    palette: {
  skyTop: '#8FBCE0',
  skyMid: '#DCEAF7',
  skyBot: '#F7E7CE',
  swatch: 'linear-gradient(90deg, #D97706, #1E3A8A, #E11D48)',
    },
    plinth: { top: '#CFC7B8', earth1: '#9E9382', earth2: '#635B50' },
    pads: [
  { x: 0.4, y: 0.4, w: 11.2, d: 11.2, c: '#D6CEBF', tex: 'cobble' },
  { x: 3.8, y: 5.0, w: 4.4, d: 5.0, z: 0.04, h: 0.06, c: '#E4DCCB', tex: 'tile' },
    ],
    items: [
  { k: 'bldg', x: 4.5, y: 1.5, dx: 2.8, dy: 2.5, z: 0.1, dz: 4.1, c: '#EBD8B7', rType: 'flat', courses: 6, feats: [
    { t: 'clock', f: 'S', x: 5.9, y: 4.02, z: 2.55, r: 0.54, hDeg: 300, altH: 65, mDeg: 60, altM: 210 },
    { t: 'door', f: 'S', x: 5.9, y: 4.0, h: 1.2, c: '#7C2D12' },
  ]},
  { k: 'box', x: 4.6, y: 1.6, dx: 0.3, dy: 0.3, z: 4.2, dz: 1.0, c: '#D8C29D' },
  { k: 'box', x: 6.9, y: 1.6, dx: 0.3, dy: 0.3, z: 4.2, dz: 1.0, c: '#D8C29D' },
  { k: 'box', x: 4.6, y: 3.6, dx: 0.3, dy: 0.3, z: 4.2, dz: 1.0, c: '#D8C29D' },
  { k: 'box', x: 6.9, y: 3.6, dx: 0.3, dy: 0.3, z: 4.2, dz: 1.0, c: '#D8C29D' },
  { k: 'cyl', x: 5.9, y: 3.2, z: 4.35, r: 0.34, h: 0.56, c: '#B45309', top: '#F59E0B', only: 'orig' },
  { k: 'bldg', x: 4.45, y: 1.45, dx: 2.9, dy: 2.6, z: 5.2, dz: 0.08, c: '#0F766E', roof: '#0F766E', rType: 'pyr', rh: 1.25, finial: '#FDE047', altFinial: null },
  { k: 'bldg', x: 0.9, y: 4.8, dx: 2.5, dy: 3.2, z: 0.1, dz: 2.2, c: '#F5E7CE', roof: '#B45309', rh: 0.85, axis: 'y', feats: [
    { t: 'awn', f: 'S', x: 2.15, y: 8.0, z: 1.1, w: 1.9, a: '#DC2626', altA: '#059669' },
    { t: 'win', f: 'E', x: 3.4, y: 6.4, z: 1.1, shutter: '#047857' },
  ]},
  { k: 'bldg', x: 8.4, y: 4.4, dx: 2.5, dy: 3.2, z: 0.1, dz: 2.4, c: '#EFE2C9', roof: '#334155', rh: 0.9, axis: 'x', feats: [
    { t: 'win', f: 'S', x: 9.65, y: 7.6, z: 1.25, shutter: '#047857', altShutter: '#C2410C' },
    { t: 'win', f: 'E', x: 10.9, y: 6.0, z: 1.2, shutter: '#047857', flower: true, flowerOnly: 'orig', flowerCol: '#F43F5E' },
  ]},
  { k: 'bldg', x: 1.0, y: 1.2, dx: 2.4, dy: 2.2, z: 0.1, dz: 1.85, c: '#F1E2C5', roof: '#C85A3F', rh: 0.75, axis: 'x', feats: [
    { t: 'awn', f: 'S', x: 2.2, y: 3.4, z: 1.05, w: 1.5, a: '#1D4ED8', altA: '#F59E0B' },
  ]},
  { k: 'umb', x: 3.9, y: 9.8, z: 0.1, r: 0.78, a: '#E11D48', altA: '#1D4ED8' },
  { k: 'lantern', x: 5.5, y: 7.4, z: 0.1, h: 1.1, c: '#FDE047', altC: '#34D399' },
  { k: 'bldg', x: 8.9, y: 9.0, dx: 1.2, dy: 1.1, z: 0.1, dz: 1.0, c: '#0F766E', roof: '#F59E0B', rType: 'pyr', rh: 0.45 },
  { k: 'flag', x: 9.5, y: 9.55, z: 1.55, h: 0.6, c: '#EF4444', only: 'orig' },
  { k: 'tree', x: 9.2, y: 1.9, z: 0.1, r: 0.74, c: '#4D8B55' },
    ],
    buildDiffs: (P) => [
  diffAnchor(P, 5.9, 4.02, 2.55, 24, 'w7-clock', 'Clock Hands', 'Geometry'),
  diffAnchor(P, 5.9, 3.2, 4.65, 23, 'w7-bell', 'Belfry Bell', 'Prop'),
  diffAnchor(P, 5.9, 2.75, 6.55, 22, 'w7-spire', 'Spire Finial', 'Prop'),
  diffAnchor(P, 2.15, 8.2, 1.15, 25, 'w7-awning', 'Bakery Awning', 'Color'),
  diffAnchor(P, 2.2, 3.6, 1.15, 25, 'w7-westroof', 'Apothecary Awning', 'Color'),
  diffAnchor(P, 9.65, 7.6, 1.5, 23, 'w7-shutter', 'Guild Shutters', 'Color'),
  diffAnchor(P, 10.9, 6.0, 1.2, 23, 'w7-flower', 'Guild Flowerbox', 'Prop'),
  diffAnchor(P, 3.9, 9.8, 0.9, 24, 'w7-parasol', 'Café Parasol', 'Color'),
  diffAnchor(P, 5.5, 7.4, 1.05, 22, 'w7-lamp', 'Plaza Lamp', 'Color'),
  diffAnchor(P, 9.5, 9.55, 1.9, 22, 'w7-kiosk', 'Kiosk Flag', 'Prop'),
    ],
  }),

  // 8. Venetian Book Quay (Set II · 10 diffs)
  makeWorld({
    id: 'venetian-quay',
    index: 8,
    title: 'Venetian Book Quay',
    set: 'SET II',
    setLabel: 'Courtyards & Squares',
    subtitle: 'Canal palazzi, striped palina poles, gondola & folio bookshop',
    duration: 140,
    palette: {
  skyTop: '#7EC4E8',
  skyMid: '#D4EEFB',
  skyBot: '#F7E7CE',
  swatch: 'linear-gradient(90deg, #0EA5E9, #E11D48, #F59E0B)',
    },
    plinth: { top: '#E6DBC5', earth1: '#B89D7D', earth2: '#755F4A' },
    waters: [{ x: 4.5, y: 0.4, w: 2.9, d: 11.2, depth: 0.62, shallow: '#38BDF8', deep: '#0369A1', rim: '#D6CCBA' }],
    pads: [
  { x: 0.4, y: 0.4, w: 4.0, d: 11.2, c: '#E6DBC4', tex: 'cobble' },
  { x: 7.5, y: 0.4, w: 4.1, d: 11.2, c: '#E6DBC4', tex: 'cobble' },
    ],
    items: [
  { k: 'bldg', x: 1.0, y: 1.0, dx: 2.1, dy: 2.1, z: 0.1, dz: 3.5, c: '#C86D51', roof: '#E2E8F0', rType: 'pyr', rh: 1.2, finial: '#F59E0B', altFinial: null, courses: 6 },
  { k: 'bldg', x: 0.8, y: 3.8, dx: 2.9, dy: 2.5, z: 0.1, dz: 2.2, c: '#F7E7C6', roof: '#B45309', rh: 0.8, axis: 'x', feats: [
    { t: 'awn', f: 'S', x: 2.25, y: 6.3, z: 1.05, w: 2.1, a: '#047857', altA: '#9F1239' },
    { t: 'win', f: 'E', x: 3.7, y: 5.05, z: 1.05, shutter: '#0284C7' },
  ]},
  { k: 'box', x: 2.1, y: 8.6, dx: 1.15, dy: 0.82, z: 0.1, dz: 0.45, c: '#78350F' },
  { k: 'box', x: 2.35, y: 8.75, dx: 0.55, dy: 0.48, z: 0.55, dz: 0.35, c: '#DC2626', only: 'orig' },
  { k: 'bldg', x: 7.9, y: 1.1, dx: 2.8, dy: 2.8, z: 0.1, dz: 2.75, c: '#F5D0A9', roof: '#C2593F', rh: 0.82, axis: 'y', feats: [
    { t: 'win', f: 'S', x: 9.3, y: 3.9, z: 1.45, shutter: '#0284C7', altShutter: '#D97706' },
    { t: 'door', f: 'W', x: 7.9, y: 2.5, c: '#7C2D12' },
  ]},
  { k: 'bldg', x: 8.0, y: 5.0, dx: 2.6, dy: 2.4, z: 0.1, dz: 2.0, c: '#FCEFD8', roof: '#0F766E', rh: 0.75, axis: 'x', feats: [
    { t: 'win', f: 'S', x: 9.3, y: 7.4, z: 0.85, flower: true, flowerOnly: 'orig', flowerCol: '#F43F5E' },
    { t: 'door', f: 'E', x: 10.6, y: 6.2, c: '#7C2D12', altC: '#0F766E' },
  ]},
  { k: 'box', x: 4.1, y: 4.5, dx: 3.7, dy: 1.35, z: 0.34, dz: 0.32, c: '#E2E8F0' },
  { k: 'lantern', x: 5.95, y: 4.65, z: 0.66, h: 0.72, c: '#FDE047', altC: '#22D3EE' },
  { k: 'cyl', x: 7.75, y: 4.0, z: 0.1, r: 0.17, h: 0.45, c: '#DC2626', altC: '#1D4ED8', top: '#FFFBEB' },
  { k: 'boat', x: 6.0, y: 8.8, z: -0.22, len: 2.0, axis: 'y', c: '#1E293B', cabin: '#991B1B', altCabin: null },
  { k: 'umb', x: 9.6, y: 9.4, z: 0.1, r: 0.86, a: '#0F766E', altA: '#E11D48' },
  { k: 'tree', x: 1.4, y: 10.2, z: 0.1, r: 0.7, c: '#3F8F47', blossom: '#F43F5E' },
    ],
    buildDiffs: (P) => [
  diffAnchor(P, 2.05, 2.05, 4.85, 22, 'w8-finial', 'Campanile Cross', 'Prop'),
  diffAnchor(P, 2.25, 6.5, 1.15, 30, 'w8-awning', 'Bookshop Awning', 'Color'),
  diffAnchor(P, 2.62, 8.99, 0.72, 22, 'w8-tomes', 'Folio Stack', 'Prop'),
  diffAnchor(P, 9.3, 3.9, 1.75, 23, 'w8-shutter', 'Palazzo Shutters', 'Color'),
  diffAnchor(P, 10.6, 6.2, 0.5, 24, 'w8-roof', 'Customs Door', 'Color'),
  diffAnchor(P, 9.3, 7.4, 0.95, 22, 'w8-flower', 'Customs Flowerbox', 'Prop'),
  diffAnchor(P, 5.95, 4.65, 1.35, 22, 'w8-lamp', 'Bridge Lantern', 'Color'),
  diffAnchor(P, 7.75, 4.0, 0.35, 22, 'w8-pole', 'Palina Pole', 'Color'),
  diffAnchor(P, 6.0, 8.8, 0.15, 32, 'w8-gondola', 'Gondola Canopy', 'Prop'),
  diffAnchor(P, 9.6, 9.4, 0.95, 28, 'w8-parasol', 'Quay Parasol', 'Color'),
    ],
  }),
];
