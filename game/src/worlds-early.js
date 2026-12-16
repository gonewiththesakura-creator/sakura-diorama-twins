import {
  createProjector,
  diffAnchor,
  drawBackdrop,
  isoAwning,
  isoBoat,
  isoBollard,
  isoBox,
  isoClock,
  isoCylinder,
  isoDome,
  isoDoor,
  isoFlag,
  isoLantern,
  isoPine,
  isoPlinth,
  isoRoofGable,
  isoRoofPyramid,
  isoSeagull,
  isoShadow,
  isoStairs,
  isoTree,
  isoUmbrella,
  isoWaterBasin,
  isoWindmillVanes,
  isoWindow,
} from './iso-engine.js';

function makeWorld(cfg) {
  const P = createProjector(cfg.ox, cfg.oy, cfg.scale);
  return {
    ...cfg,
    P,
    diffs: cfg.buildDiffs(P),
  };
}

export const EARLY_WORLDS = [
  // 1. Coastal Windmill Pier (Tier I · 6 diffs)
  makeWorld({
    id: 'coastal-windmill',
    index: 1,
    title: 'Coastal Windmill Pier',
    tier: 'TIER I',
    tierLabel: 'Apprentice Surveyor',
    subtitle: 'Sunlit sandstone harbor, spinning sails & timber pier',
    duration: 120,
    ox: 280,
    oy: 138,
    scale: 25.5,
    palette: {
      skyTop: '#A8D8F0',
      skyMid: '#DCEFF8',
      skyBot: '#F7EBD5',
      horizon: 'rgba(110, 146, 178, 0.2)',
      swatch: 'linear-gradient(90deg, #38BDF8, #E07A5F, #F4C95D)',
    },
    buildDiffs: (P) => [
      diffAnchor(P, 2.5, 3.62, 2.55, 34, 'w1-vane', 'Windmill Sail Color', 'Color'),
      diffAnchor(P, 1.8, 7.9, 1.15, 28, 'w1-awning', 'Harbor Awning Stripes', 'Color'),
      diffAnchor(P, 3.95, 6.2, 1.0, 26, 'w1-flowerbox', 'Window Flowerbox', 'Prop'),
      diffAnchor(P, 2.1, 5.8, 3.55, 25, 'w1-chimney', 'Chimney Cap', 'Prop'),
      diffAnchor(P, 7.2, 7.8, 0.2, 32, 'w1-boat', 'Boat Cabin', 'Prop'),
      diffAnchor(P, 8.1, 5.15, 0.45, 25, 'w1-bollard', 'Pier Bollard', 'Prop'),
    ],
    draw(ctx, side, time, P) {
      const twin = side === 'twin';
      drawBackdrop(ctx, this.palette, time);

      isoPlinth(ctx, P, 9.6, 9.6, 1.1, {
        top: '#E8DEC6',
        earth1: '#C5B08B',
        earth2: '#8B7355',
      });
      isoWaterBasin(ctx, P, 4.8, 4.5, 4.6, 4.9, 0.65, time, {
        shallow: '#38BDF8',
        deep: '#0E7490',
        rim: '#D6CBB3',
      });

      isoBox(ctx, P, 0.5, 0.5, 0, 4.2, 4.2, 0.08, '#88B474');
      isoBox(ctx, P, 4.9, 0.6, 0, 4.1, 3.6, 0.14, '#D9CEB6');

      // Windmill base tower
      isoShadow(ctx, P, 1.35, 1.35, 0.08, 2.3, 2.3, 3.8);
      isoCylinder(ctx, P, 2.5, 2.5, 0.08, 1.15, 3.0, '#F5EFE2', '#DFD3BE');
      isoRoofPyramid(ctx, P, 1.35, 1.35, 3.08, 2.3, 2.3, 1.4, '#C85A3F', '#F59E0B');
      isoDoor(ctx, P, 2.15, 3.65, 0.08, 0.7, 1.15, 'left', '#7C4A2D', true);

      // Diff 1: Windmill sail canvas color (cream vs amber-gold)
      isoWindmillVanes(ctx, P, 2.5, 3.62, 2.55, 1.35, time * 0.65, twin ? '#F59E0B' : '#FFF8E7', -1);

      // Harbor Master's Cottage
      isoShadow(ctx, P, 1.0, 5.2, 0, 2.9, 2.4, 2.3);
      isoBox(ctx, P, 1.0, 5.2, 0, 2.9, 2.4, 1.9, '#F4EAD5', { courses: 4 });
      isoRoofGable(ctx, P, 1.0, 5.2, 1.9, 2.9, 2.4, 1.1, 'x', '#D46244', '#E8DEC6', 5);
      // Diff 4: Chimney cap
      isoBox(ctx, P, 1.85, 5.55, 2.75, 0.48, 0.48, 0.8, '#B85D43');
      if (!twin) {
        isoBox(ctx, P, 1.78, 5.48, 3.55, 0.62, 0.62, 0.18, '#F59E0B');
      }

      // Diff 2: Cottage front awning
      isoAwning(
        ctx, P, 1.05, 7.6, 1.05, 1.5, 0.62, 0.45, 'left',
        twin ? '#0D9488' : '#E07A5F',
        '#FFFDF5',
        4
      );
      // Diff 3: Cottage right-side window flowerbox
      isoWindow(ctx, P, 3.9, 5.85, 0.85, 0.72, 0.78, 'right', '#6B4423', '#BAE6FD', {
        shutterHex: '#2A6F7D',
        flowerBox: !twin,
        flowerColor: '#F43F5E',
      });

      // Back-right coastal tree & crates
      isoTree(ctx, P, 7.8, 2.0, 0.14, 0.9, 0.78, '#4D8B55');
      isoBox(ctx, P, 5.6, 1.8, 0.14, 0.7, 0.7, 0.65, '#C08552');
      isoBox(ctx, P, 6.4, 2.0, 0.14, 0.55, 0.55, 0.48, '#A96D3E');

      // Timber Pier
      isoBox(ctx, P, 4.6, 4.9, -0.05, 4.1, 1.45, 0.25, '#A67249', { courses: 2 });
      isoBollard(ctx, P, 5.4, 5.15, 0.2, '#475569');
      isoBollard(ctx, P, 6.8, 5.15, 0.2, '#475569');
      // Diff 6: front pier bollard
      if (!twin) {
        isoBollard(ctx, P, 8.1, 5.15, 0.2, '#475569', '#FBBF24');
      }

      // Diff 5: Fishing Boat Cabin
      isoBoat(ctx, P, 7.2, 7.8, -0.25, 1.8, 'x', '#C2410C', '#FFFBEB', time, {
        cabinHex: twin ? null : '#F8FAFC',
      });

      const gx = 395 + Math.sin(time * 0.9) * 16;
      isoSeagull(ctx, gx, 74 + Math.cos(time * 1.4) * 4, 1.0);
      isoSeagull(ctx, gx + 24, 88 + Math.sin(time * 1.2) * 4, 0.78);
    },
  }),

  // 2. Kyoto Canal Bridge (Tier I · 6 diffs)
  makeWorld({
    id: 'kyoto-canal',
    index: 2,
    title: 'Kyoto Canal Bridge',
    tier: 'TIER I',
    tierLabel: 'Apprentice Surveyor',
    subtitle: 'Vermilion arched timber span, sakura blossoms & canal skiff',
    duration: 120,
    ox: 280,
    oy: 140,
    scale: 25.5,
    palette: {
      skyTop: '#BFDDF0',
      skyMid: '#E9EEF6',
      skyBot: '#FCE7DE',
      horizon: 'rgba(130, 125, 155, 0.18)',
      swatch: 'linear-gradient(90deg, #F472B6, #DC2626, #14B8A6)',
    },
    buildDiffs: (P) => [
      diffAnchor(P, 4.8, 4.15, 1.45, 25, 'w2-lantern', 'Bridge Lantern', 'Color'),
      diffAnchor(P, 2.1, 2.5, 3.65, 26, 'w2-finial', 'Pagoda Finial', 'Prop'),
      diffAnchor(P, 1.6, 8.1, 0.75, 26, 'w2-stonelantern', 'Garden Lantern', 'Prop'),
      diffAnchor(P, 8.0, 6.9, 1.1, 29, 'w2-parasol', 'Tea Parasol', 'Color'),
      diffAnchor(P, 5.0, 7.8, 0.05, 27, 'w2-skiff', 'Canal Skiff', 'Prop'),
      diffAnchor(P, 7.4, 3.4, 1.0, 26, 'w2-shutter', 'Window Shutters', 'Color'),
    ],
    draw(ctx, side, time, P) {
      const twin = side === 'twin';
      drawBackdrop(ctx, this.palette, time);

      isoPlinth(ctx, P, 9.6, 9.6, 1.1, {
        top: '#8DB37A',
        earth1: '#9C8B74',
        earth2: '#635647',
      });

      isoWaterBasin(ctx, P, 3.8, 0.3, 2.4, 9.0, 0.62, time, {
        shallow: '#2DD4BF',
        deep: '#0F766E',
        rim: '#CBD5E1',
      });

      isoBox(ctx, P, 0.4, 0.4, 0, 3.35, 8.8, 0.12, '#D6D3C9');
      isoBox(ctx, P, 6.25, 0.4, 0, 2.95, 8.8, 0.12, '#D6D3C9');

      // Left Machiya Teahouse
      isoShadow(ctx, P, 0.8, 1.2, 0.12, 2.6, 2.6, 3.0);
      isoBox(ctx, P, 0.8, 1.2, 0.12, 2.6, 2.6, 1.35, '#F3E8D2');
      isoRoofGable(ctx, P, 0.8, 1.2, 1.47, 2.6, 2.6, 0.55, 'y', '#334155', '#E2D4B7', 3);
      isoBox(ctx, P, 1.15, 1.55, 1.85, 1.9, 1.9, 0.95, '#EFE2C8');
      isoRoofPyramid(
        ctx, P, 1.15, 1.55, 2.8, 1.9, 1.9, 0.72, '#1E293B',
        twin ? null : '#FBBF24'
      );
      isoWindow(ctx, P, 3.4, 1.9, 0.5, 0.9, 0.72, 'right', '#5C3A21', '#FEF3C7');
      isoDoor(ctx, P, 1.65, 3.8, 0.12, 0.75, 1.0, 'left', '#8B4513');

      // Right-bank Tea Pavilion (Diff 6: shutter color)
      isoShadow(ctx, P, 6.6, 1.2, 0.12, 2.2, 2.2, 2.1);
      isoBox(ctx, P, 6.6, 1.2, 0.12, 2.2, 2.2, 1.45, '#F4EAD6');
      isoRoofPyramid(ctx, P, 6.6, 1.2, 1.57, 2.2, 2.2, 0.9, '#475569');
      isoWindow(ctx, P, 6.95, 3.4, 0.55, 0.8, 0.72, 'left', '#4B321E', '#FEF9C3', {
        shutterHex: twin ? '#0D9488' : '#B91C1C',
      });

      // Sakura Tree + Diff 3: stone lantern
      isoTree(ctx, P, 1.6, 6.3, 0.12, 0.95, 0.86, '#F472B6', '#FFF1F2');
      if (!twin) {
        isoBox(ctx, P, 1.45, 7.95, 0.12, 0.36, 0.36, 0.58, '#CBD5E1');
        isoBox(ctx, P, 1.38, 7.88, 0.7, 0.5, 0.5, 0.28, '#FDE047');
        isoRoofPyramid(ctx, P, 1.35, 7.85, 0.98, 0.56, 0.56, 0.25, '#64748B');
      }

      // Vermilion Arched Canal Bridge (Diff 1: left post lantern)
      isoBox(ctx, P, 3.3, 4.15, 0.22, 1.1, 1.45, 0.32, '#DC2626');
      isoBox(ctx, P, 4.25, 4.15, 0.48, 1.5, 1.45, 0.36, '#EF4444');
      isoBox(ctx, P, 5.6, 4.15, 0.22, 1.1, 1.45, 0.32, '#DC2626');
      isoLantern(ctx, P, 4.8, 4.15, 0.84, 0.65, twin ? '#34D399' : '#FBBF24', time);
      isoLantern(ctx, P, 4.8, 5.6, 0.84, 0.65, '#FBBF24', time);

      // Diff 5: Canal Skiff Cargo
      isoBoat(ctx, P, 5.0, 7.8, -0.22, 1.7, 'y', '#854D0E', null, time, {
        cabinHex: twin ? null : '#FDE68A',
      });

      // Diff 4: Tea Garden Parasol
      isoBox(ctx, P, 7.3, 6.2, 0.12, 1.4, 1.4, 0.12, '#A88962');
      isoUmbrella(ctx, P, 8.0, 6.9, 0.24, 0.86, twin ? '#2563EB' : '#DC2626', '#FFFBEB');
      isoTree(ctx, P, 8.3, 4.6, 0.12, 0.85, 0.72, '#65A30D');
    },
  }),

  // 3. Alpine Viaduct Station (Tier I · 6 diffs)
  makeWorld({
    id: 'alpine-viaduct',
    index: 3,
    title: 'Alpine Viaduct Station',
    tier: 'TIER I',
    tierLabel: 'Apprentice Surveyor',
    subtitle: 'Stone railway arches, tramcar & snow-dusted chalet',
    duration: 120,
    ox: 280,
    oy: 138,
    scale: 25.5,
    palette: {
      skyTop: '#8FC5E8',
      skyMid: '#D8ECFA',
      skyBot: '#F2EFE6',
      horizon: 'rgba(100, 130, 165, 0.22)',
      swatch: 'linear-gradient(90deg, #475569, #10B981, #F1F5F9)',
    },
    buildDiffs: (P) => [
      diffAnchor(P, 5.1, 1.9, 2.65, 32, 'w3-tram', 'Tramcar Livery', 'Color'),
      diffAnchor(P, 3.7, 7.52, 1.52, 24, 'w3-clock', 'Clock Hands', 'Geometry'),
      diffAnchor(P, 7.6, 3.4, 2.3, 25, 'w3-signal', 'Signal Semaphore', 'Geometry'),
      diffAnchor(P, 5.4, 6.0, 0.45, 25, 'w3-luggage', 'Luggage Trunk', 'Prop'),
      diffAnchor(P, 8.1, 8.1, 0.75, 26, 'w3-pine', 'Creek Sapling', 'Prop'),
      diffAnchor(P, 3.6, 5.9, 3.2, 25, 'w3-flag', 'Chalet Pennant', 'Color'),
    ],
    draw(ctx, side, time, P) {
      const twin = side === 'twin';
      drawBackdrop(ctx, this.palette, time);

      isoPlinth(ctx, P, 9.6, 9.6, 1.1, {
        top: '#79A86A',
        earth1: '#94A3B8',
        earth2: '#475569',
      });

      isoWaterBasin(ctx, P, 6.4, 4.3, 2.8, 4.9, 0.55, time, {
        shallow: '#67E8F9',
        deep: '#0284C7',
        rim: '#94A3B8',
      });

      // Stone Viaduct
      for (let i = 0; i < 4; i++) {
        isoBox(ctx, P, 0.8 + i * 2.25, 1.2, 0, 0.75, 1.4, 1.8, '#CBD5E1', { courses: 3 });
      }
      isoBox(ctx, P, 0.6, 1.15, 1.75, 8.6, 1.5, 0.48, '#E2E8F0');

      // Tramcar (Diff 1: red vs cobalt stripe)
      isoShadow(ctx, P, 3.8, 1.45, 2.23, 2.6, 0.9, 1.0, 0.2);
      isoBox(ctx, P, 3.8, 1.45, 2.23, 2.6, 0.9, 0.95, '#FFFBEB');
      isoBox(ctx, P, 3.8, 1.44, 2.45, 2.6, 0.92, 0.28, twin ? '#2563EB' : '#DC2626');
      isoRoofGable(ctx, P, 3.8, 1.45, 3.18, 2.6, 0.9, 0.26, 'x', '#334155', '#CBD5E1', 2);

      isoPine(ctx, P, 1.4, 3.6, 0, 2.4, 0.68, '#2D6A4F', true);
      isoPine(ctx, P, 8.4, 3.6, 0, 2.1, 0.6, '#2D6A4F', true);

      // Diff 3: Signal Semaphore
      const sigB = P.p(7.5, 3.4, 0);
      const sigT = P.p(7.5, 3.4, 2.35);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(sigB.x, sigB.y);
      ctx.lineTo(sigT.x, sigT.y);
      ctx.stroke();
      ctx.strokeStyle = twin ? '#10B981' : '#EF4444';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(sigT.x, sigT.y);
      ctx.lineTo(sigT.x + 15, twin ? sigT.y - 9 : sigT.y + 4);
      ctx.stroke();

      // Chalet Station House
      isoBox(ctx, P, 1.8, 4.4, 0, 4.1, 3.8, 0.14, '#CBD5E1');
      isoShadow(ctx, P, 2.1, 4.8, 0.14, 3.0, 2.7, 2.4);
      isoBox(ctx, P, 2.1, 4.8, 0.14, 3.0, 2.7, 1.7, '#F5E6CA');
      isoBox(ctx, P, 2.05, 4.75, 1.0, 3.1, 2.8, 0.22, '#78350F');
      isoRoofGable(ctx, P, 2.1, 4.8, 1.84, 3.0, 2.7, 1.15, 'y', '#475569', '#E6D2B5', 5);
      // Diff 6: Chalet Pennant
      isoFlag(ctx, P, 3.6, 5.9, 2.8, 0.72, twin ? '#EF4444' : '#FBBF24', time);
      // Diff 2: Station Clockface
      isoClock(ctx, P, 3.7, 7.52, 1.52, 0.36, 'left', twin ? 130 : 300, twin ? 120 : 60, '#B45309');
      isoDoor(ctx, P, 2.55, 7.5, 0.14, 0.72, 0.95, 'left', '#7C2D12');

      // Diff 4: Luggage crates on right platform (spaced far from clock and creek pine)
      isoBox(ctx, P, 5.1, 5.7, 0.14, 0.65, 0.55, 0.42, '#9A3412');
      if (!twin) {
        isoBox(ctx, P, 5.18, 5.78, 0.56, 0.48, 0.42, 0.32, '#EAB308');
      }

      // Diff 5: Snowy Creek Sapling front-right
      if (!twin) {
        isoPine(ctx, P, 8.1, 8.1, 0, 1.3, 0.46, '#1E6B52', true);
      } else {
        isoBox(ctx, P, 7.9, 7.9, 0, 0.55, 0.45, 0.25, '#94A3B8');
      }
    },
  }),

  // 4. Sunken Courtyard Fountain (Tier II · 7 diffs)
  makeWorld({
    id: 'sunken-courtyard',
    index: 4,
    title: 'Sunken Courtyard Fountain',
    tier: 'TIER II',
    tierLabel: 'Master Cartographer',
    subtitle: 'Limestone colonnade, turquoise fountain & citrus terrace',
    duration: 125,
    ox: 280,
    oy: 138,
    scale: 25.5,
    palette: {
      skyTop: '#7EC8E3',
      skyMid: '#CBEBF7',
      skyBot: '#FBF0D9',
      horizon: 'rgba(130, 145, 165, 0.18)',
      swatch: 'linear-gradient(90deg, #F59E0B, #06B6D4, #FDE68A)',
    },
    buildDiffs: (P) => [
      diffAnchor(P, 5.0, 5.0, 1.6, 25, 'w4-spout', 'Fountain Finial', 'Prop'),
      diffAnchor(P, 3.72, 2.21, 1.82, 24, 'w4-keystone', 'Arch Keystone', 'Color'),
      diffAnchor(P, 2.2, 5.6, 0.75, 25, 'w4-door', 'Pavilion Door', 'Color'),
      diffAnchor(P, 2.5, 8.0, 1.15, 25, 'w4-citrus', 'Citrus Fruits', 'Prop'),
      diffAnchor(P, 7.3, 7.8, 0.45, 25, 'w4-amphora', 'Terrace Amphora', 'Prop'),
      diffAnchor(P, 8.0, 4.6, 1.1, 27, 'w4-parasol', 'Sun Parasol', 'Color'),
      diffAnchor(P, 8.0, 2.8, 2.55, 25, 'w4-turret', 'Turret Shutters', 'Color'),
    ],
    draw(ctx, side, time, P) {
      const twin = side === 'twin';
      drawBackdrop(ctx, this.palette, time);

      isoPlinth(ctx, P, 9.6, 9.6, 1.1, {
        top: '#EFE2C8',
        earth1: '#D2BC95',
        earth2: '#8B7355',
      });

      isoWaterBasin(ctx, P, 3.4, 3.4, 3.2, 3.2, 0.52, time, {
        shallow: '#22D3EE',
        deep: '#0891B2',
        rim: '#E5D5B5',
      });

      // Back Colonnade Arcade
      isoBox(ctx, P, 1.0, 0.8, 0, 5.8, 1.4, 2.2, '#F3E5CA');
      for (let i = 0; i < 3; i++) {
        const ax = 1.4 + i * 1.8;
        isoDoor(ctx, P, ax, 2.2, 0, 1.05, 1.55, 'left', '#5D4E42', true);
        // Diff 2: center arch keystone
        const kp = P.p(ax + 0.52, 2.21, 1.82);
        ctx.fillStyle = i === 1 && twin ? '#1D4ED8' : '#D97706';
        ctx.fillRect(kp.x - 4.5, kp.y - 4.5, 9, 8);
      }
      isoRoofGable(ctx, P, 1.0, 0.8, 2.2, 5.8, 1.4, 0.72, 'x', '#C95B3C', '#E8D6B5', 4);

      // Corner Dovecote Turret (Diff 7: turret shutter)
      isoBox(ctx, P, 7.0, 0.8, 0, 2.0, 2.0, 3.2, '#EAD9B9');
      isoRoofPyramid(ctx, P, 7.0, 0.8, 3.2, 2.0, 2.0, 0.95, '#B45309', '#FDE047');
      isoWindow(ctx, P, 7.6, 2.8, 2.15, 0.75, 0.85, 'left', '#6B4423', '#BAE6FD', {
        shutterHex: twin ? '#7C3AED' : '#0F766E',
      });

      // Left Pavilion (Diff 3: arched door color)
      isoBox(ctx, P, 0.8, 3.5, 0, 1.4, 3.6, 2.15, '#EFE0C4');
      isoRoofGable(ctx, P, 0.8, 3.5, 2.15, 1.4, 3.6, 0.7, 'y', '#C95B3C', '#E8D6B5', 4);
      isoDoor(ctx, P, 2.2, 5.1, 0, 1.05, 1.45, 'right', twin ? '#059669' : '#1D4ED8', true);

      // Central Tiered Fountain (Diff 1: golden finial)
      isoCylinder(ctx, P, 5.0, 5.0, -0.2, 0.95, 0.65, '#E5D8BF', '#F8F2E4');
      isoCylinder(ctx, P, 5.0, 5.0, 0.45, 0.55, 0.75, '#DDD0B5', '#EFE7D4');
      const fTop = P.p(5.0, 5.0, 1.45);
      ctx.strokeStyle = 'rgba(224, 247, 250, 0.9)';
      ctx.lineWidth = 1.6;
      for (const dx of [-10, 10]) {
        ctx.beginPath();
        ctx.moveTo(fTop.x, fTop.y);
        ctx.quadraticCurveTo(fTop.x + dx * 0.7, fTop.y - 12, fTop.x + dx, fTop.y + 8);
        ctx.stroke();
      }
      if (!twin) {
        const sp = P.p(5.0, 5.0, 1.6);
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Diff 4: Citrus planter front-left corner
      isoBox(ctx, P, 2.1, 7.6, 0, 0.8, 0.8, 0.5, '#C2593F');
      isoTree(ctx, P, 2.5, 8.0, 0.5, 0.45, 0.52, '#3D8C40', twin ? null : '#F97316');

      // Diff 6: Sun Parasol
      isoUmbrella(ctx, P, 8.0, 4.6, 0, 0.88, twin ? '#0D9488' : '#EA580C', '#FFFDF7');

      // Diff 5: Courtyard stairs & amphora urn
      isoStairs(ctx, P, 5.4, 7.2, 0, 1.3, 1.4, 0.42, 3, 'y', '#DECBA7');
      if (!twin) {
        isoCylinder(ctx, P, 7.3, 7.8, 0, 0.26, 0.65, '#C2623D', '#E68A5C');
      }
    },
  }),

  // 5. Rooftop Glass Conservatory (Tier II · 7 diffs)
  makeWorld({
    id: 'glass-conservatory',
    index: 5,
    title: 'Rooftop Glass Conservatory',
    tier: 'TIER II',
    tierLabel: 'Master Cartographer',
    subtitle: 'Victorian iron-glass dome, potted orchids & rooftop terrace',
    duration: 125,
    ox: 280,
    oy: 140,
    scale: 25.5,
    palette: {
      skyTop: '#95CBEB',
      skyMid: '#D8EEFA',
      skyBot: '#F7ECD8',
      horizon: 'rgba(110, 130, 160, 0.2)',
      swatch: 'linear-gradient(90deg, #34D399, #38BDF8, #B45309)',
    },
    buildDiffs: (P) => [
      diffAnchor(P, 4.4, 4.2, 3.65, 25, 'w5-cupola', 'Dome Finial', 'Prop'),
      diffAnchor(P, 2.32, 6.0, 0.85, 28, 'w5-skylight', 'Glasshouse Pane', 'Color'),
      diffAnchor(P, 7.7, 2.2, 3.25, 25, 'w5-vane', 'Weathervane', 'Geometry'),
      diffAnchor(P, 4.4, 6.2, 0.35, 25, 'w5-orchids', 'Orchid Box', 'Prop'),
      diffAnchor(P, 1.95, 7.6, 0.65, 25, 'w5-wateringcan', 'Watering Can', 'Prop'),
      diffAnchor(P, 7.2, 6.8, -0.05, 26, 'w5-lotus', 'Koi Pond Lotus', 'Prop'),
      diffAnchor(P, 8.6, 5.2, 0.8, 25, 'w5-lantern', 'Terrace Lantern', 'Color'),
    ],
    draw(ctx, side, time, P) {
      const twin = side === 'twin';
      drawBackdrop(ctx, this.palette, time);

      isoPlinth(ctx, P, 9.6, 9.6, 1.1, {
        top: '#D8C7B2',
        earth1: '#A8644B',
        earth2: '#6B3F31',
      });

      isoBox(ctx, P, 0.5, 0.5, 0, 8.6, 8.6, 0.12, '#E5D8C5');

      // Caretaker Brick Shed
      isoBox(ctx, P, 6.8, 1.2, 0.12, 1.9, 2.0, 1.65, '#B45D44', { courses: 4 });
      isoRoofGable(ctx, P, 6.8, 1.2, 1.77, 1.9, 2.0, 0.72, 'x', '#475569', '#D6C4B0', 3);
      // Diff 3: Weathervane
      const vb = P.p(7.7, 2.2, 2.48);
      const vt = P.p(7.7, 2.2, 3.25);
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(vb.x, vb.y);
      ctx.lineTo(vt.x, vt.y);
      ctx.stroke();
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      if (twin) {
        ctx.moveTo(vt.x - 10, vt.y + 4);
        ctx.lineTo(vt.x + 10, vt.y - 4);
      } else {
        ctx.moveTo(vt.x - 11, vt.y);
        ctx.lineTo(vt.x + 11, vt.y);
      }
      ctx.stroke();

      // Conservatory Base
      isoBox(ctx, P, 1.4, 2.8, 0.12, 5.8, 3.2, 1.4, '#ECE4D4');
      // Diff 2: Left wing glass pane amber vs aqua
      isoWindow(ctx, P, 1.65, 6.0, 0.35, 1.35, 1.0, 'left', '#1E3A34', twin ? '#FDE68A' : '#A5F3FC');
      isoWindow(ctx, P, 5.5, 6.0, 0.35, 1.35, 1.0, 'left', '#1E3A34', '#A5F3FC');

      // Diff 4: Orchid box under center arch
      isoDoor(ctx, P, 3.9, 6.0, 0.12, 0.95, 1.22, 'left', '#0F766E', true);
      if (!twin) {
        isoBox(ctx, P, 3.9, 6.05, 0.12, 0.95, 0.35, 0.25, '#9A3412');
        for (let i = 0; i < 3; i++) {
          const op = P.p(4.08 + i * 0.3, 6.22, 0.45);
          ctx.fillStyle = '#EC4899';
          ctx.beginPath();
          ctx.arc(op.x, op.y, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Diff 1: Main Glass Dome cupola finial
      isoDome(ctx, P, 4.4, 4.2, 1.65, 1.7, 2.0, '#7DD3FC', 7, twin ? null : '#F59E0B');

      isoTree(ctx, P, 1.2, 5.6, 0.12, 0.65, 0.56, '#22C55E');

      // Diff 5: Garden Bench & Brass Watering Can
      isoBox(ctx, P, 1.2, 7.6, 0.12, 1.4, 0.55, 0.38, '#78350F');
      if (!twin) {
        isoCylinder(ctx, P, 1.95, 7.6, 0.5, 0.16, 0.28, '#D97706', '#FDE047');
      }

      // Diff 6: Koi Reflection Trough lotus flower
      isoWaterBasin(ctx, P, 6.0, 6.0, 2.4, 2.1, 0.32, time, {
        shallow: '#34D399',
        deep: '#0F766E',
        rim: '#CBD5E1',
      });
      if (!twin) {
        const lp = P.p(7.2, 6.8, -0.1);
        ctx.fillStyle = '#16A34A';
        ctx.beginPath();
        ctx.ellipse(lp.x, lp.y, 8, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F472B6';
        ctx.beginPath();
        ctx.arc(lp.x, lp.y - 2, 3.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Diff 7: Terrace Lantern along right wall (well separated from Koi lotus)
      isoLantern(ctx, P, 8.6, 5.2, 0.12, 0.85, twin ? '#FB7185' : '#FDE047', time);
    },
  }),

  // 6. Clockwork Belltower Plaza (Tier II · 7 diffs)
  makeWorld({
    id: 'clockwork-plaza',
    index: 6,
    title: 'Clockwork Belltower Plaza',
    tier: 'TIER II',
    tierLabel: 'Master Cartographer',
    subtitle: 'Grand cobblestone square, brass clockface & belfry spire',
    duration: 125,
    ox: 280,
    oy: 145,
    scale: 24.5,
    palette: {
      skyTop: '#8FBCE0',
      skyMid: '#DCEAF7',
      skyBot: '#F7E7CE',
      horizon: 'rgba(105, 120, 150, 0.2)',
      swatch: 'linear-gradient(90deg, #D97706, #1E3A8A, #E11D48)',
    },
    buildDiffs: (P) => [
      diffAnchor(P, 4.8, 3.82, 2.55, 25, 'w6-clock', 'Clock Hands', 'Geometry'),
      diffAnchor(P, 4.8, 3.2, 4.65, 24, 'w6-bell', 'Belfry Bell', 'Prop'),
      diffAnchor(P, 1.85, 7.6, 1.15, 27, 'w6-awning', 'Bakery Awning', 'Color'),
      diffAnchor(P, 3.9, 8.4, 0.9, 27, 'w6-parasol', 'Café Parasol', 'Color'),
      diffAnchor(P, 6.8, 6.0, 1.8, 25, 'w6-shutters', 'Guild Shutters', 'Color'),
      diffAnchor(P, 4.6, 6.5, 0.85, 24, 'w6-lamp', 'Plaza Lamp', 'Prop'),
      diffAnchor(P, 7.9, 8.35, 1.5, 25, 'w6-kiosk', 'Kiosk Pennant', 'Prop'),
    ],
    draw(ctx, side, time, P) {
      const twin = side === 'twin';
      drawBackdrop(ctx, this.palette, time);

      isoPlinth(ctx, P, 9.6, 9.6, 1.1, {
        top: '#CFC7B8',
        earth1: '#9E9382',
        earth2: '#635B50',
      });

      isoBox(ctx, P, 3.1, 4.4, 0, 3.5, 4.2, 0.06, '#DDD5C4');

      // Grand Sandstone Belltower (taller so clock & belfry bell are >60px apart!)
      isoShadow(ctx, P, 3.6, 1.6, 0, 2.4, 2.2, 5.2);
      isoBox(ctx, P, 3.6, 1.6, 0, 2.4, 2.2, 4.1, '#EBD8B7', { courses: 6 });
      // Belfry columns
      isoBox(ctx, P, 3.7, 1.7, 4.1, 0.3, 0.3, 1.0, '#D8C29D');
      isoBox(ctx, P, 5.6, 1.7, 4.1, 0.3, 0.3, 1.0, '#D8C29D');
      isoBox(ctx, P, 3.7, 3.4, 4.1, 0.3, 0.3, 1.0, '#D8C29D');
      isoBox(ctx, P, 5.6, 3.4, 4.1, 0.3, 0.3, 1.0, '#D8C29D');
      // Diff 2: Bronze bell clearly visible in front belfry arch
      if (!twin) {
        isoCylinder(ctx, P, 4.8, 3.15, 4.28, 0.34, 0.56, '#B45309', '#F59E0B');
      }
      isoRoofPyramid(ctx, P, 3.55, 1.55, 5.1, 2.5, 2.3, 1.3, '#0F766E', '#FDE047');

      // Diff 1: Giant Brass Clockface lower at z=2.55
      isoClock(ctx, P, 4.8, 3.82, 2.55, 0.54, 'left', twin ? 65 : 300, twin ? 210 : 60, '#D97706');
      isoDoor(ctx, P, 4.4, 3.8, 0, 0.85, 1.2, 'left', '#7C2D12', true);

      // Diff 3: Left Bakery Awning
      isoBox(ctx, P, 0.8, 4.6, 0, 2.2, 2.9, 2.25, '#F5E7CE');
      isoRoofGable(ctx, P, 0.8, 4.6, 2.25, 2.2, 2.9, 0.85, 'y', '#B45309', '#E5D3B3', 4);
      isoAwning(
        ctx, P, 1.0, 7.5, 1.1, 1.75, 0.65, 0.42, 'left',
        twin ? '#059669' : '#DC2626',
        '#FFFDF5',
        4
      );

      // Diff 4: Café sidewalk parasol in front-center plaza
      isoUmbrella(ctx, P, 3.9, 8.4, 0, 0.72, twin ? '#1D4ED8' : '#E11D48', '#FFFBEB');

      // Diff 5: Right Guildhall upper shutters
      isoBox(ctx, P, 6.8, 4.2, 0, 2.2, 3.0, 2.45, '#EFE2C9');
      isoRoofGable(ctx, P, 6.8, 4.2, 2.45, 2.2, 3.0, 0.9, 'x', '#334155', '#E5D3B3', 4);
      isoWindow(ctx, P, 6.8, 5.6, 1.45, 0.82, 0.78, 'right', '#475569', '#DBEAFE', {
        shutterHex: twin ? '#C2410C' : '#047857',
      });

      // Diff 6: Plaza Streetlamp Globe
      if (!twin) {
        isoLantern(ctx, P, 4.6, 6.5, 0, 1.05, '#FDE047', time);
      } else {
        const b = P.p(4.6, 6.5, 0);
        const t = P.p(4.6, 6.5, 0.95);
        ctx.strokeStyle = '#31394D';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(b.x, b.y);
        ctx.lineTo(t.x, t.y);
        ctx.stroke();
      }

      // Diff 7: Newsstand Kiosk pennant
      isoBox(ctx, P, 7.4, 7.9, 0, 1.0, 0.9, 0.95, '#0F766E');
      isoRoofPyramid(ctx, P, 7.4, 7.9, 0.95, 1.0, 0.9, 0.45, '#F59E0B');
      if (!twin) {
        isoFlag(ctx, P, 7.9, 8.35, 1.4, 0.55, '#EF4444', time);
      }
    },
  }),
];
