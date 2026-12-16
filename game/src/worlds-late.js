import {
  createProjector,
  diffAnchor,
  drawBackdrop,
  isoAwning,
  isoBoat,
  isoBollard,
  isoBox,
  isoCylinder,
  isoDome,
  isoFlag,
  isoLantern,
  isoPalm,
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
  isoWindow,
  isoDoor,
  poly,
} from './iso-engine.js';

function makeWorld(cfg) {
  const P = createProjector(cfg.ox, cfg.oy, cfg.scale);
  return {
    ...cfg,
    P,
    diffs: cfg.buildDiffs(P),
  };
}

export const LATE_WORLDS = [
  // 7. Mediterranean Harbor Market (Tier III · 7 diffs)
  makeWorld({
    id: 'med-harbor',
    index: 7,
    title: 'Mediterranean Harbor Market',
    tier: 'TIER III',
    tierLabel: 'Sunlit Horizon Inspector',
    subtitle: 'Cliffside stucco domes, striped stalls & harbor felucca',
    duration: 130,
    ox: 280,
    oy: 138,
    scale: 25.5,
    palette: {
      skyTop: '#6EC1E4',
      skyMid: '#C7EAFA',
      skyBot: '#FAECD4',
      horizon: 'rgba(105, 138, 175, 0.22)',
      swatch: 'linear-gradient(90deg, #0284C7, #F59E0B, #E11D48)',
    },
    buildDiffs: (P) => [
      diffAnchor(P, 2.3, 2.3, 3.25, 32, 'w7-dome', 'Villa Dome', 'Color'),
      diffAnchor(P, 6.2, 4.3, 1.25, 28, 'w7-awning', 'Market Canopy', 'Color'),
      diffAnchor(P, 7.8, 7.9, 0.75, 30, 'w7-sail', 'Felucca Sail', 'Color'),
      diffAnchor(P, 2.4, 6.6, 1.0, 26, 'w7-balcony', 'Villa Flowerbox', 'Prop'),
      diffAnchor(P, 4.2, 6.5, 0.5, 25, 'w7-crates', 'Citrus Basket', 'Prop'),
      diffAnchor(P, 8.45, 4.05, 1.5, 25, 'w7-beacon', 'Seawall Beacon', 'Color'),
      diffAnchor(P, 3.4, 8.4, 0.35, 25, 'w7-amphora', 'Wine Amphora', 'Prop'),
    ],
    draw(ctx, side, time, P) {
      const twin = side === 'twin';
      drawBackdrop(ctx, this.palette, time);

      isoPlinth(ctx, P, 9.6, 9.6, 1.1, {
        top: '#EFE4CE',
        earth1: '#D0B48A',
        earth2: '#8C6E4E',
      });

      isoWaterBasin(ctx, P, 5.4, 5.2, 3.9, 4.1, 0.65, time, {
        shallow: '#22D3EE',
        deep: '#0369A1',
        rim: '#DFD2B9',
      });

      isoBox(ctx, P, 0.6, 0.6, 0, 8.2, 3.8, 0.45, '#E7DAC0');
      isoStairs(ctx, P, 4.0, 4.4, 0, 1.4, 0.9, 0.45, 3, 'y', '#D8C7A6');

      // Diff 1: Cliffside Villa Dome
      isoShadow(ctx, P, 1.0, 1.0, 0.45, 2.6, 2.6, 2.9);
      isoBox(ctx, P, 1.0, 1.0, 0.45, 2.6, 2.6, 2.15, '#FFF8EB');
      isoDome(ctx, P, 2.3, 2.3, 2.6, 1.05, 1.2, twin ? '#0284C7' : '#D95D39', 6, '#FDE047');

      // Diff 4: Villa Flowerbox
      isoBox(ctx, P, 1.0, 4.2, 0, 2.3, 2.4, 1.9, '#FCEFD8');
      isoRoofGable(ctx, P, 1.0, 4.2, 1.9, 2.3, 2.4, 0.72, 'x', '#C95B3C', '#EFE0C4', 4);
      isoWindow(ctx, P, 2.0, 6.6, 0.85, 0.85, 0.75, 'left', '#7C4A2D', '#BAE6FD', {
        shutterHex: '#0F766E',
        flowerBox: !twin,
        flowerColor: '#F43F5E',
      });

      // Diff 2: Market Canopy
      isoBox(ctx, P, 5.4, 2.6, 0.45, 1.7, 1.4, 0.65, '#B45309');
      isoAwning(
        ctx, P, 5.3, 4.0, 1.1, 1.9, 0.72, 0.45, 'left',
        twin ? '#E11D48' : '#F59E0B',
        '#FFFDF5',
        4
      );

      // Diff 5: Harbor Citrus Basket (spaced far from felucca sail)
      isoBox(ctx, P, 3.85, 6.2, 0, 0.7, 0.65, 0.48, '#A16207');
      if (!twin) {
        isoCylinder(ctx, P, 4.2, 6.52, 0.48, 0.25, 0.22, '#FACC15', '#FDE047');
      }

      // Diff 6: Seawall Beacon
      isoBox(ctx, P, 8.0, 3.6, 0.45, 0.9, 0.9, 0.55, '#CBD5E1');
      isoLantern(ctx, P, 8.45, 4.05, 1.0, 0.62, twin ? '#22D3EE' : '#FBBF24', time);

      // Diff 3: Felucca Lateen Sail
      isoBoat(ctx, P, 7.8, 7.9, -0.25, 1.85, 'x', '#7C2D12', twin ? '#EA580C' : '#FFFBEB', time);

      // Diff 7: Quayside Wine Amphora
      isoTree(ctx, P, 1.4, 8.0, 0, 0.85, 0.72, '#3F8F47');
      if (!twin) {
        isoCylinder(ctx, P, 3.4, 8.4, 0, 0.25, 0.58, '#C2593F', '#E68A5C');
      }
      isoSeagull(ctx, 430, 72 + Math.sin(time * 1.4) * 4, 0.92);
    },
  }),

  // 8. Desert Oasis Observatory (Tier III · 7 diffs)
  makeWorld({
    id: 'desert-observatory',
    index: 8,
    title: 'Desert Oasis Observatory',
    tier: 'TIER III',
    tierLabel: 'Sunlit Horizon Inspector',
    subtitle: 'Sandstone citadel, brass telescope dome & cerulean oasis',
    duration: 130,
    ox: 280,
    oy: 138,
    scale: 25.5,
    palette: {
      skyTop: '#64B5E5',
      skyMid: '#BDE2F4',
      skyBot: '#FCE2B8',
      horizon: 'rgba(195, 145, 95, 0.24)',
      swatch: 'linear-gradient(90deg, #F59E0B, #0EA5E9, #B45309)',
    },
    buildDiffs: (P) => [
      diffAnchor(P, 5.1, 2.8, 3.6, 26, 'w8-telescope', 'Brass Telescope', 'Geometry'),
      diffAnchor(P, 5.9, 7.2, -0.1, 26, 'w8-oasis', 'Oasis Lotus', 'Prop'),
      diffAnchor(P, 2.3, 7.2, 0.75, 25, 'w8-astrolabe', 'Brass Astrolabe', 'Prop'),
      diffAnchor(P, 7.6, 3.6, 1.25, 28, 'w8-carpet', 'Woven Canopy', 'Color'),
      diffAnchor(P, 2.4, 3.6, 3.0, 25, 'w8-banner', 'Turret Pennant', 'Prop'),
      diffAnchor(P, 1.3, 4.3, 0.45, 25, 'w8-jars', 'Water Jar', 'Prop'),
      diffAnchor(P, 8.6, 6.2, 1.45, 28, 'w8-palm', 'Date Palm', 'Color'),
    ],
    draw(ctx, side, time, P) {
      const twin = side === 'twin';
      drawBackdrop(ctx, this.palette, time);

      isoPlinth(ctx, P, 9.6, 9.6, 1.1, {
        top: '#EBD09E',
        earth1: '#C99B63',
        earth2: '#8B5E34',
      });

      isoWaterBasin(ctx, P, 4.9, 5.2, 4.1, 3.8, 0.55, time, {
        shallow: '#38BDF8',
        deep: '#0284C7',
        rim: '#DEC18E',
      });

      isoShadow(ctx, P, 2.4, 1.3, 0, 4.2, 2.8, 3.4);
      isoBox(ctx, P, 2.4, 1.3, 0, 4.2, 2.8, 2.15, '#E7C896', { courses: 4 });
      isoBox(ctx, P, 2.25, 1.15, 2.15, 4.5, 3.1, 0.28, '#D7B279');

      // Diff 1: Observatory Dome & Brass Telescope
      isoDome(ctx, P, 4.5, 2.65, 2.43, 1.32, 1.4, '#B45309', 6, '#FDE047');
      const tb = P.p(4.6, 2.75, 3.3);
      const tt = twin ? P.p(5.45, 3.05, 4.1) : P.p(5.7, 2.7, 3.55);
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 4.8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tb.x, tb.y);
      ctx.lineTo(tt.x, tt.y);
      ctx.stroke();

      // Diff 5: Citadel Turret Pennant (front-left roof corner, far from telescope)
      if (!twin) {
        isoFlag(ctx, P, 2.4, 3.6, 2.43, 0.88, '#0D9488', time);
      }

      // Diff 6: Water jar beside left wall (spaced from astrolabe & pennant)
      isoCylinder(ctx, P, 1.3, 3.4, 0, 0.25, 0.55, '#C2593F', '#E68A5C');
      if (!twin) {
        isoCylinder(ctx, P, 1.3, 4.3, 0, 0.28, 0.72, '#B45309', '#F59E0B');
      }

      // Diff 4: Bazaar Woven Canopy
      isoBox(ctx, P, 6.9, 1.8, 0, 1.8, 1.8, 1.5, '#E4C28E');
      isoAwning(
        ctx, P, 6.8, 3.6, 0.95, 1.9, 0.75, 0.48, 'left',
        twin ? '#3730A3' : '#DC2626',
        '#FDE047',
        4
      );

      // Diff 3: Brass Astrolabe Plinth front-left
      isoBox(ctx, P, 1.9, 6.8, 0, 0.85, 0.85, 0.55, '#D7B279');
      if (!twin) {
        const ap = P.p(2.32, 7.22, 0.92);
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(ap.x, ap.y, 9, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(ap.x, ap.y, 9, 3.8, 0.4, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Diff 2: Oasis Lotus (center-left of pool, far from right palm!)
      if (!twin) {
        const op = P.p(5.9, 7.2, -0.15);
        ctx.fillStyle = '#15803D';
        ctx.beginPath();
        ctx.ellipse(op.x, op.y, 10, 5.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F43F5E';
        ctx.beginPath();
        ctx.arc(op.x, op.y - 3, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Diff 7: Date Palm frond color
      isoPalm(ctx, P, 1.2, 8.5, 0, 1.9, '#78350F', '#16A34A');
      isoPalm(ctx, P, 8.6, 6.2, 0, 1.8, '#78350F', twin ? '#D97706' : '#16A34A');
    },
  }),

  // 9. Autumn Pagoda Garden (Tier III · 7 diffs)
  makeWorld({
    id: 'autumn-pagoda',
    index: 9,
    title: 'Autumn Pagoda Garden',
    tier: 'TIER III',
    tierLabel: 'Sunlit Horizon Inspector',
    subtitle: 'Three-tier vermilion pagoda, koi bridge & maple court',
    duration: 130,
    ox: 280,
    oy: 142,
    scale: 25,
    palette: {
      skyTop: '#9EC5E0',
      skyMid: '#E6E2DC',
      skyBot: '#FCE2C4',
      horizon: 'rgba(145, 110, 100, 0.2)',
      swatch: 'linear-gradient(90deg, #DC2626, #F97316, #0D9488)',
    },
    buildDiffs: (P) => [
      diffAnchor(P, 4.6, 2.6, 4.75, 25, 'w9-spire', 'Pagoda Spire', 'Prop'),
      diffAnchor(P, 3.5, 3.75, 2.0, 25, 'w9-lantern', 'Eaves Lantern', 'Color'),
      diffAnchor(P, 5.4, 5.9, 0.85, 25, 'w9-bridge', 'Bridge Lantern', 'Prop'),
      diffAnchor(P, 1.6, 5.3, 1.4, 30, 'w9-maple', 'Maple Canopy', 'Color'),
      diffAnchor(P, 8.1, 8.0, 0.45, 25, 'w9-rock', 'Zen Lantern', 'Prop'),
      diffAnchor(P, 7.6, 3.8, 0.8, 26, 'w9-shoji', 'Shoji Screen', 'Color'),
      diffAnchor(P, 3.1, 8.3, 1.25, 25, 'w9-torii', 'Torii Plaque', 'Prop'),
    ],
    draw(ctx, side, time, P) {
      const twin = side === 'twin';
      drawBackdrop(ctx, this.palette, time);

      isoPlinth(ctx, P, 9.6, 9.6, 1.1, {
        top: '#B5BA78',
        earth1: '#8E795E',
        earth2: '#574939',
      });

      isoWaterBasin(ctx, P, 4.1, 4.9, 3.2, 3.8, 0.52, time, {
        shallow: '#2DD4BF',
        deep: '#0F766E',
        rim: '#CBD5E1',
      });

      // Pagoda (Diff 1: golden spire)
      isoShadow(ctx, P, 3.3, 1.3, 0, 2.6, 2.6, 4.4);
      isoBox(ctx, P, 3.3, 1.3, 0, 2.6, 2.6, 1.25, '#B91C1C');
      isoRoofPyramid(ctx, P, 3.1, 1.1, 1.25, 3.0, 3.0, 0.65, '#334155');
      isoBox(ctx, P, 3.65, 1.65, 1.65, 1.9, 1.9, 1.0, '#DC2626');
      isoRoofPyramid(ctx, P, 3.45, 1.45, 2.65, 2.3, 2.3, 0.6, '#334155');
      isoBox(ctx, P, 3.95, 1.95, 3.0, 1.3, 1.3, 0.85, '#EF4444');
      isoRoofPyramid(ctx, P, 3.75, 1.75, 3.85, 1.7, 1.7, 0.72, '#1E293B', twin ? null : '#FBBF24');

      // Diff 2: Eaves Lantern
      isoLantern(ctx, P, 3.5, 3.75, 1.45, 0.55, twin ? '#34D399' : '#FDE047', time);

      // Diff 6: Pavilion Shoji Screen
      isoBox(ctx, P, 6.8, 1.6, 0, 2.0, 2.2, 1.45, '#F2E5CD');
      isoRoofPyramid(ctx, P, 6.8, 1.6, 1.45, 2.0, 2.2, 0.82, '#475569');
      isoWindow(ctx, P, 7.1, 3.8, 0.35, 1.1, 0.9, 'left', '#5C3A21', twin ? '#0F766E' : '#FDE68A');

      // Diff 4: Autumn Maple Tree
      isoTree(ctx, P, 1.6, 5.3, 0, 0.95, 0.86, twin ? '#EAB308' : '#EA580C');

      // Diff 3: Koi Bridge post lantern
      isoBox(ctx, P, 4.0, 5.7, 0.25, 3.4, 1.1, 0.28, '#9A3412');
      if (!twin) {
        isoLantern(ctx, P, 5.4, 5.9, 0.53, 0.45, '#FDE047', time);
      }

      // Diff 5: Zen Garden Stone Lantern (bottom-right corner)
      isoBox(ctx, P, 7.5, 7.2, 0, 1.6, 1.6, 0.08, '#E2E8F0');
      if (!twin) {
        isoBox(ctx, P, 7.85, 7.75, 0.08, 0.48, 0.48, 0.55, '#64748B');
        isoRoofPyramid(ctx, P, 7.78, 7.68, 0.63, 0.62, 0.62, 0.28, '#475569');
      }

      // Diff 7: Front Torii Gate Plaque
      isoBox(ctx, P, 2.3, 8.15, 0, 0.24, 0.24, 1.5, '#DC2626');
      isoBox(ctx, P, 3.6, 8.15, 0, 0.24, 0.24, 1.5, '#DC2626');
      isoBox(ctx, P, 2.05, 8.1, 1.4, 2.05, 0.34, 0.22, '#B91C1C');
      if (!twin) {
        isoBox(ctx, P, 2.9, 8.08, 1.12, 0.36, 0.38, 0.34, '#F59E0B');
      }
    },
  }),

  // 10. Venetian Book Quay (Tier IV · 8 diffs)
  makeWorld({
    id: 'venetian-quay',
    index: 10,
    title: 'Venetian Book Quay',
    tier: 'TIER IV',
    tierLabel: 'Master Guild Architect',
    subtitle: 'Canal palazzi, striped palina poles & folio bookshop',
    duration: 135,
    ox: 280,
    oy: 142,
    scale: 25,
    palette: {
      skyTop: '#7EC4E8',
      skyMid: '#D4EEFB',
      skyBot: '#F7E7CE',
      horizon: 'rgba(110, 130, 165, 0.22)',
      swatch: 'linear-gradient(90deg, #0EA5E9, #E11D48, #F59E0B)',
    },
    buildDiffs: (P) => [
      diffAnchor(P, 5.1, 7.5, 0.1, 28, 'w10-gondola', 'Gondola Canopy', 'Prop'),
      diffAnchor(P, 2.0, 5.8, 1.1, 27, 'w10-awning', 'Bookshop Awning', 'Color'),
      diffAnchor(P, 2.9, 7.6, 0.55, 25, 'w10-bookcart', 'Folio Stack', 'Prop'),
      diffAnchor(P, 5.0, 4.1, 1.15, 25, 'w10-lamp', 'Bridge Lantern', 'Color'),
      diffAnchor(P, 7.4, 3.7, 1.65, 25, 'w10-shutter', 'Palazzo Shutters', 'Color'),
      diffAnchor(P, 2.1, 2.1, 4.75, 25, 'w10-finial', 'Campanile Cross', 'Prop'),
      diffAnchor(P, 6.6, 4.7, 0.35, 24, 'w10-pole', 'Palina Pole', 'Color'),
      diffAnchor(P, 8.2, 8.2, 0.9, 27, 'w10-parasol', 'Quay Parasol', 'Prop'),
    ],
    draw(ctx, side, time, P) {
      const twin = side === 'twin';
      drawBackdrop(ctx, this.palette, time);

      isoPlinth(ctx, P, 9.6, 9.6, 1.1, {
        top: '#E6DBC5',
        earth1: '#B89D7D',
        earth2: '#755F4A',
      });

      isoWaterBasin(ctx, P, 3.8, 0.4, 2.3, 8.8, 0.62, time, {
        shallow: '#38BDF8',
        deep: '#0369A1',
        rim: '#D6CCBA',
      });

      // Diff 6: Campanile Finial
      isoBox(ctx, P, 1.2, 1.2, 0, 1.8, 1.8, 3.4, '#C86D51', { courses: 6 });
      isoRoofPyramid(ctx, P, 1.2, 1.2, 3.4, 1.8, 1.8, 1.15, '#E2E8F0', twin ? null : '#F59E0B');

      // Diff 2: Left Folio Bookshop Awning
      isoBox(ctx, P, 0.9, 3.5, 0, 2.4, 2.1, 2.2, '#F7E7C6');
      isoRoofGable(ctx, P, 0.9, 3.5, 2.2, 2.4, 2.1, 0.8, 'x', '#B45309', '#EAD5B3', 4);
      isoAwning(
        ctx, P, 1.1, 5.6, 1.05, 1.9, 0.65, 0.42, 'left',
        twin ? '#9F1239' : '#047857',
        '#FFFDF5',
        4
      );

      // Diff 3: Outdoor Folio Stack
      isoBox(ctx, P, 2.5, 7.2, 0, 1.0, 0.75, 0.42, '#78350F');
      if (!twin) {
        isoBox(ctx, P, 2.7, 7.35, 0.42, 0.45, 0.42, 0.32, '#DC2626');
        isoBox(ctx, P, 2.75, 7.4, 0.74, 0.36, 0.32, 0.22, '#F59E0B');
      }

      // Diff 5: Right Canal Palazzo Shutters
      isoBox(ctx, P, 6.5, 1.2, 0, 2.4, 2.5, 2.65, '#F5D0A9');
      isoRoofGable(ctx, P, 6.5, 1.2, 2.65, 2.4, 2.5, 0.78, 'y', '#C2593F', '#E8C094', 4);
      isoWindow(ctx, P, 7.0, 3.7, 1.35, 0.78, 0.82, 'left', '#5C3A21', '#BAE6FD', {
        shutterHex: twin ? '#D97706' : '#0284C7',
      });

      // Diff 4: Arched Footbridge Lantern
      isoBox(ctx, P, 3.5, 3.9, 0.32, 2.9, 1.2, 0.32, '#E2E8F0');
      isoLantern(ctx, P, 5.0, 4.1, 0.64, 0.72, twin ? '#22D3EE' : '#FDE047', time);

      // Diff 7: Mooring Palina Pole (placed cleanly between bridge and parasol)
      isoBollard(ctx, P, 6.6, 4.7, 0, twin ? '#1D4ED8' : '#DC2626', '#FFFBEB');

      // Diff 1: Gondola Canopy
      isoBoat(ctx, P, 5.1, 7.5, -0.22, 1.85, 'y', '#1E293B', null, time, {
        cabinHex: twin ? null : '#991B1B',
      });

      // Diff 8: Quayside Espresso Parasol
      isoBox(ctx, P, 6.7, 6.0, 0, 2.3, 2.9, 0.12, '#DFD4BE');
      if (!twin) {
        isoUmbrella(ctx, P, 8.2, 8.2, 0.12, 0.82, '#0F766E', '#FFFDF7');
      } else {
        isoBox(ctx, P, 7.9, 7.9, 0.12, 0.6, 0.6, 0.35, '#9A3412');
      }
    },
  }),

  // 11. Winter Mountain Chalet (Tier IV · 8 diffs)
  makeWorld({
    id: 'winter-chalet',
    index: 11,
    title: 'Winter Mountain Chalet',
    tier: 'TIER IV',
    tierLabel: 'Master Guild Architect',
    subtitle: 'Timber ski lodge, frozen skating pond & snow pines',
    duration: 135,
    ox: 280,
    oy: 142,
    scale: 25,
    palette: {
      skyTop: '#7BA9D1',
      skyMid: '#CBE0F2',
      skyBot: '#F7EFE8',
      horizon: 'rgba(130, 150, 185, 0.25)',
      swatch: 'linear-gradient(90deg, #E2E8F0, #38BDF8, #DC2626)',
    },
    buildDiffs: (P) => [
      diffAnchor(P, 5.4, 2.75, 3.85, 25, 'w11-chimney', 'Chimney Cap', 'Prop'),
      diffAnchor(P, 4.45, 5.52, 2.28, 25, 'w11-wreath', 'Gable Wreath', 'Prop'),
      diffAnchor(P, 7.3, 7.0, 0.05, 25, 'w11-sled', 'Pond Sled', 'Prop'),
      diffAnchor(P, 2.0, 7.2, 0.4, 26, 'w11-sleigh', 'Porch Sleigh', 'Color'),
      diffAnchor(P, 4.9, 8.2, 0.72, 25, 'w11-snowman', 'Snowman Scarf', 'Color'),
      diffAnchor(P, 7.6, 4.0, 0.6, 25, 'w11-skis', 'Ski Rack', 'Prop'),
      diffAnchor(P, 1.85, 5.2, 0.75, 25, 'w11-lantern', 'Porch Lantern', 'Color'),
      diffAnchor(P, 1.4, 2.5, 3.05, 25, 'w11-star', 'Pine Star', 'Prop'),
    ],
    draw(ctx, side, time, P) {
      const twin = side === 'twin';
      drawBackdrop(ctx, this.palette, time);

      isoPlinth(ctx, P, 9.6, 9.6, 1.1, {
        top: '#F1F5F9',
        earth1: '#94A3B8',
        earth2: '#475569',
      });

      isoWaterBasin(ctx, P, 5.5, 5.3, 3.5, 3.6, 0.28, time, {
        shallow: '#BAE6FD',
        deep: '#7DD3FC',
        rim: '#E2E8F0',
      });

      // Diff 8: Tall Snow Pine Star Topper
      isoPine(ctx, P, 1.4, 2.5, 0, 2.75, 0.78, '#1E6B52', true);
      if (!twin) {
        const sp = P.p(1.4, 2.5, 3.05);
        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Main Timber Chalet
      isoShadow(ctx, P, 2.8, 2.4, 0, 3.3, 3.1, 3.1);
      isoBox(ctx, P, 2.8, 2.4, 0, 3.3, 3.1, 2.05, '#9A5B32', { courses: 4 });
      isoRoofGable(ctx, P, 2.8, 2.4, 2.05, 3.3, 3.1, 1.25, 'y', '#E2E8F0', '#B87442', 4);
      // Diff 1: Chimney placed on right slope (far from left pine!)
      isoBox(ctx, P, 5.15, 2.55, 2.9, 0.52, 0.52, 0.95, '#64748B');
      if (!twin) {
        isoBox(ctx, P, 5.08, 2.48, 3.85, 0.66, 0.66, 0.16, '#D97706');
      }

      // Diff 2: Gable Wreath
      if (!twin) {
        const wp = P.p(4.45, 5.52, 2.28);
        ctx.strokeStyle = '#15803D';
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.arc(wp.x, wp.y, 7.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#EF4444';
        ctx.beginPath();
        ctx.arc(wp.x, wp.y + 7, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Diff 7: Porch Lantern on left side of front porch
      isoDoor(ctx, P, 4.1, 5.5, 0, 0.78, 1.15, 'left', '#451A03');
      isoWindow(ctx, P, 4.95, 5.5, 0.65, 0.72, 0.7, 'left', '#451A03', '#FDE68A');
      isoLantern(ctx, P, 1.85, 5.2, 0, 0.95, twin ? '#22D3EE' : '#FBBF24', time);

      // Diff 6: Right Ski Shed Rack
      isoBox(ctx, P, 6.8, 2.2, 0, 1.8, 1.8, 1.35, '#A6683C');
      isoRoofGable(ctx, P, 6.8, 2.2, 1.35, 1.8, 1.8, 0.65, 'x', '#CBD5E1', '#C08050', 3);
      if (!twin) {
        for (const sx of [7.4, 7.68]) {
          const b = P.p(sx, 4.02, 0);
          const t = P.p(sx, 4.02, 1.15);
          ctx.strokeStyle = '#DC2626';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(b.x, b.y);
          ctx.lineTo(t.x, t.y);
          ctx.stroke();
        }
      }

      // Diff 4: Porch Sleigh
      isoBox(ctx, P, 1.4, 6.8, 0.12, 1.3, 0.75, 0.42, twin ? '#0D9488' : '#DC2626');

      // Diff 5: Snowman Scarf
      const s1 = P.p(4.9, 8.2, 0.28);
      const s2 = P.p(4.9, 8.2, 0.72);
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(s1.x, s1.y, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(s2.x, s2.y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = twin ? '#2563EB' : '#F43F5E';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(s2.x - 5, s2.y + 4);
      ctx.lineTo(s2.x + 6, s2.y + 4);
      ctx.stroke();

      // Diff 3: Pond Sled
      if (!twin) {
        isoBox(ctx, P, 6.9, 6.7, -0.04, 0.9, 0.55, 0.2, '#B45309');
      }
    },
  }),

  // 12. Skyship Drydock Atelier (Tier IV · 8 diffs)
  makeWorld({
    id: 'skyship-drydock',
    index: 12,
    title: 'Skyship Drydock Atelier',
    tier: 'TIER IV',
    tierLabel: 'Master Guild Architect',
    subtitle: 'Floating brass airship, gantry crane & inventor atelier',
    duration: 135,
    ox: 280,
    oy: 142,
    scale: 25,
    palette: {
      skyTop: '#6BA7D6',
      skyMid: '#BFE0F5',
      skyBot: '#F7E1BE',
      horizon: 'rgba(110, 125, 165, 0.22)',
      swatch: 'linear-gradient(90deg, #D97706, #0D9488, #E11D48)',
    },
    buildDiffs: (P) => [
      diffAnchor(P, 5.75, 4.1, 3.7, 36, 'w12-envelope', 'Skyship Canopy', 'Color'),
      diffAnchor(P, 7.45, 4.1, 2.5, 24, 'w12-rudder', 'Skyship Tailfin', 'Prop'),
      diffAnchor(P, 1.5, 2.8, 2.5, 26, 'w12-crane', 'Gantry Crate', 'Prop'),
      diffAnchor(P, 2.5, 6.5, 1.85, 26, 'w12-skylight', 'Atelier Skylight', 'Color'),
      diffAnchor(P, 8.2, 1.8, 3.9, 25, 'w12-flag', 'Mooring Pennant', 'Color'),
      diffAnchor(P, 5.2, 7.8, 0.9, 25, 'w12-tank', 'Steam Gauge', 'Prop'),
      diffAnchor(P, 8.1, 7.6, 0.35, 25, 'w12-skiff', 'Skiff Anchor', 'Prop'),
      diffAnchor(P, 1.85, 8.3, 0.55, 25, 'w12-bench', 'Blueprint Scroll', 'Prop'),
    ],
    draw(ctx, side, time, P) {
      const twin = side === 'twin';
      drawBackdrop(ctx, this.palette, time);

      isoPlinth(ctx, P, 9.6, 9.6, 1.1, {
        top: '#D8CEBA',
        earth1: '#8D7F71',
        earth2: '#524942',
      });

      isoBox(ctx, P, 3.8, 2.2, 0, 5.1, 4.4, 0.14, '#A67249', { courses: 2 });

      // Diff 5: Mooring Mast Tower back-right
      isoBox(ctx, P, 7.7, 1.3, 0.14, 1.0, 1.0, 3.2, '#475569', { courses: 5 });
      isoFlag(ctx, P, 8.2, 1.8, 3.34, 0.9, twin ? '#FBBF24' : '#EF4444', time);

      // Diff 3: Gantry Crane far back-left (clear of skyship balloon!)
      isoBox(ctx, P, 0.8, 1.6, 0, 0.6, 0.6, 3.4, '#B45309');
      isoBox(ctx, P, 0.8, 1.6, 3.4, 1.4, 0.45, 0.32, '#D97706');
      const hookTop = P.p(1.5, 2.6, 3.4);
      const hookEnd = P.p(1.5, 2.6, 2.6);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(hookTop.x, hookTop.y);
      ctx.lineTo(hookEnd.x, hookEnd.y);
      ctx.stroke();
      if (!twin) {
        isoBox(ctx, P, 1.18, 2.28, 2.05, 0.65, 0.65, 0.6, '#C08552');
      }

      // Diff 4: Inventor Atelier Workshop Skylight
      isoShadow(ctx, P, 1.1, 5.2, 0, 2.8, 2.4, 2.2);
      isoBox(ctx, P, 1.1, 5.2, 0, 2.8, 2.4, 1.55, '#EFE3CC', { courses: 3 });
      isoRoofGable(ctx, P, 1.1, 5.2, 1.55, 2.8, 2.4, 0.95, 'x', '#334155', '#DFD0B5', 4);
      isoWindow(ctx, P, 2.0, 7.6, 0.55, 1.0, 0.75, 'left', '#5C3A21', '#FDE68A');
      const sk = P.p(2.5, 6.5, 1.9);
      poly(
        ctx,
        [
          { x: sk.x - 15, y: sk.y - 5 },
          { x: sk.x + 8, y: sk.y - 11 },
          { x: sk.x + 14, y: sk.y + 3 },
          { x: sk.x - 9, y: sk.y + 9 },
        ],
        twin ? '#38BDF8' : '#FBBF24',
        '#1E293B',
        1
      );

      // Floating Brass Skyship (centered at x=5.75, y=4.1 so far from crane!)
      const bob = Math.sin(time * 1.8) * 0.06;
      const sz = 2.1 + bob;
      isoBox(ctx, P, 4.8, 3.6, sz, 1.8, 0.95, 0.62, '#78350F');
      // Diff 1: Skyship Balloon Canopy (radius tuned so all pixels stay inside r=36!)
      isoDome(
        ctx, P, 5.75, 4.1, sz + 1.35, 1.25, 1.45,
        twin ? '#0D9488' : '#DC2626',
        8,
        '#FDE047'
      );
      // Diff 2: Attached Stern Tailfin on Gondola
      if (!twin) {
        const t0 = P.p(6.6, 4.1, sz + 0.52);
        const t1 = P.p(7.55, 4.1, sz + 0.95);
        const t2 = P.p(7.35, 4.1, sz + 0.12);
        poly(ctx, [t0, t1, t2], '#F59E0B', '#1E293B', 1);
      }

      // Diff 6: Brass Steam Pressure Tank Gauge
      isoCylinder(ctx, P, 5.2, 7.8, 0, 0.45, 0.9, '#B45309', '#F59E0B');
      if (!twin) {
        const gp = P.p(5.2, 7.8, 1.05);
        ctx.fillStyle = '#FFFDF5';
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(gp.x, gp.y, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Diff 7: Cloud-Skiff Anchor
      isoBoat(ctx, P, 7.8, 7.6, 0.15, 1.5, 'x', '#92400E', '#FFFBEB', time);
      if (!twin) {
        const ap = P.p(8.1, 7.6, 0.35);
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.arc(ap.x, ap.y + 7, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Diff 8: Blueprint Workbench Scroll
      isoBox(ctx, P, 1.4, 8.0, 0, 1.05, 0.6, 0.48, '#854D0E');
      if (!twin) {
        isoBox(ctx, P, 1.62, 8.12, 0.48, 0.62, 0.36, 0.08, '#38BDF8');
      }
    },
  }),
];
