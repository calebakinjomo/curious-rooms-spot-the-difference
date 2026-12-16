// scenes.js — the six rooms of Curious Rooms.
// Every scene is original art drawn with Canvas 2D, no images.
// A scene draws one shared base picture; each difference then redraws
// its own small patch on the RIGHT panel only, so the two panels differ
// in exactly seven places. A difference entry carries the spot the
// player must click (x, y, r in panel space) and apply(ctx), which
// paints the right-panel version of that spot.

export const PANEL_W = 600;
export const PANEL_H = 600;

// ---- tiny drawing helpers -------------------------------------------------

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function circle(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
}

export function star(ctx, x, y, r, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (i * Math.PI) / points - Math.PI / 2;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function bookRow(ctx, x, y, w, colors) {
  let bx = x;
  for (const c of colors) {
    const bw = 13 + ((c.charCodeAt(1) * 7) % 9);
    ctx.fillStyle = c;
    ctx.fillRect(bx, y, bw, 34);
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.fillRect(bx, y + 5, bw, 3);
    bx += bw + 2;
    if (bx > x + w - 12) break;
  }
}

function shelf(ctx, x, y, w, h, wood, rows) {
  ctx.fillStyle = wood;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(x, y, w, 6);
  const rowH = (h - 12) / rows;
  for (let i = 0; i < rows; i++) {
    const ry = y + 8 + i * rowH;
    bookRow(ctx, x + 8, ry, w - 16, rowColors(i));
    ctx.fillStyle = '#2c1a0e';
    ctx.fillRect(x + 4, ry + 34, w - 8, 5);
  }
}

const PALETTES = [
  ['#b03a2e', '#2e6db0', '#3a8a4a', '#d9a441', '#7a4a9e', '#c96a4a'],
  ['#8a2f4a', '#2f7a8a', '#d9a441', '#3a8a4a', '#b03a2e', '#4a6ab0'],
  ['#2e6db0', '#b03a2e', '#d9a441', '#7a4a9e', '#3a8a4a', '#c96a4a'],
];
function rowColors(i) {
  return PALETTES[i % PALETTES.length];
}

// ---- Scene 1: Cosy Library ------------------------------------------------

function drawLibraryBase(ctx) {
  // Wall and floor.
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(0, 0, PANEL_W, 440);
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(0, 440, PANEL_W, 160);
  ctx.fillStyle = '#5a3a1e';
  ctx.fillRect(0, 436, PANEL_W, 8);
  // Rug.
  ctx.fillStyle = '#b04a3a';
  ctx.beginPath();
  ctx.ellipse(300, 530, 205, 52, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c96a4a';
  ctx.beginPath();
  ctx.ellipse(300, 530, 165, 38, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a2e2e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(300, 530, 120, 26, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Window with night sky and moon.
  ctx.fillStyle = '#2e1f14';
  ctx.fillRect(248, 48, 104, 126);
  ctx.fillStyle = '#22335c';
  ctx.fillRect(256, 56, 88, 110);
  ctx.fillStyle = '#f5e6a3';
  circle(ctx, 318, 86, 17);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  circle(ctx, 272, 76, 2); ctx.fill();
  circle(ctx, 292, 138, 2); ctx.fill();
  circle(ctx, 330, 130, 2); ctx.fill();
  ctx.fillStyle = '#2e1f14';
  ctx.fillRect(296, 56, 6, 110);
  ctx.fillRect(256, 104, 88, 6);
  ctx.fillStyle = '#3a2415';
  ctx.fillRect(240, 174, 120, 10);
  // Clock on the wall.
  ctx.fillStyle = '#2e1f14';
  circle(ctx, 110, 78, 30);
  ctx.fill();
  ctx.fillStyle = '#f7ead0';
  circle(ctx, 110, 78, 25);
  ctx.fill();
  ctx.fillStyle = '#2e1f14';
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    circle(ctx, 110 + Math.sin(a) * 20, 78 - Math.cos(a) * 20, 1.6);
    ctx.fill();
  }
  drawClockHands(ctx, 110, 78, 3, 0); // 3 o'clock on the left panel
  // Bookshelves.
  shelf(ctx, 30, 130, 170, 250, '#4a2f1c', 3);
  shelf(ctx, 400, 130, 170, 250, '#4a2f1c', 3);
  // The one red book that goes missing (middle row, left shelf).
  ctx.fillStyle = '#b03a2e';
  ctx.fillRect(75, 210, 14, 34);
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.fillRect(75, 216, 14, 3);
  // Armchair.
  ctx.fillStyle = '#7a2e2e';
  rr(ctx, 60, 400, 110, 90, 14);
  ctx.fill();
  ctx.fillStyle = '#8a3a3a';
  rr(ctx, 60, 380, 110, 46, 12);
  ctx.fill();
  ctx.fillStyle = '#5a2020';
  ctx.fillRect(66, 486, 12, 14);
  ctx.fillRect(152, 486, 12, 14);
  // Side table with a teapot.
  ctx.fillStyle = '#3a2415';
  ctx.fillRect(232, 446, 92, 10);
  ctx.fillRect(272, 456, 10, 44);
  ctx.fillRect(240, 496, 76, 8);
  drawTeapot(ctx, 278, 428, false);
  // Floor lamp, amber shade, warm glow.
  ctx.fillStyle = 'rgba(245, 200, 90, 0.16)';
  circle(ctx, 540, 230, 78);
  ctx.fill();
  ctx.fillStyle = '#2e1f14';
  ctx.fillRect(536, 250, 8, 220);
  ctx.fillStyle = '#2e1f14';
  ctx.beginPath();
  ctx.ellipse(540, 472, 26, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  drawLampShade(ctx, 540, 224, '#e8a83c');
  // Cat asleep on the rug, tail curled up.
  drawCat(ctx, 330, 508, true);
  // Potted plant in the corner.
  ctx.fillStyle = '#a34a2e';
  ctx.beginPath();
  ctx.moveTo(556, 540);
  ctx.lineTo(588, 540);
  ctx.lineTo(582, 570);
  ctx.lineTo(562, 570);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3a8a4a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(572, 540); ctx.quadraticCurveTo(556, 505, 548, 492);
  ctx.moveTo(572, 540); ctx.quadraticCurveTo(572, 498, 572, 484);
  ctx.moveTo(572, 540); ctx.quadraticCurveTo(590, 505, 598, 492);
  ctx.stroke();
}

function drawClockHands(ctx, x, y, hour, minute) {
  ctx.strokeStyle = '#2e1f14';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  const ha = ((hour % 12) + minute / 60) * (Math.PI / 6) - Math.PI / 2;
  const ma = (minute * Math.PI) / 30 - Math.PI / 2;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + Math.cos(ha) * 12, y + Math.sin(ha) * 12);
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + Math.cos(ma) * 19, y + Math.sin(ma) * 19);
  ctx.stroke();
  ctx.fillStyle = '#2e1f14';
  circle(ctx, x, y, 3);
  ctx.fill();
}

function drawLampShade(ctx, x, y, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - 26, y + 22);
  ctx.lineTo(x + 26, y + 22);
  ctx.lineTo(x + 18, y - 18);
  ctx.lineTo(x - 18, y - 18);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.fillRect(x - 18, y - 18, 36, 4);
}

function drawTeapot(ctx, x, y, spoutRight) {
  // y is the top of the pot body.
  ctx.fillStyle = '#4a6ab0';
  ctx.beginPath();
  ctx.ellipse(x, y + 14, 24, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a6ab0';
  circle(ctx, x, y + 2, 6);
  ctx.fill();
  ctx.strokeStyle = '#4a6ab0';
  ctx.lineWidth = 5;
  ctx.beginPath();
  if (spoutRight) {
    ctx.moveTo(x + 20, y + 12);
    ctx.lineTo(x + 34, y + 2);
  } else {
    ctx.moveTo(x - 20, y + 12);
    ctx.lineTo(x - 34, y + 2);
  }
  ctx.stroke();
  ctx.beginPath();
  if (spoutRight) ctx.arc(x - 24, y + 12, 9, Math.PI / 2, Math.PI * 1.5, true);
  else ctx.arc(x + 24, y + 12, 9, -Math.PI / 2, Math.PI / 2, true);
  ctx.stroke();
}

function drawCat(ctx, x, y, tailUp) {
  ctx.fillStyle = '#e8a34a';
  ctx.beginPath();
  ctx.ellipse(x, y, 34, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  circle(ctx, x + 26, y - 18, 16);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 14, y - 28);
  ctx.lineTo(x + 18, y - 40);
  ctx.lineTo(x + 24, y - 29);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 28, y - 32);
  ctx.lineTo(x + 34, y - 42);
  ctx.lineTo(x + 38, y - 30);
  ctx.closePath();
  ctx.fill();
  // Tail: curled up on the left panel, drooping on the right.
  ctx.strokeStyle = '#e8a34a';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (tailUp) {
    ctx.moveTo(x - 30, y + 4);
    ctx.quadraticCurveTo(x - 52, y - 2, x - 46, y - 26);
  } else {
    ctx.moveTo(x - 30, y + 4);
    ctx.quadraticCurveTo(x - 52, y + 10, x - 48, y + 26);
  }
  ctx.stroke();
  ctx.fillStyle = '#2e1f14';
  circle(ctx, x + 30, y - 22, 2);
  ctx.fill();
  circle(ctx, x + 34, y - 22, 2);
  ctx.fill();
}

const libraryDiffs = [
  {
    x: 110, y: 78, r: 30, label: 'the clock hands',
    apply(ctx) {
      ctx.fillStyle = '#f7ead0';
      circle(ctx, 110, 78, 25);
      ctx.fill();
      ctx.fillStyle = '#2e1f14';
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        circle(ctx, 110 + Math.sin(a) * 20, 78 - Math.cos(a) * 20, 1.6);
        ctx.fill();
      }
      drawClockHands(ctx, 110, 78, 9, 0); // 9 o'clock on the right panel
    },
  },
  {
    x: 82, y: 227, r: 20, label: 'a missing red book',
    apply(ctx) {
      ctx.fillStyle = '#4a2f1c'; // bare shelf where the book was
      ctx.fillRect(75, 210, 14, 34);
    },
  },
  {
    x: 296, y: 496, r: 26, label: "the cat's tail",
    apply(ctx) {
      // Paint the rug back over the raised tail, then draw it drooping.
      ctx.fillStyle = '#c96a4a';
      ctx.fillRect(272, 468, 34, 30);
      drawCat(ctx, 330, 508, false);
    },
  },
  {
    x: 540, y: 224, r: 32, label: 'the lamp shade colour',
    apply(ctx) {
      ctx.fillStyle = 'rgba(90, 200, 190, 0.14)';
      circle(ctx, 540, 230, 78);
      ctx.fill();
      drawLampShade(ctx, 540, 224, '#3a9e9e');
    },
  },
  {
    x: 345, y: 168, r: 20, label: 'a bird on the sill',
    apply(ctx) {
      ctx.fillStyle = '#5a6ab0';
      ctx.beginPath();
      ctx.ellipse(345, 166, 12, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      circle(ctx, 354, 158, 6);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(359, 158);
      ctx.lineTo(366, 160);
      ctx.lineTo(359, 162);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#5a6ab0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(340, 174);
      ctx.lineTo(336, 182);
      ctx.moveTo(348, 174);
      ctx.lineTo(348, 182);
      ctx.stroke();
    },
  },
  {
    x: 278, y: 428, r: 26, label: 'the teapot spout',
    apply(ctx) {
      // Clear the wall patch behind the teapot (it sits above the table),
      // then redraw the table top and the teapot with its spout flipped.
      ctx.fillStyle = '#8a5a33';
      ctx.fillRect(232, 408, 92, 38);
      ctx.fillStyle = '#3a2415';
      ctx.fillRect(232, 446, 92, 10);
      drawTeapot(ctx, 278, 428, true);
    },
  },
  {
    x: 300, y: 540, r: 22, label: 'a star on the rug',
    apply(ctx) {
      ctx.fillStyle = '#f5d76a';
      star(ctx, 300, 540, 16);
      ctx.fill();
    },
  },
];

// ---- Scene 2: Garden at Dusk ------------------------------------------------

function drawGardenBase(ctx) {
  // Dusk sky.
  const sky = ctx.createLinearGradient(0, 0, 0, 340);
  sky.addColorStop(0, '#3a2a5a');
  sky.addColorStop(0.6, '#c96a4a');
  sky.addColorStop(1, '#e8a34a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, PANEL_W, 340);
  ctx.fillStyle = '#f5e6a3';
  circle(ctx, 470, 90, 30);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  circle(ctx, 90, 70, 2); ctx.fill();
  circle(ctx, 180, 46, 2); ctx.fill();
  circle(ctx, 300, 90, 2); ctx.fill();
  circle(ctx, 380, 50, 2); ctx.fill();
  // Distant hills.
  ctx.fillStyle = '#4a3a6a';
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.quadraticCurveTo(150, 260, 320, 330);
  ctx.quadraticCurveTo(460, 290, 600, 340);
  ctx.lineTo(600, 340);
  ctx.closePath();
  ctx.fill();
  // Lawn.
  ctx.fillStyle = '#3a7a3a';
  ctx.fillRect(0, 340, PANEL_W, 260);
  ctx.fillStyle = '#2f6a2f';
  ctx.fillRect(0, 340, PANEL_W, 10);
  // Fence across the back.
  ctx.fillStyle = '#7a5233';
  ctx.fillRect(0, 300, PANEL_W, 10);
  for (let x = 20; x < 600; x += 46) {
    ctx.fillStyle = '#8a5f3a';
    ctx.beginPath();
    ctx.moveTo(x, 310);
    ctx.lineTo(x + 12, 296);
    ctx.lineTo(x + 24, 310);
    ctx.lineTo(x + 24, 356);
    ctx.lineTo(x, 356);
    ctx.closePath();
    ctx.fill();
  }
  // Pond, bottom right.
  ctx.fillStyle = '#2f6a8a';
  ctx.beginPath();
  ctx.ellipse(460, 500, 110, 44, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a8ab0';
  ctx.beginPath();
  ctx.ellipse(460, 494, 88, 32, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(440, 494, 40, 10, 0, 0.2, Math.PI - 0.2);
  ctx.stroke();
  // Big tree, left.
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(84, 300, 26, 130);
  ctx.fillStyle = '#2f6a2f';
  circle(ctx, 97, 250, 62);
  ctx.fill();
  circle(ctx, 55, 285, 40);
  ctx.fill();
  circle(ctx, 140, 285, 40);
  ctx.fill();
  // Three apples on the tree.
  ctx.fillStyle = '#c0392b';
  circle(ctx, 70, 262, 8); ctx.fill();
  circle(ctx, 122, 240, 8); ctx.fill();
  circle(ctx, 138, 282, 8); ctx.fill();
  // Flower beds along the bottom.
  drawFlowerBed(ctx, 60, 560);
  drawFlowerBed(ctx, 300, 570);
  // Lantern post near the pond.
  ctx.fillStyle = '#2e1f14';
  ctx.fillRect(330, 380, 8, 110);
  ctx.fillStyle = '#2e1f14';
  ctx.fillRect(318, 372, 32, 8);
  drawLantern(ctx, 334, 396, false);
  // Birdhouse on a pole.
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(210, 330, 8, 120);
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(188, 292, 52, 42);
  ctx.beginPath();
  ctx.moveTo(182, 292);
  ctx.lineTo(214, 268);
  ctx.lineTo(246, 292);
  ctx.closePath();
  ctx.fillStyle = '#b03a2e';
  ctx.fill();
  ctx.fillStyle = '#2e1f14';
  circle(ctx, 214, 314, 8);
  ctx.fill();
  // Stepping stones up the middle.
  ctx.fillStyle = '#b8b0a0';
  ctx.beginPath();
  ctx.ellipse(300, 460, 34, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(286, 510, 34, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(310, 556, 34, 12, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawFlowerBed(ctx, x, y) {
  const cols = ['#d94a6a', '#e8a34a', '#7a4a9e', '#d94a6a', '#e8a34a'];
  for (let i = 0; i < 5; i++) {
    const fx = x + i * 26;
    ctx.strokeStyle = '#2f6a2f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(fx, y);
    ctx.lineTo(fx, y - 18);
    ctx.stroke();
    ctx.fillStyle = cols[i];
    circle(ctx, fx, y - 24, 8);
    ctx.fill();
    ctx.fillStyle = '#f5e6a3';
    circle(ctx, fx, y - 24, 3);
    ctx.fill();
  }
}

function drawLantern(ctx, x, y, lit) {
  ctx.fillStyle = lit ? '#f5c65a' : '#8a7a5a';
  rr(ctx, x - 12, y - 14, 24, 28, 4);
  ctx.fill();
  ctx.fillStyle = '#2e1f14';
  ctx.fillRect(x - 14, y - 18, 28, 5);
  ctx.fillRect(x - 14, y + 14, 28, 5);
  if (lit) {
    ctx.fillStyle = 'rgba(245, 198, 90, 0.25)';
    circle(ctx, x, y, 34);
    ctx.fill();
  }
}

const gardenDiffs = [
  {
    x: 470, y: 90, r: 32, label: 'the sun turned into a moon',
    apply(ctx) {
      // Repaint the sky patch with the same dusk gradient, so the new
      // moon sits in the sky instead of on a flat disc.
      const sky = ctx.createLinearGradient(0, 0, 0, 340);
      sky.addColorStop(0, '#3a2a5a');
      sky.addColorStop(0.6, '#c96a4a');
      sky.addColorStop(1, '#e8a34a');
      ctx.fillStyle = sky;
      ctx.fillRect(436, 56, 68, 68);
      ctx.fillStyle = '#e8e8f0';
      circle(ctx, 470, 90, 26);
      ctx.fill();
      ctx.fillStyle = '#b8b8c8';
      circle(ctx, 462, 84, 5); ctx.fill();
      circle(ctx, 478, 96, 4); ctx.fill();
      circle(ctx, 470, 102, 3); ctx.fill();
    },
  },
  {
    x: 352, y: 546, r: 20, label: 'a missing flower',
    apply(ctx) {
      ctx.fillStyle = '#3a7a3a';
      ctx.fillRect(338, 520, 28, 34);
    },
  },
  {
    x: 214, y: 314, r: 20, label: 'the birdhouse door',
    apply(ctx) {
      ctx.fillStyle = '#8a5a33';
      ctx.fillRect(206, 306, 16, 16);
      ctx.fillStyle = '#2e1f14';
      ctx.fillRect(206, 306, 16, 16);
      ctx.fillStyle = '#f5e6a3';
      circle(ctx, 214, 314, 3);
      ctx.fill();
    },
  },
  {
    x: 334, y: 396, r: 26, label: 'the lantern lit',
    apply(ctx) {
      drawLantern(ctx, 334, 396, true);
    },
  },
  {
    x: 500, y: 500, r: 22, label: 'a frog on the pond',
    apply(ctx) {
      ctx.fillStyle = '#4a9e4a';
      ctx.beginPath();
      ctx.ellipse(500, 500, 16, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      circle(ctx, 492, 490, 6); ctx.fill();
      circle(ctx, 508, 490, 6); ctx.fill();
      ctx.fillStyle = '#ffffff';
      circle(ctx, 492, 488, 2.5); ctx.fill();
      circle(ctx, 508, 488, 2.5); ctx.fill();
    },
  },
  {
    x: 138, y: 282, r: 20, label: 'a missing apple',
    apply(ctx) {
      ctx.fillStyle = '#2f6a2f';
      circle(ctx, 138, 282, 10);
      ctx.fill();
    },
  },
  {
    x: 310, y: 556, r: 24, label: 'a stepping stone moved',
    apply(ctx) {
      ctx.fillStyle = '#3a7a3a';
      ctx.beginPath();
      ctx.ellipse(310, 556, 36, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#b8b0a0';
      ctx.beginPath();
      ctx.ellipse(330, 556, 34, 12, 0, 0, Math.PI * 2);
      ctx.fill();
    },
  },
];

// ---- Scene 3: Baker's Kitchen ---------------------------------------------

function drawKitchenBase(ctx) {
  // Tiled wall and floor.
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(0, 0, PANEL_W, 380);
  ctx.strokeStyle = '#c8b898';
  ctx.lineWidth = 2;
  for (let y = 0; y < 380; y += 46) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(600, y); ctx.stroke();
  }
  for (let x = 0; x < 600; x += 46) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 380); ctx.stroke();
  }
  ctx.fillStyle = '#8a6a4a';
  ctx.fillRect(0, 380, PANEL_W, 220);
  // Window with blue sky, curtains open.
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(238, 40, 124, 130);
  ctx.fillStyle = '#7ab8e8';
  ctx.fillRect(246, 48, 108, 114);
  ctx.fillStyle = '#ffffff';
  circle(ctx, 330, 70, 14); ctx.fill();
  ctx.fillStyle = '#7ab8e8';
  circle(ctx, 318, 72, 12); ctx.fill();
  circle(ctx, 340, 76, 10); ctx.fill();
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(296, 48, 6, 114);
  ctx.fillRect(246, 100, 108, 6);
  ctx.fillStyle = '#b03a2e';
  ctx.fillRect(228, 36, 20, 140);
  ctx.fillRect(352, 36, 20, 140);
  // Wall clock.
  ctx.fillStyle = '#2e1f14';
  circle(ctx, 110, 90, 30);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  circle(ctx, 110, 90, 25);
  ctx.fill();
  drawClockHands(ctx, 110, 90, 12, 0); // noon on the left panel
  // Shelf with jars.
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(400, 120, 170, 12);
  drawJar(ctx, 420, 96, '#c96a4a');
  drawJar(ctx, 462, 96, '#d9a441');
  drawJar(ctx, 504, 96, '#7a4a9e');
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(400, 200, 170, 12);
  drawJar(ctx, 430, 176, '#3a8a4a');
  drawJar(ctx, 478, 176, '#2e6db0');
  // Hanging pans.
  ctx.strokeStyle = '#3a3a3a';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(60, 120); ctx.lineTo(60, 150); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(120, 120); ctx.lineTo(120, 150); ctx.stroke();
  ctx.fillStyle = '#4a4a4a';
  circle(ctx, 60, 168, 20); ctx.fill();
  circle(ctx, 120, 168, 16); ctx.fill();
  ctx.fillStyle = '#2e2e2e';
  circle(ctx, 60, 168, 13); ctx.fill();
  circle(ctx, 120, 168, 10); ctx.fill();
  // Counter.
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(0, 380, PANEL_W, 26);
  ctx.fillStyle = '#4a2f1c';
  ctx.fillRect(0, 406, PANEL_W, 194);
  ctx.fillStyle = '#3a2415';
  ctx.fillRect(30, 440, 540, 8);
  // Oven with a dark window, light off.
  ctx.fillStyle = '#3a3a3a';
  rr(ctx, 380, 440, 160, 140, 10);
  ctx.fill();
  ctx.fillStyle = '#1a1a1a';
  rr(ctx, 396, 456, 128, 60, 6);
  ctx.fill();
  ctx.fillStyle = '#8a8a8a';
  ctx.fillRect(396, 528, 128, 6);
  // Stand mixer, red bowl.
  drawMixer(ctx, 150, 380, '#b03a2e');
  // Rolling pin on the counter.
  ctx.fillStyle = '#d9b078';
  rr(ctx, 240, 420, 90, 16, 8);
  ctx.fill();
  ctx.fillStyle = '#b08a5a';
  circle(ctx, 238, 428, 8); ctx.fill();
  circle(ctx, 332, 428, 8); ctx.fill();
  // Cupcake tray with two cupcakes.
  ctx.fillStyle = '#8a8a8a';
  rr(ctx, 250, 470, 110, 26, 6);
  ctx.fill();
  drawCupcake(ctx, 275, 462);
  drawCupcake(ctx, 320, 462);
  // Herb pot on the windowsill.
  ctx.fillStyle = '#a34a2e';
  ctx.fillRect(300, 150, 24, 18);
  ctx.fill();
  ctx.strokeStyle = '#3a8a4a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(312, 150); ctx.quadraticCurveTo(304, 132, 300, 126);
  ctx.moveTo(312, 150); ctx.quadraticCurveTo(312, 130, 312, 122);
  ctx.moveTo(312, 150); ctx.quadraticCurveTo(320, 132, 324, 126);
  ctx.stroke();
}

function drawJar(ctx, x, y, color) {
  ctx.fillStyle = color;
  rr(ctx, x, y, 30, 34, 5);
  ctx.fill();
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(x - 2, y - 6, 34, 8);
  ctx.fillStyle = '#f7ead0';
  ctx.fillRect(x + 6, y + 12, 18, 10);
}

function drawMixer(ctx, x, y, bowlColor) {
  // y is the counter top.
  ctx.fillStyle = '#3a3a3a';
  ctx.fillRect(x - 8, y - 70, 16, 70);
  ctx.fillStyle = '#6a6a6a';
  ctx.fillRect(x - 8, y - 78, 54, 14);
  ctx.fillStyle = '#8a8a8a';
  ctx.fillRect(x + 34, y - 78, 12, 40);
  ctx.fillStyle = bowlColor;
  ctx.beginPath();
  ctx.ellipse(x + 12, y - 16, 30, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.beginPath();
  ctx.ellipse(x + 2, y - 22, 12, 5, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawCupcake(ctx, x, y) {
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.moveTo(x - 10, y);
  ctx.lineTo(x + 10, y);
  ctx.lineTo(x + 7, y + 12);
  ctx.lineTo(x - 7, y + 12);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f7ead0';
  circle(ctx, x, y - 4, 10);
  ctx.fill();
  ctx.fillStyle = '#c0392b';
  circle(ctx, x, y - 12, 3);
  ctx.fill();
}

const kitchenDiffs = [
  {
    x: 110, y: 90, r: 30, label: 'the clock hands',
    apply(ctx) {
      ctx.fillStyle = '#ffffff';
      circle(ctx, 110, 90, 25);
      ctx.fill();
      drawClockHands(ctx, 110, 90, 6, 30); // half past six on the right
    },
  },
  {
    x: 519, y: 113, r: 20, label: 'a missing purple jar',
    apply(ctx) {
      ctx.fillStyle = '#e8dcc0';
      ctx.fillRect(502, 88, 34, 34);
      ctx.strokeStyle = '#c8b898';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(502, 92); ctx.lineTo(536, 92); ctx.stroke();
    },
  },
  {
    x: 162, y: 364, r: 26, label: 'the mixer bowl colour',
    apply(ctx) {
      drawMixer(ctx, 150, 380, '#2e6db0');
    },
  },
  {
    x: 345, y: 462, r: 20, label: 'an extra cupcake',
    apply(ctx) {
      drawCupcake(ctx, 345, 462);
    },
  },
  {
    x: 300, y: 105, r: 30, label: 'the curtains drawn',
    apply(ctx) {
      ctx.fillStyle = '#b03a2e';
      ctx.fillRect(246, 48, 54, 114);
      ctx.fillStyle = '#8a2a20';
      ctx.fillRect(246, 48, 54, 114);
      ctx.fillStyle = '#b03a2e';
      ctx.fillRect(246, 48, 20, 114);
    },
  },
  {
    x: 460, y: 486, r: 30, label: 'the oven light on',
    apply(ctx) {
      ctx.fillStyle = '#f5c65a';
      rr(ctx, 396, 456, 128, 60, 6);
      ctx.fill();
      ctx.fillStyle = '#2e1f14';
      rr(ctx, 430, 470, 60, 32, 4);
      ctx.fill();
    },
  },
  {
    x: 285, y: 428, r: 26, label: 'the rolling pin moved',
    apply(ctx) {
      ctx.fillStyle = '#6b4423';
      ctx.fillRect(236, 416, 100, 22);
      ctx.fillStyle = '#d9b078';
      rr(ctx, 240, 452, 90, 16, 8);
      ctx.fill();
      ctx.fillStyle = '#b08a5a';
      circle(ctx, 238, 460, 8); ctx.fill();
      circle(ctx, 332, 460, 8); ctx.fill();
    },
  },
];

// ---- Scene 4: Workshop -----------------------------------------------------

function drawWorkshopBase(ctx) {
  // Walls and floor.
  ctx.fillStyle = '#7a6a55';
  ctx.fillRect(0, 0, PANEL_W, 400);
  ctx.fillStyle = '#5a4a35';
  ctx.fillRect(0, 400, PANEL_W, 200);
  ctx.fillStyle = '#4a3a28';
  ctx.fillRect(0, 396, PANEL_W, 8);
  // Pegboard with hanging tools.
  ctx.fillStyle = '#8a6a45';
  ctx.fillRect(40, 60, 240, 220);
  ctx.fillStyle = '#6b4f33';
  for (let y = 76; y < 270; y += 18) {
    for (let x = 56; x < 268; x += 18) {
      circle(ctx, x, y, 2);
      ctx.fill();
    }
  }
  // Hammer, wrench, saw on the pegboard.
  drawHammer(ctx, 80, 120);
  drawWrench(ctx, 140, 130);
  drawSaw(ctx, 200, 130);
  // Poster of a rocket on the right wall.
  ctx.fillStyle = '#2e3a5a';
  ctx.fillRect(440, 70, 110, 140);
  ctx.fillStyle = '#e8e8f0';
  ctx.beginPath();
  ctx.moveTo(495, 92);
  ctx.quadraticCurveTo(512, 120, 495, 148);
  ctx.quadraticCurveTo(478, 120, 495, 92);
  ctx.fill();
  ctx.fillStyle = '#c0392b';
  circle(ctx, 495, 96, 8);
  ctx.fill();
  ctx.fillStyle = '#f5a623';
  ctx.beginPath();
  ctx.moveTo(488, 146);
  ctx.lineTo(495, 168);
  ctx.lineTo(502, 146);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('ROCKET', 452, 198);
  // Window, top right.
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(320, 60, 100, 110);
  ctx.fillStyle = '#9ec8e8';
  ctx.fillRect(328, 68, 84, 94);
  ctx.fillStyle = '#ffffff';
  circle(ctx, 392, 84, 12); ctx.fill();
  // Workbench.
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(30, 400, 540, 22);
  ctx.fillStyle = '#4a2f1c';
  ctx.fillRect(50, 422, 18, 178);
  ctx.fillRect(532, 422, 18, 178);
  ctx.fillStyle = '#3a2415';
  ctx.fillRect(50, 500, 500, 12);
  // Vice on the bench.
  ctx.fillStyle = '#4a4a4a';
  ctx.fillRect(90, 372, 60, 28);
  ctx.fillStyle = '#6a6a6a';
  ctx.fillRect(82, 366, 12, 40);
  // Radio with its antenna up.
  drawRadio(ctx, 330, 400, true);
  // Toolbox, open, with a gear inside.
  ctx.fillStyle = '#b03a2e';
  rr(ctx, 420, 372, 90, 28, 5);
  ctx.fill();
  ctx.fillStyle = '#8a2a20';
  ctx.fillRect(420, 372, 90, 8);
  drawGear(ctx, 465, 366, 12, '#d9a441');
  // Desk lamp, green shade, shining on the bench.
  ctx.fillStyle = 'rgba(245, 230, 120, 0.15)';
  ctx.beginPath();
  ctx.moveTo(240, 340);
  ctx.lineTo(170, 400);
  ctx.lineTo(310, 400);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2e2e2e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(240, 400);
  ctx.lineTo(240, 330);
  ctx.stroke();
  drawLampShade(ctx, 240, 322, '#3a8a4a');
  // Plant on the bench corner.
  ctx.fillStyle = '#a34a2e';
  ctx.fillRect(540, 372, 26, 28);
  ctx.fill();
  ctx.strokeStyle = '#3a8a4a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(553, 372); ctx.quadraticCurveTo(544, 352, 540, 344);
  ctx.moveTo(553, 372); ctx.quadraticCurveTo(553, 350, 553, 340);
  ctx.moveTo(553, 372); ctx.quadraticCurveTo(562, 352, 566, 344);
  ctx.stroke();
  // Floor: toolbox and a spare plank.
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(80, 540, 120, 40);
  ctx.fillStyle = '#d9b078';
  ctx.fillRect(300, 552, 180, 18);
}

function drawHammer(ctx, x, y) {
  ctx.strokeStyle = '#6b4423';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y + 52);
  ctx.stroke();
  ctx.fillStyle = '#4a4a4a';
  ctx.fillRect(x - 16, y - 10, 32, 14);
}

function drawWrench(ctx, x, y) {
  ctx.strokeStyle = '#8a8a8a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y + 48);
  ctx.stroke();
  ctx.fillStyle = '#8a8a8a';
  circle(ctx, x, y - 4, 10);
  ctx.fill();
  ctx.fillStyle = '#8a6a45';
  circle(ctx, x, y - 4, 5);
  ctx.fill();
}

function drawSaw(ctx, x, y) {
  ctx.fillStyle = '#b8b8b8';
  ctx.beginPath();
  ctx.moveTo(x - 24, y);
  ctx.lineTo(x + 24, y);
  ctx.lineTo(x + 24, y + 22);
  ctx.lineTo(x - 24, y + 22);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(x - 30, y + 4, 10, 16);
}

function drawRadio(ctx, x, y, antennaUp) {
  ctx.fillStyle = '#2e6db0';
  rr(ctx, x, y - 36, 70, 36, 6);
  ctx.fill();
  ctx.fillStyle = '#f7ead0';
  circle(ctx, x + 16, y - 18, 10);
  ctx.fill();
  ctx.fillStyle = '#2e2e2e';
  ctx.fillRect(x + 36, y - 28, 26, 4);
  ctx.fillRect(x + 36, y - 20, 26, 4);
  ctx.strokeStyle = '#8a8a8a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 60, y - 36);
  if (antennaUp) ctx.lineTo(x + 78, y - 66);
  else ctx.lineTo(x + 86, y - 40);
  ctx.stroke();
}

function drawGear(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    ctx.fillRect(-3, -r - 5, 6, 8);
    ctx.restore();
  }
  circle(ctx, x, y, r);
  ctx.fill();
  ctx.fillStyle = '#8a6a45';
  circle(ctx, x, y, 4);
  ctx.fill();
}

const workshopDiffs = [
  {
    x: 80, y: 146, r: 26, label: 'the hammer on the bench',
    apply(ctx) {
      // Erase the hammer from the pegboard, repainting the peg holes on
      // the same grid the base uses so no smudge is left behind...
      ctx.fillStyle = '#8a6a45';
      ctx.fillRect(58, 104, 46, 76);
      ctx.fillStyle = '#6b4f33';
      for (let y = 76; y < 270; y += 18) {
        for (let x = 56; x < 268; x += 18) {
          if (x >= 58 && x < 104 && y >= 104 && y < 180) {
            circle(ctx, x, y, 2);
            ctx.fill();
          }
        }
      }
      // ...and lay it on the workbench instead.
      ctx.save();
      ctx.translate(210, 412);
      ctx.rotate(0.12);
      ctx.fillStyle = '#4a4a4a';
      ctx.fillRect(-22, -7, 28, 12);
      ctx.fillStyle = '#6b4423';
      ctx.fillRect(6, -4, 44, 7);
      ctx.restore();
    },
  },
  {
    x: 402, y: 344, r: 26, label: 'the radio antenna',
    apply(ctx) {
      ctx.fillStyle = '#7a6a55';
      ctx.fillRect(388, 318, 24, 26);
      drawRadio(ctx, 330, 400, false);
    },
  },
  {
    x: 140, y: 150, r: 22, label: 'a missing wrench',
    apply(ctx) {
      ctx.fillStyle = '#8a6a45';
      ctx.fillRect(124, 110, 32, 76);
      ctx.fillStyle = '#6b4f33';
      for (let y = 76; y < 270; y += 18) {
        for (let x = 56; x < 268; x += 18) {
          if (x >= 124 && x < 156 && y >= 110 && y < 186) {
            circle(ctx, x, y, 2);
            ctx.fill();
          }
        }
      }
    },
  },
  {
    x: 240, y: 322, r: 28, label: 'the lamp shade colour',
    apply(ctx) {
      ctx.fillStyle = 'rgba(200, 120, 220, 0.15)';
      ctx.beginPath();
      ctx.moveTo(240, 340);
      ctx.lineTo(170, 400);
      ctx.lineTo(310, 400);
      ctx.closePath();
      ctx.fill();
      drawLampShade(ctx, 240, 322, '#7a4a9e');
    },
  },
  {
    x: 465, y: 366, r: 22, label: 'an extra gear',
    apply(ctx) {
      drawGear(ctx, 490, 366, 10, '#2e6db0');
    },
  },
  {
    x: 553, y: 356, r: 22, label: 'a flower on the plant',
    apply(ctx) {
      ctx.fillStyle = '#d94a6a';
      circle(ctx, 553, 338, 7);
      ctx.fill();
      ctx.fillStyle = '#f5e6a3';
      circle(ctx, 553, 338, 3);
      ctx.fill();
    },
  },
  {
    x: 495, y: 140, r: 30, label: 'the poster flipped',
    apply(ctx) {
      ctx.fillStyle = '#2e3a5a';
      ctx.fillRect(440, 70, 110, 140);
      ctx.fillStyle = '#e8e8f0';
      ctx.beginPath();
      ctx.moveTo(495, 168);
      ctx.quadraticCurveTo(512, 140, 495, 112);
      ctx.quadraticCurveTo(478, 140, 495, 168);
      ctx.fill();
      ctx.fillStyle = '#c0392b';
      circle(ctx, 495, 164, 8);
      ctx.fill();
      ctx.fillStyle = '#f5a623';
      ctx.beginPath();
      ctx.moveTo(488, 114);
      ctx.lineTo(495, 92);
      ctx.lineTo(502, 114);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText('ROCKET', 452, 198);
    },
  },
];

// ---- Scene 5: Beach Shack ---------------------------------------------------

function drawBeachBase(ctx) {
  // Sky and sea.
  ctx.fillStyle = '#7ac8e8';
  ctx.fillRect(0, 0, PANEL_W, 200);
  ctx.fillStyle = '#2f7ab0';
  ctx.fillRect(0, 200, PANEL_W, 140);
  ctx.fillStyle = '#4a9ec8';
  for (let y = 220; y < 330; y += 26) {
    ctx.beginPath();
    for (let x = 0; x < 600; x += 60) {
      ctx.arc(x + 20, y, 18, Math.PI, 0);
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  // Sun, plain.
  ctx.fillStyle = '#f5d76a';
  circle(ctx, 90, 80, 34);
  ctx.fill();
  ctx.strokeStyle = '#f5d76a';
  ctx.lineWidth = 5;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(90 + Math.cos(a) * 42, 80 + Math.sin(a) * 42);
    ctx.lineTo(90 + Math.cos(a) * 56, 80 + Math.sin(a) * 56);
    ctx.stroke();
  }
  // Sailboat.
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(420, 240, 8, 60);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(428, 240);
  ctx.lineTo(428, 300);
  ctx.lineTo(392, 300);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#b03a2e';
  ctx.beginPath();
  ctx.moveTo(424, 248);
  ctx.lineTo(424, 300);
  ctx.lineTo(460, 300);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a5a33';
  ctx.beginPath();
  ctx.moveTo(390, 300);
  ctx.lineTo(470, 300);
  ctx.lineTo(460, 314);
  ctx.lineTo(400, 314);
  ctx.closePath();
  ctx.fill();
  // Sand.
  ctx.fillStyle = '#e8d29a';
  ctx.fillRect(0, 340, PANEL_W, 260);
  ctx.fillStyle = '#d9c088';
  ctx.beginPath();
  ctx.ellipse(300, 470, 280, 60, 0, 0, Math.PI * 2);
  ctx.fill();
  // Shack.
  ctx.fillStyle = '#8a5a33';
  ctx.fillRect(60, 380, 180, 150);
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(60, 380, 180, 10);
  ctx.fillStyle = '#b03a2e';
  ctx.beginPath();
  ctx.moveTo(40, 384);
  ctx.lineTo(150, 300);
  ctx.lineTo(260, 384);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#3a2415';
  ctx.fillRect(130, 440, 40, 90);
  ctx.fillStyle = '#f5e6a3';
  circle(ctx, 152, 486, 3);
  ctx.fill();
  ctx.fillStyle = '#7ab8e8';
  ctx.fillRect(84, 410, 36, 36);
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(100, 410, 4, 36);
  ctx.fillRect(84, 426, 36, 4);
  // Surfboard leaning on the shack.
  drawSurfboard(ctx, 268, 400, '#2e6db0');
  // Palm tree.
  ctx.fillStyle = '#6b4423';
  ctx.beginPath();
  ctx.moveTo(500, 530);
  ctx.quadraticCurveTo(510, 420, 496, 350);
  ctx.lineTo(512, 350);
  ctx.quadraticCurveTo(524, 430, 520, 530);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3a8a4a';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  for (const [dx, dy, cx, cy] of [
    [-58, -18, -40, -46], [-30, -44, -8, -58], [6, -48, 26, -56],
    [44, -30, 58, -44], [52, 2, 62, -14], [-48, 8, -58, -8],
  ]) {
    ctx.beginPath();
    ctx.moveTo(504, 350);
    ctx.quadraticCurveTo(504 + cx, 350 + cy, 504 + dx, 350 + dy);
    ctx.stroke();
  }
  // Three coconuts.
  ctx.fillStyle = '#5a3a22';
  circle(ctx, 496, 356, 8); ctx.fill();
  circle(ctx, 512, 360, 8); ctx.fill();
  circle(ctx, 504, 368, 8); ctx.fill();
  // Bucket and spade, upright.
  ctx.fillStyle = '#c0392b';
  ctx.beginPath();
  ctx.moveTo(330, 520);
  ctx.lineTo(366, 520);
  ctx.lineTo(360, 556);
  ctx.lineTo(336, 556);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a2a20';
  ctx.fillRect(330, 520, 36, 6);
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(372, 512);
  ctx.lineTo(392, 540);
  ctx.stroke();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.moveTo(392, 540);
  ctx.lineTo(404, 556);
  ctx.lineTo(388, 556);
  ctx.closePath();
  ctx.fill();
  // Crab with two claws.
  drawCrab(ctx, 470, 540, true);
  // Shells scattered on the sand.
  drawShell(ctx, 140, 560, '#f7ead0');
  drawShell(ctx, 250, 576, '#e8a4a4');
  drawShell(ctx, 420, 580, '#f7ead0');
}

function drawSurfboard(ctx, x, y, stripe) {
  ctx.fillStyle = '#f7ead0';
  ctx.beginPath();
  ctx.ellipse(x, y, 20, 78, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(0.25);
  ctx.fillStyle = stripe;
  ctx.fillRect(-20, -20, 40, 14);
  ctx.fillRect(-20, 10, 40, 14);
  ctx.restore();
}

function drawCrab(ctx, x, y, twoClaws) {
  ctx.fillStyle = '#c0392b';
  ctx.beginPath();
  ctx.ellipse(x, y, 22, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  // Legs.
  ctx.strokeStyle = '#c0392b';
  ctx.lineWidth = 3;
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(x + s * 16, y - 4 + i * 6);
      ctx.lineTo(x + s * 32, y - 10 + i * 8);
      ctx.stroke();
    }
  }
  // Claws: two on the left panel, one on the right.
  circle(ctx, x - 30, y - 14, 8);
  ctx.fill();
  if (twoClaws) {
    circle(ctx, x + 30, y - 14, 8);
    ctx.fill();
  }
  // Eyes on stalks.
  ctx.strokeStyle = '#c0392b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 8, y - 12);
  ctx.lineTo(x - 8, y - 24);
  ctx.moveTo(x + 8, y - 12);
  ctx.lineTo(x + 8, y - 24);
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  circle(ctx, x - 8, y - 26, 4); ctx.fill();
  circle(ctx, x + 8, y - 26, 4); ctx.fill();
  ctx.fillStyle = '#2e1f14';
  circle(ctx, x - 8, y - 26, 2); ctx.fill();
  circle(ctx, x + 8, y - 26, 2); ctx.fill();
}

function drawShell(ctx, x, y, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, 12, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.2)';
  ctx.lineWidth = 1.5;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + i * 9, y - 11);
    ctx.stroke();
  }
}

const beachDiffs = [
  {
    x: 90, y: 80, r: 36, label: 'sunglasses on the sun',
    apply(ctx) {
      ctx.fillStyle = '#2e1f14';
      rr(ctx, 66, 70, 20, 12, 5);
      ctx.fill();
      rr(ctx, 94, 70, 20, 12, 5);
      ctx.fill();
      ctx.fillRect(86, 74, 8, 3);
    },
  },
  {
    x: 500, y: 526, r: 26, label: "the crab's missing claw",
    apply(ctx) {
      ctx.fillStyle = '#e8d29a';
      circle(ctx, 500, 526, 12);
      ctx.fill();
      drawCrab(ctx, 470, 540, false);
    },
  },
  {
    x: 268, y: 400, r: 30, label: 'the surfboard stripe colour',
    apply(ctx) {
      drawSurfboard(ctx, 268, 400, '#c0392b');
    },
  },
  {
    x: 200, y: 560, r: 20, label: 'an extra shell',
    apply(ctx) {
      drawShell(ctx, 200, 560, '#b8d9e8');
    },
  },
  {
    x: 442, y: 274, r: 28, label: 'the sail colour',
    apply(ctx) {
      ctx.fillStyle = '#d9a441';
      ctx.beginPath();
      ctx.moveTo(424, 248);
      ctx.lineTo(424, 300);
      ctx.lineTo(460, 300);
      ctx.closePath();
      ctx.fill();
    },
  },
  {
    x: 504, y: 362, r: 22, label: 'a missing coconut',
    apply(ctx) {
      ctx.fillStyle = '#6b4423';
      ctx.beginPath();
      ctx.moveTo(500, 530);
      ctx.quadraticCurveTo(510, 420, 496, 350);
      ctx.lineTo(512, 350);
      ctx.quadraticCurveTo(524, 430, 520, 530);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#5a3a22';
      circle(ctx, 496, 356, 8); ctx.fill();
      circle(ctx, 512, 360, 8); ctx.fill();
    },
  },
  {
    x: 348, y: 538, r: 26, label: 'the tipped bucket',
    apply(ctx) {
      ctx.fillStyle = '#e8d29a';
      ctx.beginPath();
      ctx.moveTo(330, 520);
      ctx.lineTo(366, 520);
      ctx.lineTo(360, 556);
      ctx.lineTo(336, 556);
      ctx.closePath();
      ctx.fill();
      ctx.save();
      ctx.translate(348, 540);
      ctx.rotate(Math.PI / 2);
      ctx.fillStyle = '#c0392b';
      ctx.beginPath();
      ctx.moveTo(-18, -18);
      ctx.lineTo(18, -18);
      ctx.lineTo(12, 18);
      ctx.lineTo(-12, 18);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    },
  },
];

// ---- Scene 6: Starlight Observatory -----------------------------------------

function drawObservatoryBase(ctx) {
  // Night sky full of stars.
  ctx.fillStyle = '#141a33';
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  ctx.fillStyle = '#ffffff';
  const starSpots = [
    [40, 60], [120, 40], [200, 80], [280, 44], [360, 70], [440, 40],
    [520, 80], [560, 50], [80, 130], [160, 110], [250, 140], [330, 120],
    [410, 150], [480, 120], [540, 160], [60, 200], [150, 190], [560, 210],
  ];
  for (const [sx, sy] of starSpots) {
    circle(ctx, sx, sy, 2);
    ctx.fill();
  }
  // The Plough: seven bright stars joined by faint lines.
  const plough = [[90, 90], [130, 78], [168, 82], [204, 96], [150, 118], [186, 128], [214, 142]];
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(plough[0][0], plough[0][1]);
  for (let i = 1; i < 4; i++) ctx.lineTo(plough[i][0], plough[i][1]);
  ctx.moveTo(plough[1][0], plough[1][1]);
  ctx.lineTo(plough[4][0], plough[4][1]);
  ctx.lineTo(plough[5][0], plough[5][1]);
  ctx.lineTo(plough[6][0], plough[6][1]);
  ctx.lineTo(plough[3][0], plough[3][1]);
  ctx.stroke();
  ctx.fillStyle = '#f5e6a3';
  for (const [sx, sy] of plough) {
    circle(ctx, sx, sy, 3.5);
    ctx.fill();
  }
  // Crescent moon.
  ctx.fillStyle = '#f5e6a3';
  circle(ctx, 500, 90, 26);
  ctx.fill();
  ctx.fillStyle = '#141a33';
  circle(ctx, 510, 84, 22);
  ctx.fill();
  // Observatory dome.
  ctx.fillStyle = '#3a3a4a';
  ctx.beginPath();
  ctx.arc(300, 430, 190, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2e2e3a';
  ctx.fillRect(110, 430, 380, 14);
  // Dome slit, open to the sky.
  ctx.fillStyle = '#141a33';
  ctx.beginPath();
  ctx.moveTo(268, 250);
  ctx.lineTo(332, 250);
  ctx.lineTo(332, 430);
  ctx.lineTo(268, 430);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#4a4a5a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(268, 250); ctx.lineTo(268, 430);
  ctx.moveTo(332, 250); ctx.lineTo(332, 430);
  ctx.stroke();
  // Telescope pointing up through the slit.
  drawTelescope(ctx, 300, 430, -0.5);
  // Floor.
  ctx.fillStyle = '#23233a';
  ctx.fillRect(0, 444, PANEL_W, 156);
  ctx.fillStyle = '#2e2e4a';
  ctx.fillRect(0, 444, PANEL_W, 6);
  // Desk with star charts, right side.
  ctx.fillStyle = '#4a3423';
  ctx.fillRect(400, 470, 160, 12);
  ctx.fillRect(412, 482, 10, 60);
  ctx.fillRect(538, 482, 10, 60);
  // Two charts pinned above the desk.
  ctx.fillStyle = '#f7ead0';
  ctx.fillRect(420, 380, 56, 44);
  ctx.fillRect(486, 380, 56, 44);
  ctx.strokeStyle = '#2e6db0';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(428, 402); ctx.lineTo(448, 388); ctx.lineTo(468, 404);
  ctx.moveTo(494, 394); ctx.lineTo(514, 410); ctx.lineTo(534, 392);
  ctx.stroke();
  ctx.fillStyle = '#c0392b';
  circle(ctx, 448, 388, 3); ctx.fill();
  circle(ctx, 514, 410, 3); ctx.fill();
  // Planet model on the desk, with rings.
  drawPlanetModel(ctx, 430, 462, true);
  // Mug on the desk.
  drawMug(ctx, 520, 458, '#b03a2e');
  // Desk lamp, on.
  ctx.fillStyle = 'rgba(245, 200, 90, 0.18)';
  circle(ctx, 470, 480, 40);
  ctx.fill();
  ctx.strokeStyle = '#2e2e2e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(470, 470);
  ctx.lineTo(470, 440);
  ctx.stroke();
  drawLampShade(ctx, 470, 432, '#e8a83c');
  // Rug under the telescope.
  ctx.fillStyle = '#5a2e4a';
  ctx.beginPath();
  ctx.ellipse(300, 560, 130, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a4a6a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(300, 560, 95, 18, 0, 0, Math.PI * 2);
  ctx.stroke();
}

function drawTelescope(ctx, x, y, angle) {
  // y is the base; the tube leans by `angle` from vertical.
  ctx.fillStyle = '#2e2e3a';
  ctx.beginPath();
  ctx.moveTo(x - 26, y);
  ctx.lineTo(x + 26, y);
  ctx.lineTo(x + 14, y - 26);
  ctx.lineTo(x - 14, y - 26);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.translate(x, y - 26);
  ctx.rotate(angle);
  ctx.fillStyle = '#c8c8d8';
  rr(ctx, -11, -150, 22, 150, 8);
  ctx.fill();
  ctx.fillStyle = '#2e6db0';
  rr(ctx, -14, -158, 28, 22, 6);
  ctx.fill();
  ctx.fillStyle = '#9ec8e8';
  circle(ctx, 0, -152, 8);
  ctx.fill();
  ctx.restore();
}

function drawPlanetModel(ctx, x, y, rings) {
  ctx.fillStyle = '#8a6a4a';
  ctx.fillRect(x - 2, y, 4, 10);
  ctx.fillStyle = '#d9a441';
  circle(ctx, x, y - 12, 12);
  ctx.fill();
  ctx.fillStyle = '#b03a2e';
  ctx.beginPath();
  ctx.ellipse(x, y - 12, 12, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  if (rings) {
    ctx.strokeStyle = '#f5e6a3';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(x, y - 12, 20, 6, -0.2, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawMug(ctx, x, y, color) {
  ctx.fillStyle = color;
  rr(ctx, x, y, 22, 20, 3);
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x + 22, y + 10, 6, -Math.PI / 2, Math.PI / 2, false);
  ctx.stroke();
}

const observatoryDiffs = [
  {
    x: 430, y: 450, r: 24, label: 'the rings on the planet model',
    apply(ctx) {
      drawPlanetModel(ctx, 430, 462, false);
    },
  },
  {
    x: 300, y: 320, r: 30, label: 'the telescope angle',
    apply(ctx) {
      // Repaint the dome patch, then draw the telescope leaning the other way.
      ctx.fillStyle = '#3a3a4a';
      ctx.beginPath();
      ctx.arc(300, 430, 190, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#141a33';
      ctx.beginPath();
      ctx.moveTo(268, 250);
      ctx.lineTo(332, 250);
      ctx.lineTo(332, 430);
      ctx.lineTo(268, 430);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#4a4a5a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(268, 250); ctx.lineTo(268, 430);
      ctx.moveTo(332, 250); ctx.lineTo(332, 430);
      ctx.stroke();
      drawTelescope(ctx, 300, 430, 0.5);
    },
  },
  {
    x: 214, y: 142, r: 20, label: 'a missing star of the Plough',
    apply(ctx) {
      ctx.fillStyle = '#141a33';
      circle(ctx, 214, 142, 6);
      ctx.fill();
    },
  },
  {
    x: 514, y: 402, r: 26, label: 'a chart turned over',
    apply(ctx) {
      ctx.fillStyle = '#e8dcc0';
      ctx.fillRect(486, 380, 56, 44);
      ctx.strokeStyle = '#8a7a5a';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(494, 388); ctx.lineTo(534, 388);
      ctx.moveTo(494, 398); ctx.lineTo(534, 398);
      ctx.moveTo(494, 408); ctx.lineTo(520, 408);
      ctx.stroke();
    },
  },
  {
    x: 470, y: 432, r: 26, label: 'the desk lamp off',
    apply(ctx) {
      ctx.fillStyle = '#23233a';
      ctx.fillRect(428, 438, 84, 44);
      ctx.strokeStyle = '#2e2e2e';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(470, 470);
      ctx.lineTo(470, 440);
      ctx.stroke();
      drawLampShade(ctx, 470, 432, '#6a6a6a');
    },
  },
  {
    x: 531, y: 468, r: 20, label: 'the mug colour',
    apply(ctx) {
      drawMug(ctx, 520, 458, '#2e6db0');
    },
  },
  {
    x: 500, y: 90, r: 28, label: 'the moon phase',
    apply(ctx) {
      ctx.fillStyle = '#141a33';
      circle(ctx, 500, 90, 28);
      ctx.fill();
      ctx.fillStyle = '#f5e6a3';
      circle(ctx, 500, 90, 26);
      ctx.fill();
    },
  },
];

// ---- The six scenes, in play order ------------------------------------------

export const SCENES = [
  {
    id: 'library',
    name: 'Cosy Library',
    tagline: 'Rain on the window, a cat on the rug.',
    time: 150,
    draw: drawLibraryBase,
    differences: libraryDiffs,
  },
  {
    id: 'garden',
    name: 'Garden at Dusk',
    tagline: 'The sun is setting over the garden.',
    time: 150,
    draw: drawGardenBase,
    differences: gardenDiffs,
  },
  {
    id: 'kitchen',
    name: "Baker's Kitchen",
    tagline: 'Fresh cupcakes — but something moved.',
    time: 135,
    draw: drawKitchenBase,
    differences: kitchenDiffs,
  },
  {
    id: 'workshop',
    name: 'The Workshop',
    tagline: 'Tools, gears and a rocket poster.',
    time: 135,
    draw: drawWorkshopBase,
    differences: workshopDiffs,
  },
  {
    id: 'beach',
    name: 'Beach Shack',
    tagline: 'Sand, surf and a one-clawed crab.',
    time: 120,
    draw: drawBeachBase,
    differences: beachDiffs,
  },
  {
    id: 'observatory',
    name: 'Starlight Observatory',
    tagline: 'The stars are out tonight.',
    time: 120,
    draw: drawObservatoryBase,
    differences: observatoryDiffs,
  },
];
