import { makeWorld, da, wt, pd, B, C, Dm, T, Pn, Pl, Bt, Lt, U, Fg, Bx, Vn, Aw, Wn, Dr, Ck } from './iso-engine.js';

export const EARLY_WORLDS = [
  makeWorld({
    id: 'coastal-windmill', index: 1, s: 0, title: 'Coastal Windmill Pier', gulls: true,
    subtitle: 'Windmill sails, harbor cottages, timber pier & fishing boats',
    sky: ['#8FCBF0', '#D8EEF8', '#F7EBD5', '#38BDF8', '#E07A5F', '#F4C95D'],
    pl: ['#E8DEC6', '#C5B08B', '#8B7355'],
    waters: [wt(5.8, 5.0, 5.8, 6.6, 0.65, '#38BDF8', '#0E7490', '#D6CBB3')],
    pads: [pd(0.4, 0.4, 5.2, 5.2, '#86B373', ''), pd(5.8, 0.4, 5.8, 4.4, '#DCD1BA'), pd(0.4, 5.8, 5.2, 5.8, '#DFD5BE'), pd(5.6, 6.0, 5.0, 1.5, '#A67249', 'plank', { z: 0.05, h: 0.2 })],
    items: [
      C(2.6, 2.5, 1.15, 3.1, '#F5EFE2', { z: 0.12, top: '#DFD3BE', roof: '#C85A3F', rh: 1.35, finial: '#F59E0B' }),
      Vn(2.6, 3.68, 2.65, 1.25, '#FFF8E7', { altC: '#F59E0B' }),
      B(0.8, 6.2, 3.0, 2.5, 1.9, '#F4EAD5', '#D46244', { z: 0.12, rh: 1.0, ax: 'x', f: [
        Aw('S', 1.85, 8.7, 1.05, 1.6, '#E07A5F', { altA: '#0D9488' }),
        Wn('E', 3.8, 7.4, 0.85, { shutter: '#2A6F7D', flower: true, flowerOnly: 'orig', flowerCol: '#F43F5E' }),
        Dr('N', 2.3, 6.2, '#7C4A2D'), Wn('W', 0.8, 7.4, 0.85, { shutter: '#2A6F7D' }),
      ]}),
      Bx(1.6, 6.6, 0.48, 0.48, 2.8, 0.8, '#B85D43'), Bx(1.52, 6.52, 0.64, 0.64, 3.6, 0.18, '#F59E0B', { o: 1 }),
      B(6.2, 0.9, 2.8, 2.4, 2.0, '#EFE3CA', '#2A6F7D', { z: 0.12, rh: 0.95, ax: 'y', f: [Dr('S', 7.6, 3.3, '#78350F', { altC: '#0D9488' }), Wn('E', 9.0, 2.1, 0.9, { shutter: '#C85A3F' }), Wn('N', 7.6, 0.9, 0.9)] }),
      B(9.4, 1.2, 1.8, 2.0, 1.5, '#F5E7CE', '#C85A3F', { z: 0.12, rh: 0.65, ax: 'x', f: [Aw('S', 10.3, 3.2, 0.9, 1.4, '#F59E0B')] }),
      B(0.8, 9.2, 2.2, 1.8, 1.4, '#E9DCC3', '#475569', { z: 0.12, rh: 0.7, ax: 'x', f: [Wn('S', 1.9, 11.0, 0.55, { shutter: '#0F766E' })] }),
      T(4.5, 1.4, 0.76, '#4D8B55', { z: 0.12 }), T(4.4, 9.8, 0.72, '#5B9A58', { z: 0.12 }),
      Bx(4.8, 4.2, 0.62, 0.62, 0.12, 0.55, '#C08552'), Bx(5.0, 4.4, 0.52, 0.52, 0.67, 0.42, '#A96D3E', { o: 1 }),
      C(7.0, 6.25, 0.15, 0.4, '#475569', { z: 0.25, top: '#FBBF24' }), C(10.0, 6.25, 0.16, 0.44, '#475569', { z: 0.25, top: '#FBBF24', o: 1 }),
      Bt(8.6, 9.4, -0.25, 1.85, 'x', '#C2410C', { sail: '#FFFBEB', cabin: '#F8FAFC', altCabin: null }),
      Bt(10.3, 7.8, -0.25, 1.35, 'y', '#0F766E', { sail: '#FEF3C7' }),
    ],
    diffs: [
      da(2.6, 3.68, 2.65, 36, 'w1-vane', 'Windmill Sails'), da(1.85, 8.9, 1.15, 25, 'w1-awning', 'Cottage Awning'),
      da(3.9, 7.4, 0.95, 24, 'w1-flower', 'Window Flowerbox'), da(1.84, 6.84, 3.68, 22, 'w1-chimney', 'Chimney Cap'),
      da(7.6, 3.3, 0.6, 25, 'w1-boathouse', 'Boathouse Door'), da(5.26, 4.66, 0.85, 22, 'w1-crate', 'Harbor Crate'),
      da(10.0, 6.25, 0.48, 22, 'w1-bollard', 'Pier Bollard'), da(8.6, 9.4, 0.15, 27, 'w1-boat', 'Boat Cabin'),
    ],
  }),

  makeWorld({
    id: 'kyoto-canal', index: 2, s: 0, title: 'Kyoto Canal Bridge',
    subtitle: 'Vermilion canal bridge, machiya teahouses & sakura trees',
    sky: ['#B2D8EE', '#E6ECF5', '#FCE5DC', '#F472B6', '#DC2626', '#14B8A6', 'rgba(255,220,235,0.65)'],
    pl: ['#8AB178', '#9C8B74', '#635647'],
    waters: [wt(4.5, 0.4, 3.0, 11.2, 0.62, '#2DD4BF', '#0F766E', '#CBD5E1')],
    pads: [pd(0.4, 0.4, 4.0, 11.2, '#DCD8CD'), pd(7.6, 0.4, 4.0, 11.2, '#DCD8CD')],
    items: [
      B(0.9, 1.1, 2.9, 2.8, 1.45, '#F3E8D2', '#334155', { z: 0.12, rh: 0.65, ax: 'y', f: [Dr('S', 2.35, 3.9, '#8B4513'), Wn('E', 3.8, 2.5, 0.45, { glass: '#FEF3C7' }), Wn('W', 0.9, 2.5, 0.45, { glass: '#FEF3C7' })] }),
      B(1.3, 1.5, 2.1, 2.0, 1.0, '#EFE2C8', '#1E293B', { z: 1.57, rType: 'pyr', rh: 0.85, finial: '#FBBF24', altFinial: null }),
      B(8.1, 1.2, 2.7, 2.5, 1.6, '#F4EAD6', '#475569', { z: 0.12, rType: 'pyr', rh: 0.9, f: [Wn('S', 9.45, 3.7, 0.55, { glass: '#FEF9C3', shutter: '#B91C1C', altShutter: '#0D9488' }), Dr('N', 9.45, 1.2, '#78350F')] }),
      B(8.2, 4.4, 2.6, 2.2, 1.4, '#EFE0C4', '#334155', { z: 0.12, rh: 0.72, ax: 'x', f: [Aw('S', 9.5, 6.6, 0.88, 1.6, '#B91C1C', { altA: '#0284C7' })] }),
      B(0.9, 7.4, 2.5, 2.3, 1.4, '#F2E5CD', '#475569', { z: 0.12, rh: 0.72, ax: 'y', f: [Wn('S', 2.15, 9.7, 0.5, { glass: '#FEF3C7', flower: true, flowerCol: '#F472B6' })] }),
      Bx(3.9, 4.8, 1.3, 1.7, 0.2, 0.34, '#DC2626'), Bx(5.05, 4.8, 1.9, 1.7, 0.45, 0.38, '#EF4444'), Bx(6.8, 4.8, 1.3, 1.7, 0.2, 0.34, '#DC2626'),
      Lt(5.9, 4.85, 0.83, 0.7, '#FBBF24', { altC: '#34D399' }), Lt(5.9, 6.45, 0.83, 0.7, '#FBBF24'),
      T(2.1, 5.3, 0.86, '#F472B6', { z: 0.12, blossom: '#FFF1F2' }), T(10.2, 8.0, 0.78, '#65A30D', { z: 0.12 }),
      Bx(1.5, 10.3, 0.42, 0.42, 0.12, 0.58, '#CBD5E1', { o: 1 }), Bx(1.44, 10.24, 0.54, 0.54, 0.7, 0.28, '#FDE047', { o: 1 }),
      Bt(6.0, 9.2, -0.24, 1.8, 'y', '#854D0E', { cabin: '#FDE68A', altCabin: null }),
      U(9.1, 9.6, 0.12, 0.86, '#DC2626', { altA: '#2563EB' }), Fg(3.4, 4.4, 0.12, 1.15, '#DC2626', { o: 1 }),
    ],
    diffs: [
      da(2.35, 2.5, 3.65, 24, 'w2-finial', 'Pagoda Finial'), da(5.9, 4.85, 1.5, 23, 'w2-lantern', 'Bridge Lantern'),
      da(9.45, 3.7, 0.9, 24, 'w2-shutter', 'Pavilion Shutters'), da(9.5, 6.85, 1.0, 24, 'w2-awning', 'Teahouse Awning'),
      da(1.7, 10.5, 0.75, 22, 'w2-stonelamp', 'Stone Lantern'), da(6.0, 9.2, 0.05, 25, 'w2-skiff', 'Skiff Cargo'),
      da(9.1, 9.6, 0.95, 26, 'w2-parasol', 'Garden Parasol'), da(3.4, 4.4, 1.15, 22, 'w2-banner', 'Canal Banner'),
    ],
  }),

  makeWorld({
    id: 'alpine-viaduct', index: 3, s: 0, title: 'Alpine Viaduct Station',
    subtitle: 'Stone viaduct railway, tramcar, pine forest & chalet station',
    sky: ['#85BCE4', '#D4EBF9', '#F2EFE6', '#475569', '#10B981', '#F1F5F9'],
    pl: ['#78A769', '#94A3B8', '#475569'],
    waters: [wt(7.8, 4.8, 3.8, 6.8, 0.56, '#67E8F9', '#0284C7', '#94A3B8')],
    pads: [pd(1.4, 5.0, 5.6, 5.4, '#CBD5E1'), pd(7.4, 6.8, 4.2, 1.5, '#85583A', 'plank', { z: 0.08, h: 0.24 })],
    items: [
      Bx(0.7, 1.3, 0.85, 1.5, 0, 1.85, '#CBD5E1', { courses: 3 }), Bx(3.3, 1.3, 0.85, 1.5, 0, 1.85, '#CBD5E1', { courses: 3 }),
      Bx(5.9, 1.3, 0.85, 1.5, 0, 1.85, '#CBD5E1', { courses: 3 }), Bx(8.5, 1.3, 0.85, 1.5, 0, 1.85, '#CBD5E1', { courses: 3 }),
      Bx(10.6, 1.3, 0.85, 1.5, 0, 1.85, '#CBD5E1', { courses: 3 }), Bx(0.5, 1.25, 11.1, 1.6, 1.82, 0.45, '#E2E8F0'),
      B(4.2, 1.5, 3.0, 1.1, 0.95, '#FFFBEB', '#334155', { z: 2.27, rh: 0.3, ax: 'x' }),
      Bx(4.2, 1.48, 3.0, 1.14, 2.5, 0.28, '#DC2626', { altC: '#2563EB' }),
      B(2.3, 5.3, 3.3, 2.9, 1.75, '#F5E6CA', '#475569', { z: 0.12, rh: 1.2, ax: 'y', f: [Ck('S', 4.2, 8.22, 1.45, 0.36, 300, 130, 60, 120), Dr('S', 3.0, 8.2, '#7C2D12'), Wn('E', 5.6, 6.7, 0.75, { shutter: '#2D6A4F', altShutter: '#B91C1C' })] }),
      Fg(3.95, 6.75, 3.0, 0.75, '#FBBF24', { altC: '#EF4444' }),
      B(0.9, 3.3, 2.0, 1.7, 1.3, '#E2D4BA', '#78350F', { z: 0.12, rh: 0.65, ax: 'x' }),
      B(1.2, 8.8, 2.1, 1.8, 1.35, '#F3E5CA', '#334155', { z: 0.12, rh: 0.7, ax: 'x', f: [Aw('S', 2.25, 10.6, 0.85, 1.4, '#0F766E', { altA: '#EA580C' })] }),
      Pn(1.3, 5.8, 2.35, 0.68, '#2D6A4F', { z: 0.12, snow: true }), Pn(10.4, 4.0, 2.25, 0.65, '#2D6A4F', { z: 0.12, snow: true }),
      Pn(9.8, 10.2, 1.55, 0.52, '#1E6B52', { z: 0.12, snow: true, o: 1 }),
      Bx(6.2, 9.2, 0.68, 0.58, 0.12, 0.44, '#9A3412'), Bx(6.28, 9.28, 0.52, 0.42, 0.56, 0.34, '#EAB308', { o: 1 }),
      { k: 'custom', x: 8.7, y: 3.6, z: 0.12, h: 2.4, draw: (ctx, P, rx, ry, rz, twin) => {
        const b = P.p(rx, ry, rz), t = P.p(rx, ry, rz + 2.35);
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(t.x, t.y); ctx.stroke();
        ctx.strokeStyle = twin ? '#10B981' : '#EF4444'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(t.x, t.y); ctx.lineTo(t.x + 15, twin ? t.y - 9 : t.y + 4); ctx.stroke();
      }},
    ],
    diffs: [
      da(5.7, 2.05, 2.75, 28, 'w3-tram', 'Tramcar Livery'), da(4.2, 8.22, 1.55, 23, 'w3-clock', 'Station Clock'),
      da(5.65, 6.7, 0.9, 23, 'w3-shutter', 'Chalet Shutters'), da(3.95, 6.75, 3.45, 23, 'w3-flag', 'Chalet Pennant'),
      da(8.8, 3.6, 2.35, 24, 'w3-signal', 'Signal Semaphore'), da(6.54, 9.57, 0.72, 23, 'w3-luggage', 'Luggage Trunk'),
      da(2.25, 10.8, 0.95, 24, 'w3-awning', 'Tavern Awning'), da(9.8, 10.2, 0.85, 25, 'w3-pine', 'Creek Sapling'),
    ],
  }),

  makeWorld({
    id: 'med-harbor', index: 4, s: 0, title: 'Mediterranean Harbor Market', gulls: true,
    subtitle: 'Stucco cliffside villas, market stalls & harbor felucca',
    sky: ['#6EC1E4', '#C7EAFA', '#FAECD4', '#0284C7', '#F59E0B', '#E11D48'],
    pl: ['#EFE4CE', '#D0B48A', '#8C6E4E'],
    waters: [wt(6.4, 6.0, 5.2, 5.6, 0.65, '#22D3EE', '#0369A1', '#DFD2B9')],
    pads: [pd(0.4, 0.4, 11.2, 4.8, '#E7DAC0', 'cobble', { h: 0.45 }), pd(0.4, 5.4, 5.6, 6.2, '#E9DDC4', 'tile', { h: 0.14 })],
    items: [
      B(1.0, 1.0, 2.8, 2.8, 2.1, '#FFF8EB', null, { z: 0.45, rType: 'flat', f: [Wn('S', 2.4, 3.8, 1.1, { shutter: '#0284C7' }), Wn('E', 3.8, 2.4, 1.1, { shutter: '#0284C7' })] }),
      Dm(2.4, 2.4, 2.55, 1.1, 1.25, '#D95D39', { altC: '#0284C7', cap: '#FDE047' }),
      B(4.4, 1.2, 2.4, 2.3, 1.85, '#FCEFD8', '#C95B3C', { z: 0.45, rh: 0.72, ax: 'x', f: [Dr('S', 5.6, 3.5, '#7C4A2D')] }),
      B(7.4, 1.1, 2.6, 2.4, 1.7, '#F8E7CA', '#B45309', { z: 0.45, rh: 0.65, ax: 'y', f: [Aw('S', 8.7, 3.5, 1.15, 1.9, '#F59E0B', { altA: '#E11D48' })] }),
      B(1.1, 5.8, 2.6, 2.5, 1.9, '#FCEFD8', '#C95B3C', { z: 0.14, rh: 0.75, ax: 'x', f: [Wn('S', 2.4, 8.3, 0.85, { shutter: '#0F766E', flower: true, flowerOnly: 'orig', flowerCol: '#F43F5E' }), Wn('E', 3.7, 7.05, 0.85, { shutter: '#0F766E' })] }),
      B(1.2, 9.1, 2.1, 1.7, 1.3, '#F5E4C8', '#0F766E', { z: 0.14, rh: 0.65, ax: 'y', f: [Dr('S', 2.25, 10.8, '#7C2D12', { altC: '#0F766E' })] }),
      Bx(4.7, 6.2, 0.75, 0.68, 0.14, 0.48, '#A16207'), C(5.08, 6.54, 0.26, 0.24, '#FACC15', { z: 0.62, top: '#FDE047', o: 1 }),
      Bx(10.2, 3.8, 0.9, 0.9, 0.45, 0.65, '#CBD5E1'), Lt(10.65, 4.25, 1.1, 0.7, '#FBBF24', { altC: '#22D3EE' }),
      Bt(9.0, 9.2, -0.25, 2.0, 'x', '#7C2D12', { sail: '#FFFBEB', altSail: '#EA580C' }),
      C(4.3, 10.1, 0.26, 0.62, '#C2593F', { z: 0.14, top: '#E68A5C', o: 1 }),
      T(5.0, 4.4, 0.68, '#3F8F47', { z: 0.45 }), U(8.6, 4.9, 0.45, 0.8, '#0284C7'),
    ],
    diffs: [
      da(2.4, 2.4, 3.55, 38, 'w4-dome', 'Villa Dome'), da(8.7, 3.8, 1.65, 26, 'w4-awning', 'Market Canopy'),
      da(2.4, 8.3, 0.95, 24, 'w4-flower', 'Villa Flowerbox'), da(2.25, 10.8, 0.6, 24, 'w4-shedroof', 'Quay Shed Door'),
      da(5.08, 6.54, 0.72, 23, 'w4-citrus', 'Citrus Basket'), da(10.65, 4.25, 1.65, 24, 'w4-beacon', 'Seawall Beacon'),
      da(9.0, 9.2, 0.55, 28, 'w4-sail', 'Felucca Sail'), da(4.3, 10.1, 0.45, 23, 'w4-amphora', 'Wine Amphora'),
    ],
  }),

  makeWorld({
    id: 'sunken-courtyard', index: 5, s: 1, title: 'Sunken Courtyard Fountain',
    subtitle: 'Moorish limestone colonnade, mosaic basin & citrus groves',
    sky: ['#7EC8E3', '#CBEBF7', '#FBF0D9', '#F59E0B', '#06B6D4', '#FDE68A'],
    pl: ['#EFE2C8', '#D2BC95', '#8B7355'],
    waters: [wt(4.1, 4.1, 3.8, 3.8, 0.54, '#22D3EE', '#0891B2', '#E5D5B5')],
    pads: [pd(0.4, 0.4, 11.2, 3.5, '#E7D8BA', 'tile'), pd(0.4, 8.1, 11.2, 3.5, '#E7D8BA', 'tile')],
    items: [
      B(0.8, 0.8, 6.8, 1.8, 2.2, '#F3E5CA', '#C95B3C', { rh: 0.72, ax: 'x', f: [Dr('S', 2.0, 2.6, '#5D4E42', { h: 1.5 }), Dr('S', 4.2, 2.6, '#5D4E42', { h: 1.5 }), Dr('S', 6.4, 2.6, '#5D4E42', { h: 1.5 })] }),
      Bx(4.05, 2.58, 0.32, 0.1, 1.65, 0.28, '#D97706', { altC: '#1D4ED8' }),
      B(8.2, 0.8, 2.8, 2.6, 3.3, '#EAD9B9', '#B45309', { rType: 'pyr', rh: 1.0, finial: '#FDE047', f: [Wn('S', 9.6, 3.4, 2.0, { shutter: '#0F766E', altShutter: '#7C3AED' })] }),
      B(0.8, 4.1, 2.0, 4.0, 2.2, '#EFE0C4', '#C95B3C', { rh: 0.72, ax: 'y', f: [Dr('E', 2.8, 6.1, '#1D4ED8', { h: 1.45, altC: '#059669' })] }),
      B(8.9, 4.5, 2.2, 3.2, 2.0, '#F5E7CE', null, { rType: 'flat', f: [Wn('S', 10.0, 7.7, 0.85, { shutter: '#C95B3C' })] }),
      Dm(10.0, 6.1, 2.0, 0.95, 1.0, '#0891B2', { altC: '#D97706', cap: '#FDE047' }),
      C(6.0, 6.0, 1.0, 0.65, '#E5D8BF', { z: -0.2, top: '#F8F2E4' }), C(6.0, 6.0, 0.56, 0.72, '#DDD0B5', { z: 0.45, top: '#EFE7D4' }),
      Bx(5.95, 5.95, 0.14, 0.14, 1.25, 0.35, '#F59E0B', { o: 1 }), Bx(1.4, 9.2, 0.85, 0.85, 0, 0.5, '#C2593F'),
      T(1.82, 9.62, 0.55, '#3D8C40', { z: 0.5, blossom: '#F97316', altBlossom: null }), U(10.0, 9.4, 0, 0.9, '#EA580C', { altA: '#0D9488' }),
      C(8.2, 10.4, 0.28, 0.68, '#C2623D', { top: '#E68A5C', o: 1 }), Lt(3.7, 8.6, 0, 0.95, '#FDE047', { altC: '#34D399' }), Fg(9.6, 2.1, 4.3, 0.8, '#10B981', { o: 1 }),
    ],
    diffs: [
      da(4.21, 2.63, 1.79, 22, 'w5-keystone', 'Arch Keystone'), da(9.6, 3.4, 2.3, 24, 'w5-turret', 'Turret Shutters'),
      da(9.6, 2.1, 4.7, 22, 'w5-flag', 'Turret Pennant'), da(2.8, 6.1, 0.75, 24, 'w5-door', 'Pavilion Door'),
      da(10.0, 6.1, 2.6, 26, 'w5-dome', 'Bathhouse Dome'), da(6.0, 6.0, 1.38, 23, 'w5-spout', 'Fountain Spout'),
      da(1.82, 9.62, 1.15, 24, 'w5-citrus', 'Citrus Fruits'), da(3.7, 8.6, 0.85, 22, 'w5-lantern', 'Courtyard Lamp'),
      da(8.2, 10.4, 0.35, 23, 'w5-amphora', 'Terrace Amphora'), da(10.0, 9.4, 0.9, 26, 'w5-parasol', 'Sun Parasol'),
    ],
  }),

  makeWorld({
    id: 'glass-conservatory', index: 6, s: 1, title: 'Rooftop Glass Conservatory',
    subtitle: 'Victorian glass dome, brick caretakers shed & koi trough',
    sky: ['#95CBEB', '#D8EEFA', '#F7ECD8', '#34D399', '#38BDF8', '#B45309'],
    pl: ['#D8C7B2', '#A8644B', '#6B3F31'],
    waters: [wt(7.4, 7.2, 3.4, 3.2, 0.35, '#34D399', '#0F766E', '#CBD5E1')],
    pads: [pd(0.5, 0.5, 11.0, 11.0, '#E5D8C5', 'tile')],
    items: [
      B(1.5, 3.0, 6.4, 3.4, 1.55, '#ECE4D4', null, { z: 0.12, rType: 'flat', f: [
        Wn('S', 2.55, 6.4, 0.35, { w: 1.0, h: 0.9, glass: '#A5F3FC', altGlass: '#FDE68A' }), Dr('S', 4.7, 6.4, '#0F766E', { w: 1.0, h: 1.25 }),
        Wn('S', 6.85, 6.4, 0.35, { w: 1.0, h: 0.9, glass: '#A5F3FC', flower: true, flowerOnly: 'orig', flowerCol: '#EC4899' }),
      ]}),
      Dm(4.7, 4.6, 1.67, 1.7, 2.0, '#7DD3FC', { cap: '#F59E0B', altCap: null }),
      B(8.4, 1.2, 2.4, 2.5, 1.75, '#B45D44', '#475569', { z: 0.12, rh: 0.78, ax: 'x', f: [Wn('S', 9.6, 3.7, 0.65, { shutter: '#0F766E', altShutter: '#D97706' })] }),
      { k: 'custom', x: 9.6, y: 2.45, z: 2.65, h: 0.9, draw: (ctx, P, rx, ry, rz, twin) => {
        const b = P.p(rx, ry, rz), t = P.p(rx, ry, rz + 0.8);
        ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(t.x, t.y); ctx.stroke();
        ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(t.x - 10, twin ? t.y + 4 : t.y); ctx.lineTo(t.x + 10, twin ? t.y - 4 : t.y); ctx.stroke();
      }},
      B(5.5, 0.8, 2.4, 1.5, 1.15, '#F3E7D2', '#B45309', { z: 0.12, rh: 0.55, ax: 'x', f: [Dr('S', 6.7, 2.3, '#7C2D12', { altC: '#047857' })] }),
      T(1.2, 6.2, 0.68, '#22C55E', { z: 0.12 }), T(10.2, 5.5, 0.66, '#16A34A', { z: 0.12 }),
      Bx(1.2, 9.1, 1.6, 0.65, 0.12, 0.38, '#78350F'), C(2.0, 9.1, 0.18, 0.32, '#D97706', { z: 0.5, top: '#FDE047', o: 1 }),
      { k: 'custom', x: 9.1, y: 8.8, z: -0.05, h: 0.2, o: 1, draw: (ctx, P, rx, ry, rz) => {
        const lp = P.p(rx, ry, rz); ctx.fillStyle = '#16A34A'; ctx.beginPath(); ctx.ellipse(lp.x, lp.y, 8, 4.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#F472B6'; ctx.beginPath(); ctx.arc(lp.x, lp.y - 2, 3.8, 0, Math.PI * 2); ctx.fill();
      }},
      Lt(6.4, 10.6, 0.12, 0.9, '#FDE047', { altC: '#FB7185' }), U(4.1, 9.6, 0.12, 0.8, '#0F766E', { altA: '#DC2626' }), Bx(4.5, 7.4, 0.7, 0.6, 0.12, 0.42, '#9A3412'),
    ],
    diffs: [
      da(4.7, 4.6, 3.65, 24, 'w6-cupola', 'Dome Finial'), da(2.55, 6.4, 0.85, 25, 'w6-pane', 'West Glass Pane'),
      da(6.85, 6.4, 0.75, 24, 'w6-orchids', 'Orchid Planter'), da(9.6, 2.45, 3.25, 22, 'w6-vane', 'Weathervane'),
      da(9.6, 3.7, 0.95, 23, 'w6-shedwin', 'Shed Shutters'), da(6.7, 2.3, 0.7, 24, 'w6-potting', 'Potting Door'),
      da(2.0, 9.1, 0.65, 22, 'w6-can', 'Watering Can'), da(4.1, 9.6, 0.9, 24, 'w6-umb', 'Terrace Parasol'),
      da(6.4, 10.6, 0.95, 22, 'w6-lamp', 'Balustrade Lamp'), da(9.1, 8.8, -0.05, 24, 'w6-lotus', 'Koi Pond Lotus'),
    ],
  }),

  makeWorld({
    id: 'clockwork-plaza', index: 7, s: 1, title: 'Clockwork Belltower Plaza',
    subtitle: 'Grand cobblestone square, brass clocktower & café awnings',
    sky: ['#8FBCE0', '#DCEAF7', '#F7E7CE', '#D97706', '#1E3A8A', '#E11D48'],
    pl: ['#CFC7B8', '#9E9382', '#635B50'],
    pads: [pd(0.4, 0.4, 11.2, 11.2, '#D6CEBF'), pd(3.8, 5.0, 4.4, 5.0, '#E4DCCB', 'tile', { z: 0.04, h: 0.06 })],
    items: [
      B(4.5, 1.5, 2.8, 2.5, 4.1, '#EBD8B7', null, { z: 0.1, rType: 'flat', courses: 6, f: [Ck('S', 5.9, 4.02, 2.55, 0.54, 300, 65, 60, 210), Dr('S', 5.9, 4.0, '#7C2D12', { h: 1.2 }), Ck('N', 5.9, 1.48, 2.55, 0.54, 300, 65, 60, 210)] }),
      Bx(4.6, 1.6, 0.3, 0.3, 4.2, 1.0, '#D8C29D'), Bx(6.9, 1.6, 0.3, 0.3, 4.2, 1.0, '#D8C29D'), Bx(4.6, 3.6, 0.3, 0.3, 4.2, 1.0, '#D8C29D'), Bx(6.9, 3.6, 0.3, 0.3, 4.2, 1.0, '#D8C29D'),
      C(5.9, 3.2, 0.34, 0.56, '#B45309', { z: 4.35, top: '#F59E0B', o: 1 }),
      B(4.45, 1.45, 2.9, 2.6, 0.08, '#0F766E', '#0F766E', { z: 5.2, rType: 'pyr', rh: 1.25, finial: '#FDE047', altFinial: null }),
      B(0.9, 4.8, 2.5, 3.2, 2.2, '#F5E7CE', '#B45309', { z: 0.1, rh: 0.85, ax: 'y', f: [Aw('S', 2.15, 8.0, 1.1, 1.9, '#DC2626', { altA: '#059669' }), Wn('E', 3.4, 6.4, 1.1, { shutter: '#047857' })] }),
      B(8.4, 4.4, 2.5, 3.2, 2.4, '#EFE2C9', '#334155', { z: 0.1, rh: 0.9, ax: 'x', f: [Wn('S', 9.65, 7.6, 1.25, { shutter: '#047857', altShutter: '#C2410C' }), Wn('E', 10.9, 6.0, 1.2, { shutter: '#047857', flower: true, flowerOnly: 'orig', flowerCol: '#F43F5E' })] }),
      B(1.0, 1.2, 2.4, 2.2, 1.85, '#F1E2C5', '#C85A3F', { z: 0.1, rh: 0.75, ax: 'x', f: [Aw('S', 2.2, 3.4, 1.05, 1.5, '#1D4ED8', { altA: '#F59E0B' })] }),
      U(3.9, 9.8, 0.1, 0.78, '#E11D48', { altA: '#1D4ED8' }), Lt(5.5, 7.4, 0.1, 1.1, '#FDE047', { altC: '#34D399' }),
      B(8.9, 9.0, 1.2, 1.1, 1.0, '#0F766E', '#F59E0B', { z: 0.1, rType: 'pyr', rh: 0.45 }), Fg(9.5, 9.55, 1.55, 0.6, '#EF4444', { o: 1 }), T(9.2, 1.9, 0.74, '#4D8B55', { z: 0.1 }),
    ],
    diffs: [
      da(5.9, 4.02, 2.55, 24, 'w7-clock', 'Clock Hands'), da(5.9, 3.2, 4.65, 23, 'w7-bell', 'Belfry Bell'),
      da(5.9, 2.75, 6.55, 22, 'w7-spire', 'Spire Finial'), da(2.15, 8.2, 1.15, 25, 'w7-awning', 'Bakery Awning'),
      da(2.2, 3.6, 1.15, 25, 'w7-westroof', 'Apothecary Awning'), da(9.65, 7.6, 1.5, 23, 'w7-shutter', 'Guild Shutters'),
      da(10.9, 6.0, 1.2, 23, 'w7-flower', 'Guild Flowerbox'), da(3.9, 9.8, 0.9, 24, 'w7-parasol', 'Café Parasol'),
      da(5.5, 7.4, 1.05, 22, 'w7-lamp', 'Plaza Lamp'), da(9.5, 9.55, 1.9, 22, 'w7-kiosk', 'Kiosk Flag'),
    ],
  }),

  makeWorld({
    id: 'venetian-quay', index: 8, s: 1, title: 'Venetian Book Quay',
    subtitle: 'Canal palazzi, striped palina poles, gondola & folio bookshop',
    sky: ['#7EC4E8', '#D4EEFB', '#F7E7CE', '#0EA5E9', '#E11D48', '#F59E0B'],
    pl: ['#E6DBC5', '#B89D7D', '#755F4A'],
    waters: [wt(4.5, 0.4, 2.9, 11.2, 0.62, '#38BDF8', '#0369A1', '#D6CCBA')],
    pads: [pd(0.4, 0.4, 4.0, 11.2, '#E6DBC4'), pd(7.5, 0.4, 4.1, 11.2, '#E6DBC4')],
    items: [
      B(1.0, 1.0, 2.1, 2.1, 3.5, '#C86D51', '#E2E8F0', { z: 0.1, rType: 'pyr', rh: 1.2, finial: '#F59E0B', altFinial: null, courses: 6 }),
      B(0.8, 3.8, 2.9, 2.5, 2.2, '#F7E7C6', '#B45309', { z: 0.1, rh: 0.8, ax: 'x', f: [Aw('S', 2.25, 6.3, 1.05, 2.1, '#047857', { altA: '#9F1239' }), Wn('E', 3.7, 5.05, 1.05, { shutter: '#0284C7' })] }),
      Bx(2.1, 8.6, 1.15, 0.82, 0.1, 0.45, '#78350F'), Bx(2.35, 8.75, 0.55, 0.48, 0.55, 0.35, '#DC2626', { o: 1 }),
      B(7.9, 1.1, 2.8, 2.8, 2.75, '#F5D0A9', '#C2593F', { z: 0.1, rh: 0.82, ax: 'y', f: [Wn('S', 9.3, 3.9, 1.45, { shutter: '#0284C7', altShutter: '#D97706' }), Dr('W', 7.9, 2.5, '#7C2D12')] }),
      B(8.0, 5.0, 2.6, 2.4, 2.0, '#FCEFD8', '#0F766E', { z: 0.1, rh: 0.75, ax: 'x', f: [Wn('S', 9.3, 7.4, 0.85, { flower: true, flowerOnly: 'orig', flowerCol: '#F43F5E' }), Dr('E', 10.6, 6.2, '#7C2D12', { altC: '#0F766E' })] }),
      Bx(4.1, 4.5, 3.7, 1.35, 0.34, 0.32, '#E2E8F0'), Lt(5.95, 4.65, 0.66, 0.72, '#FDE047', { altC: '#22D3EE' }),
      C(7.75, 4.0, 0.17, 0.45, '#DC2626', { z: 0.1, altC: '#1D4ED8', top: '#FFFBEB' }),
      Bt(6.0, 8.8, -0.22, 2.0, 'y', '#1E293B', { cabin: '#991B1B', altCabin: null }),
      U(9.6, 9.4, 0.1, 0.86, '#0F766E', { altA: '#E11D48' }), T(1.4, 10.2, 0.7, '#3F8F47', { z: 0.1, blossom: '#F43F5E' }),
    ],
    diffs: [
      da(2.05, 2.05, 4.85, 22, 'w8-finial', 'Campanile Cross'), da(2.25, 6.5, 1.15, 30, 'w8-awning', 'Bookshop Awning'),
      da(2.62, 8.99, 0.72, 22, 'w8-tomes', 'Folio Stack'), da(9.3, 3.9, 1.75, 23, 'w8-shutter', 'Palazzo Shutters'),
      da(10.6, 6.2, 0.5, 24, 'w8-roof', 'Customs Door'), da(9.3, 7.4, 0.95, 22, 'w8-flower', 'Customs Flowerbox'),
      da(5.95, 4.65, 1.35, 22, 'w8-lamp', 'Bridge Lantern'), da(7.75, 4.0, 0.35, 22, 'w8-pole', 'Palina Pole'),
      da(6.0, 8.8, 0.15, 32, 'w8-gondola', 'Gondola Canopy'), da(9.6, 9.4, 0.95, 28, 'w8-parasol', 'Quay Parasol'),
    ],
  }),

  makeWorld({
    id: 'desert-observatory', index: 9, s: 2, title: 'Desert Oasis Observatory',
    subtitle: 'Sandstone citadel, brass telescope dome & cerulean oasis',
    sky: ['#64B5E5', '#BDE2F4', '#FCE2B8', '#F59E0B', '#0EA5E9', '#B45309'],
    pl: ['#EBD09E', '#C99B63', '#8B5E34'],
    waters: [wt(5.6, 6.2, 5.2, 4.8, 0.54, '#38BDF8', '#0284C7', '#DEC18E')],
    pads: [pd(0.4, 0.4, 11.2, 5.4, '#E6C68E', 'tile'), pd(0.4, 5.8, 4.8, 5.8, '#E2BE84')],
    items: [
      B(2.6, 1.3, 4.8, 3.1, 2.2, '#E7C896', null, { z: 0.1, rType: 'flat', courses: 4, f: [Dr('S', 5.0, 4.4, '#7C2D12'), Wn('S', 3.4, 4.4, 1.0, { shutter: '#0284C7', altShutter: '#DC2626' })] }),
      Dm(5.0, 2.8, 2.3, 1.35, 1.45, '#B45309', { cap: '#FDE047' }),
      { k: 'custom', x: 5.2, y: 2.9, z: 3.4, h: 0.9, draw: (ctx, P, rx, ry, rz, twin) => {
        const b = P.p(rx, ry, rz), t = twin ? P.p(rx + 0.85, ry + 0.35, rz + 0.85) : P.p(rx + 1.05, ry - 0.1, rz + 0.3);
        ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 4.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(t.x, t.y); ctx.stroke();
      }},
      Fg(2.9, 4.1, 2.3, 0.9, '#0D9488', { o: 1 }),
      B(0.8, 1.2, 1.5, 1.5, 3.2, '#DFBD85', '#0F766E', { z: 0.1, rType: 'pyr', rh: 0.95, finial: '#FDE047', altFinial: null }),
      B(8.2, 1.5, 2.6, 2.4, 1.75, '#E4C28E', '#D97706', { z: 0.1, rh: 0.65, ax: 'x', f: [Aw('S', 9.5, 3.9, 1.05, 1.9, '#DC2626', { altA: '#3730A3', b: '#FDE047' }), Wn('E', 10.8, 2.7, 0.9, { shutter: '#0F766E', altShutter: '#DC2626' })] }),
      Bx(1.8, 7.4, 0.9, 0.9, 0.1, 0.55, '#D7B279'),
      { k: 'custom', x: 2.25, y: 7.85, z: 0.95, h: 0.5, o: 1, draw: (ctx, P, rx, ry, rz) => {
        const ap = P.p(rx, ry, rz); ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(ap.x, ap.y, 8.5, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.ellipse(ap.x, ap.y, 8.5, 3.6, 0.4, 0, Math.PI * 2); ctx.stroke();
      }},
      U(4.1, 8.6, 0.1, 0.78, '#B45309', { altA: '#0D9488' }),
      { k: 'custom', x: 7.0, y: 8.0, z: -0.15, h: 0.2, o: 1, draw: (ctx, P, rx, ry, rz) => {
        const op = P.p(rx, ry, rz); ctx.fillStyle = '#15803D'; ctx.beginPath(); ctx.ellipse(op.x, op.y, 9.5, 5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#F43F5E'; ctx.beginPath(); ctx.arc(op.x, op.y - 3, 4, 0, Math.PI * 2); ctx.fill();
      }},
      Bt(9.2, 9.2, -0.22, 1.65, 'x', '#78350F', { sail: '#FEF3C7' }), Pl(1.4, 10.2, 1.9, '#16A34A', { z: 0.1 }), Pl(10.6, 6.8, 1.85, '#16A34A', { z: 0.1, altC: '#D97706' }), Lt(8.1, 5.5, 0.1, 0.85, '#FDE047'),
    ],
    diffs: [
      da(1.55, 1.95, 4.35, 22, 'w9-minaret', 'Minaret Finial'), da(10.8, 2.7, 1.2, 24, 'w9-dome', 'Pavilion Shutters'),
      da(5.8, 2.95, 3.65, 32, 'w9-scope', 'Brass Telescope'), da(2.9, 4.1, 2.8, 22, 'w9-flag', 'Citadel Pennant'),
      da(3.4, 4.4, 1.25, 22, 'w9-shutter', 'Citadel Shutters'), da(9.5, 4.15, 1.15, 30, 'w9-carpet', 'Bazaar Canopy'),
      da(2.25, 7.85, 0.95, 22, 'w9-astro', 'Brass Astrolabe'), da(4.1, 8.6, 0.85, 24, 'w9-umb', 'Oasis Parasol'),
      da(7.0, 8.0, -0.1, 23, 'w9-lotus', 'Oasis Lotus'), da(10.6, 6.8, 1.5, 30, 'w9-palm', 'Date Palm'),
    ],
  }),

  makeWorld({
    id: 'autumn-pagoda', index: 10, s: 2, title: 'Autumn Pagoda Garden',
    subtitle: 'Three-tier crimson pagoda, koi bridge & zen rock court',
    sky: ['#9EC5E0', '#E6E2DC', '#FCE2C4', '#DC2626', '#F97316', '#0D9488', 'rgba(255,210,160,0.65)'],
    pl: ['#B5BA78', '#8E795E', '#574939'],
    waters: [wt(4.8, 5.5, 4.0, 5.2, 0.52, '#2DD4BF', '#0F766E', '#CBD5E1')],
    pads: [pd(0.4, 0.4, 11.2, 4.8, '#C6C5A2'), pd(9.0, 6.2, 2.5, 4.8, '#E2E8F0', 'tile')],
    items: [
      B(3.8, 1.2, 2.8, 2.8, 1.3, '#B91C1C', '#334155', { z: 0.1, rType: 'pyr', rh: 0.65 }),
      B(4.15, 1.55, 2.1, 2.1, 1.05, '#DC2626', '#334155', { z: 1.65, rType: 'pyr', rh: 0.6 }),
      B(4.5, 1.9, 1.4, 1.4, 0.9, '#EF4444', '#1E293B', { z: 2.95, rType: 'pyr', rh: 0.72, finial: '#FBBF24', altFinial: null }),
      Lt(4.5, 4.15, 1.4, 0.55, '#FDE047', { altC: '#34D399' }),
      B(8.2, 1.5, 2.5, 2.5, 1.5, '#F2E5CD', '#475569', { z: 0.1, rType: 'pyr', rh: 0.85, f: [Wn('S', 9.45, 4.0, 0.35, { w: 1.2, h: 0.9, glass: '#FDE68A', altGlass: '#0F766E' })] }),
      B(0.9, 1.4, 2.2, 2.2, 1.4, '#EFE2C8', '#78350F', { z: 0.1, rh: 0.75, ax: 'x', f: [Dr('S', 1.6, 3.6, '#5C3A21', { altC: '#0D9488' })] }),
      T(1.8, 5.8, 0.85, '#EA580C', { z: 0.1, altC: '#EAB308' }), T(10.4, 7.4, 0.72, '#D97706', { z: 0.1, blossom: '#FEF08A', altBlossom: null }),
      Bx(4.6, 7.1, 4.4, 1.25, 0.25, 0.3, '#9A3412'), Lt(6.8, 7.25, 0.55, 0.5, '#FDE047'), Bt(6.7, 9.7, -0.22, 1.65, 'x', '#78350F', { cabin: '#FDE047', altCabin: null }),
      Bx(9.6, 8.8, 0.55, 0.55, 0.1, 0.58, '#64748B', { o: 1 }), B(9.52, 8.72, 0.71, 0.71, 0.04, '#475569', '#475569', { z: 0.68, rType: 'pyr', rh: 0.3, o: 1 }),
      Bx(2.2, 9.6, 0.26, 0.26, 0.1, 1.55, '#DC2626'), Bx(3.7, 9.6, 0.26, 0.26, 0.1, 1.55, '#DC2626'),
      Bx(1.95, 9.55, 2.25, 0.36, 1.48, 0.22, '#B91C1C'), Bx(2.9, 9.53, 0.36, 0.4, 1.18, 0.34, '#F59E0B', { o: 1 }),
      U(7.3, 1.4, 0.1, 0.75, '#B91C1C', { altA: '#0D9488' }), Fg(7.4, 4.3, 0.1, 1.0, '#EA580C'),
    ],
    diffs: [
      da(5.2, 2.6, 4.7, 22, 'w10-spire', 'Pagoda Spire'), da(4.5, 4.15, 1.9, 22, 'w10-lantern', 'Eaves Lantern'),
      da(1.6, 3.6, 0.5, 24, 'w10-gate', 'Gatehouse Door'), da(9.45, 4.0, 0.8, 24, 'w10-shoji', 'Shoji Screen'),
      da(1.8, 5.8, 1.4, 26, 'w10-maple', 'Maple Canopy'), da(10.4, 7.4, 1.35, 23, 'w10-ginkgo', 'Ginkgo Blooms'),
      da(6.7, 9.7, 0.15, 24, 'w10-boat', 'Pond Skiff'), da(9.88, 9.08, 0.55, 22, 'w10-zen', 'Zen Stone Lamp'),
      da(3.08, 9.73, 1.35, 22, 'w10-torii', 'Torii Plaque'), da(7.3, 1.4, 0.85, 24, 'w10-umb', 'Tea Parasol'),
    ],
  }),

  makeWorld({
    id: 'winter-chalet', index: 11, s: 2, title: 'Winter Mountain Chalet',
    subtitle: 'Alpine ski lodge, frozen skating pond & snow-dusted pines',
    sky: ['#7BA9D1', '#CBE0F2', '#F7EFE8', '#E2E8F0', '#38BDF8', '#DC2626'],
    pl: ['#F1F5F9', '#94A3B8', '#475569'],
    waters: [wt(6.4, 6.4, 4.5, 4.4, 0.28, '#BAE6FD', '#7DD3FC', '#E2E8F0')],
    pads: [pd(1.0, 5.5, 4.6, 5.4, '#DCE4EE', 'plank')],
    items: [
      Pn(1.4, 2.3, 2.8, 0.78, '#1E6B52', { z: 0.1, snow: true }), Bx(1.32, 2.22, 0.18, 0.18, 2.95, 0.22, '#FACC15', { o: 1 }),
      B(3.1, 2.2, 3.8, 3.4, 2.1, '#9A5B32', '#E2E8F0', { z: 0.1, rh: 1.3, ax: 'y', courses: 4, f: [Dr('S', 4.6, 5.6, '#451A03'), Wn('S', 5.9, 5.6, 0.7, { glass: '#FDE68A', shutter: '#15803D', altShutter: '#B91C1C' })] }),
      Bx(5.8, 2.45, 0.54, 0.54, 2.95, 0.95, '#64748B'), Bx(5.72, 2.37, 0.7, 0.7, 3.9, 0.18, '#D97706', { o: 1 }),
      { k: 'custom', x: 5.0, y: 5.62, z: 2.35, h: 0.4, o: 1, draw: (ctx, P, rx, ry, rz) => {
        const wp = P.p(rx, ry, rz); ctx.strokeStyle = '#15803D'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(wp.x, wp.y, 7.2, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.arc(wp.x, wp.y + 6.8, 2.5, 0, Math.PI * 2); ctx.fill();
      }},
      B(7.9, 1.8, 2.3, 2.2, 1.45, '#A6683C', '#CBD5E1', { z: 0.1, rh: 0.7, ax: 'x', f: [Wn('S', 9.05, 4.0, 0.55, { glass: '#FDE68A' })] }),
      Fg(9.05, 2.9, 2.25, 0.7, '#DC2626', { altC: '#2563EB' }),
      { k: 'custom', x: 8.6, y: 4.02, z: 0.1, h: 1.2, o: 1, draw: (ctx, P, rx, ry, rz) => {
        for (const ox of [-0.15, 0.15]) { const b = P.p(rx + ox, ry, rz), t = P.p(rx + ox, ry, rz + 1.15); ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(t.x, t.y); ctx.stroke(); }
      }},
      B(1.1, 6.2, 1.8, 1.8, 1.6, '#8B5A3C', '#E2E8F0', { z: 0.1, rType: 'pyr', rh: 0.75, f: [Ck('S', 2.0, 8.02, 1.0, 0.34, 270, 60, 0, 180)] }),
      Lt(3.3, 6.4, 0.1, 0.95, '#FBBF24'), Bx(2.6, 9.6, 1.35, 0.78, 0.12, 0.42, '#DC2626', { altC: '#0D9488' }),
      { k: 'custom', x: 5.1, y: 9.8, z: 0.1, h: 1.0, draw: (ctx, P, rx, ry, rz, twin) => {
        const s1 = P.p(rx, ry, rz + 0.24), s2 = P.p(rx, ry, rz + 0.68);
        ctx.fillStyle = '#FFF'; ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(s1.x, s1.y, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(s2.x, s2.y, 5.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = twin ? '#2563EB' : '#F43F5E'; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(s2.x - 5, s2.y + 4); ctx.lineTo(s2.x + 6, s2.y + 4); ctx.stroke();
      }},
      Bx(8.2, 8.3, 0.95, 0.58, -0.04, 0.22, '#B45309', { o: 1 }), Pn(10.6, 5.2, 1.85, 0.55, '#1E6B52', { z: 0.1, snow: true }),
    ],
    diffs: [
      da(1.4, 2.3, 3.05, 22, 'w11-star', 'Pine Star'), da(6.07, 2.72, 3.95, 22, 'w11-chimney', 'Chimney Cap'),
      da(5.0, 5.62, 2.35, 22, 'w11-wreath', 'Gable Wreath'), da(5.9, 5.6, 0.95, 22, 'w11-shutter', 'Chalet Shutters'),
      da(9.05, 2.9, 2.6, 22, 'w11-flag', 'Shed Pennant'), da(8.6, 4.02, 0.7, 22, 'w11-skis', 'Ski Rack'),
      da(2.0, 8.02, 1.0, 22, 'w11-clock', 'Tower Clock'), da(3.28, 9.99, 0.35, 24, 'w11-sleigh', 'Porch Sleigh'),
      da(5.1, 9.8, 0.78, 22, 'w11-snowman', 'Snowman Scarf'), da(8.68, 8.59, 0.08, 23, 'w11-sled', 'Pond Sled'),
    ],
  }),

  makeWorld({
    id: 'terracotta-monastery', index: 12, s: 2, title: 'Terracotta Cliff Monastery',
    subtitle: 'Sun-baked cloister arches, bell dome & olive herb terraces',
    sky: ['#76BEE6', '#CDEAFB', '#FBE5C8', '#C85A3F', '#F59E0B', '#4D8B55'],
    pl: ['#DFD2B8', '#C59B76', '#7C5A41'],
    waters: [wt(7.4, 7.2, 3.8, 3.8, 0.48, '#38BDF8', '#0E7490', '#E2D4BA')],
    pads: [pd(0.4, 0.4, 11.2, 5.4, '#E6D6BC', 'cobble', { h: 0.55 }), pd(0.4, 5.8, 6.6, 5.8, '#DFCFAF', 'tile', { h: 0.14 })],
    items: [
      B(3.4, 1.0, 3.6, 2.8, 2.3, '#F5E7CE', null, { z: 0.55, rType: 'flat', f: [Dr('S', 5.2, 3.8, '#7C2D12', { h: 1.35 }), Wn('S', 4.0, 3.8, 1.2, { shutter: '#0F766E', altShutter: '#B91C1C' })] }),
      Dm(5.2, 2.4, 2.85, 1.2, 1.35, '#C85A3F', { altC: '#0284C7', cap: '#FDE047' }),
      B(0.8, 1.2, 2.1, 2.1, 2.8, '#EFE0C4', '#B45309', { z: 0.55, rType: 'pyr', rh: 0.95, finial: '#FDE047', f: [Ck('S', 1.85, 3.32, 1.9, 0.38, 330, 150, 90, 270), Ck('N', 1.85, 1.18, 1.9, 0.38, 330, 330, 90, 90)] }),
      B(7.8, 1.2, 2.8, 2.5, 1.85, '#F2E4CB', '#C85A3F', { z: 0.55, rh: 0.78, ax: 'x', f: [Aw('S', 9.2, 3.7, 1.05, 1.8, '#B45309', { altA: '#0D9488' })] }),
      B(0.9, 6.4, 2.6, 2.4, 1.75, '#F4EAD5', '#475569', { z: 0.14, rh: 0.72, ax: 'y', f: [Wn('S', 2.2, 8.8, 0.75, { flower: true, flowerOnly: 'orig', flowerCol: '#F43F5E' }), Dr('E', 3.5, 7.6, '#7C2D12', { altC: '#0F766E' })] }),
      C(9.3, 9.1, 0.75, 0.55, '#E5D8BF', { z: -0.1, top: '#F8F2E4', finial: '#F59E0B' }), Bx(9.24, 9.04, 0.14, 0.14, 0.5, 0.35, '#F59E0B'),
      T(4.5, 6.4, 0.72, '#4D8B55', { z: 0.14, blossom: '#F59E0B', altBlossom: null }), T(6.1, 9.8, 0.68, '#3F8F47', { z: 0.14 }),
      U(5.5, 10.2, 0.14, 0.8, '#C85A3F'), Lt(6.5, 5.9, 0.14, 0.9, '#FDE047', { altC: '#34D399' }),
      C(1.5, 10.2, 0.25, 0.6, '#C2593F', { z: 0.14, top: '#E68A5C', o: 1 }), Fg(10.2, 1.8, 2.95, 0.95, '#EF4444', { o: 1 }),
    ],
    diffs: [
      da(5.2, 2.4, 3.7, 42, 'w12-dome', 'Sanctuary Dome'), da(4.0, 3.8, 1.85, 22, 'w12-shutter', 'Cloister Shutters'),
      da(1.85, 3.32, 2.45, 22, 'w12-clock', 'Library Clock'), da(9.2, 3.9, 1.45, 29, 'w12-awning', 'Pilgrim Awning'),
      da(10.2, 1.8, 3.6, 22, 'w12-flag', 'Terrace Pennant'), da(3.5, 7.6, 0.5, 24, 'w12-roof', 'Dormitory Door'),
      da(2.2, 8.8, 0.85, 22, 'w12-flower', 'Dormitory Flowers'), da(4.5, 6.4, 1.45, 32, 'w12-olive', 'Citrus Tree'),
      da(6.5, 5.9, 0.95, 22, 'w12-lamp', 'Cloister Lamp'), da(1.5, 10.2, 0.45, 22, 'w12-amphora', 'Garden Amphora'),
    ],
  }),
];
