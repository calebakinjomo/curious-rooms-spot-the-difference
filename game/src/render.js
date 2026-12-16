// render.js — draws every frame of Curious Rooms on one canvas.
// The page is a fixed 1280x800 stage, scaled by CSS to fit the window:
// a header bar, two scene panels side by side, and a footer of controls.
// Title, level-clear and game-over screens are drawn here too, so the
// screenshots the maker takes are renders of this same code.

import { PANEL_W, PANEL_H } from './scenes.js';

export const STAGE_W = 1280;
export const STAGE_H = 800;

// Panel placement on the stage.
export const PANEL_X = [40, 640];
export const PANEL_Y = 92;

const GOLD = '#f5c65a';
const CREAM = '#f7ead0';
const INK = '#241a12';

function panelToStage(panel, x, y) {
  return { x: PANEL_X[panel] + x, y: PANEL_Y + y };
}

export function stageToPanel(sx, sy) {
  for (let p = 0; p < 2; p++) {
    const lx = sx - PANEL_X[p];
    const ly = sy - PANEL_Y;
    if (lx >= 0 && lx <= PANEL_W && ly >= 0 && ly <= PANEL_H) {
      return { panel: p, x: lx, y: ly };
    }
  }
  return null;
}

function drawPanelFrame(ctx, panel, label) {
  const x = PANEL_X[panel];
  const y = PANEL_Y;
  // The dark border is painted first; the scene is drawn over it, so the
  // frame survives only as a 6px edge around the picture.
  ctx.fillStyle = '#1a120b';
  ctx.fillRect(x - 6, y - 6, PANEL_W + 12, PANEL_H + 12);
  ctx.fillStyle = '#f7ead0';
  ctx.font = 'bold 15px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(label, x, y - 14);
}

// A gold ring around a found difference, on one panel.
function drawFoundRing(ctx, panel, diff, time) {
  const p = panelToStage(panel, diff.x, diff.y);
  const pulse = 1 + Math.sin(time * 4) * 0.06;
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(p.x, p.y, diff.r * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(245, 198, 90, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(p.x, p.y, diff.r * pulse + 6, 0, Math.PI * 2);
  ctx.stroke();
  // Check mark.
  ctx.strokeStyle = '#2e7a2e';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(p.x - 8, p.y);
  ctx.lineTo(p.x - 2, p.y + 6);
  ctx.lineTo(p.x + 9, p.y - 7);
  ctx.stroke();
}

function drawWrongMark(ctx, mark, time) {
  const age = time - mark.at;
  if (age > 0.9) return;
  const p = panelToStage(mark.panel, mark.x, mark.y);
  const alpha = 1 - age / 0.9;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = '#d94a3a';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(p.x - 11, p.y - 11);
  ctx.lineTo(p.x + 11, p.y + 11);
  ctx.moveTo(p.x + 11, p.y - 11);
  ctx.lineTo(p.x - 11, p.y + 11);
  ctx.stroke();
  ctx.restore();
}

function drawHintPulse(ctx, panel, diff, time) {
  if (!diff) return;
  const p = panelToStage(panel, diff.x, diff.y);
  const pulse = 1 + Math.sin(time * 7) * 0.18;
  ctx.strokeStyle = 'rgba(245, 198, 90, 0.9)';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.arc(p.x, p.y, diff.r * pulse + 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawHeader(ctx, game, time) {
  // Top bar.
  ctx.fillStyle = '#241a12';
  ctx.fillRect(0, 0, STAGE_W, 64);
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('Curious Rooms', 40, 42);
  ctx.fillStyle = '#c8b898';
  ctx.font = '16px Georgia, serif';
  ctx.fillText('— spot the difference', 232, 42);

  const scene = game.scene();
  ctx.fillStyle = CREAM;
  ctx.font = 'bold 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`Level ${game.level + 1} · ${scene.name}`, 640, 34);
  ctx.font = '14px sans-serif';
  ctx.fillStyle = '#c8b898';
  ctx.fillText(scene.tagline, 640, 54);

  // Timer.
  const remain = Math.max(0, game.timeLeft);
  const mm = Math.floor(remain / 60);
  const ss = Math.floor(remain % 60).toString().padStart(2, '0');
  const low = remain <= 15;
  // Low-time warning: the readout stays red and pulses in size.
  const pulse = low ? 1 + Math.sin(time * 6) * 0.08 : 1;
  ctx.fillStyle = low ? '#d94a3a' : CREAM;
  ctx.font = `bold ${Math.round(24 * pulse)}px sans-serif`;
  ctx.textAlign = 'right';
  ctx.fillText(`${mm}:${ss}`, 1000, 42);
  // Timer bar.
  const frac = remain / scene.time;
  ctx.fillStyle = '#3a2c1e';
  ctx.fillRect(820, 52, 200, 6);
  ctx.fillStyle = low ? '#d94a3a' : GOLD;
  ctx.fillRect(820, 52, 200 * frac, 6);

  // Score and remaining counter.
  ctx.fillStyle = CREAM;
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`Score ${game.score}`, 1240, 30);
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 18px sans-serif';
  const left = game.remaining();
  ctx.fillText(`${left} remaining`, 1240, 54);
  ctx.textAlign = 'left';

  // Level pips, left of the timer so they never touch the score.
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i < game.level ? GOLD : i === game.level ? '#f7ead0' : '#5a4a35';
    circle(ctx, 820 + i * 22, 26, 6);
    ctx.fill();
  }
}

function circle(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
}

// Word-wrap centred text into at most two lines.
function wrapText(ctx, text, cx, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  lines.push(line);
  lines.slice(0, 2).forEach((ln, i) => ctx.fillText(ln, cx, y + i * lineHeight));
}

function drawFooter(ctx, game) {
  ctx.fillStyle = '#c8b898';
  ctx.font = '15px sans-serif';
  ctx.textAlign = 'center';
  const hints = game.hintsLeft;
  ctx.fillText(
    `Click a difference in either picture  ·  H hint (${hints} left, −10s)  ·  P pause  ·  M ${game.muted ? 'unmute' : 'mute'}  ·  R restart level  ·  1–6 level select`,
    640, 730,
  );
  ctx.fillStyle = '#8a7a5a';
  ctx.font = '13px sans-serif';
  ctx.fillText(
    'A wrong click costs 5 seconds. Find all 7 to clear the room — 100 points each, plus 5 per second left.',
    640, 754,
  );
  ctx.textAlign = 'left';
}

function drawPlayScene(ctx, game, time) {
  const scene = game.scene();
  for (let p = 0; p < 2; p++) {
    // Frame first (its dark fill is the panel's border), then the picture.
    drawPanelFrame(ctx, p, p === 0 ? 'PICTURE A' : 'PICTURE B');
    ctx.save();
    ctx.beginPath();
    ctx.rect(PANEL_X[p], PANEL_Y, PANEL_W, PANEL_H);
    ctx.clip();
    ctx.translate(PANEL_X[p], PANEL_Y);
    scene.draw(ctx);
    if (p === 1) {
      for (const diff of scene.differences) diff.apply(ctx);
    }
    ctx.restore();
  }
  // Found rings on both panels.
  for (const diff of game.found) {
    drawFoundRing(ctx, 0, diff, time);
    drawFoundRing(ctx, 1, diff, time);
  }
  // Hint pulse on the unfound difference.
  if (game.hintDiff && time < game.hintUntil) {
    drawHintPulse(ctx, 0, game.hintDiff, time);
    drawHintPulse(ctx, 1, game.hintDiff, time);
  }
  // Wrong-click marks.
  for (const mark of game.wrongMarks) drawWrongMark(ctx, mark, time);
}

// ---- Screens ----------------------------------------------------------------

function drawTitleScreen(ctx, game, time) {
  ctx.fillStyle = '#241a12';
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  // Faint stars.
  ctx.fillStyle = 'rgba(245, 198, 90, 0.5)';
  for (let i = 0; i < 40; i++) {
    const x = (i * 173) % 1280;
    const y = (i * 97) % 800;
    circle(ctx, x, y, 1.6);
    ctx.fill();
  }
  ctx.textAlign = 'center';
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 72px Georgia, serif';
  ctx.fillText('Curious Rooms', 640, 180);
  ctx.fillStyle = CREAM;
  ctx.font = '28px Georgia, serif';
  ctx.fillText('Spot the Difference', 640, 228);
  ctx.fillStyle = '#c8b898';
  ctx.font = '18px sans-serif';
  ctx.fillText('Two pictures. Seven differences. One sharp pair of eyes.', 640, 268);

  // Room cards.
  for (let i = 0; i < 6; i++) {
    const scene = game.scenes[i];
    const x = 140 + (i % 3) * 340;
    const y = 320 + Math.floor(i / 3) * 150;
    ctx.fillStyle = '#3a2c1e';
    ctx.fillRect(x, y, 300, 120);
    ctx.strokeStyle = i === game.titleChoice ? GOLD : '#5a4a35';
    ctx.lineWidth = i === game.titleChoice ? 3 : 1.5;
    ctx.strokeRect(x, y, 300, 120);
    ctx.fillStyle = GOLD;
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(`${i + 1} · ${scene.name}`, x + 150, y + 34);
    ctx.fillStyle = CREAM;
    ctx.font = '14px sans-serif';
    wrapText(ctx, scene.tagline, x + 150, y + 58, 280, 17);
    ctx.fillStyle = '#c8b898';
    ctx.font = '13px sans-serif';
    ctx.fillText(`7 differences · ${Math.floor(scene.time / 60)}:${String(scene.time % 60).padStart(2, '0')} on the clock`, x + 150, y + 100);
  }
  ctx.textAlign = 'left';

  ctx.fillStyle = CREAM;
  ctx.font = '18px sans-serif';
  ctx.textAlign = 'center';
  const blink = Math.floor(time * 1.5) % 2 === 0;
  if (blink) ctx.fillText('Click a room, or press 1–6 to start', 640, 660);
  ctx.fillStyle = '#8a7a5a';
  ctx.font = '14px sans-serif';
  ctx.fillText('Click a difference in either picture. Wrong clicks cost 5 seconds. H is a hint, P pauses, M mutes.', 640, 700);
  ctx.textAlign = 'left';
}

function drawStars(ctx, cx, y, stars, time) {
  for (let i = 0; i < 3; i++) {
    const x = cx + (i - 1) * 70;
    const lit = i < stars;
    ctx.fillStyle = lit ? GOLD : '#5a4a35';
    ctx.save();
    ctx.translate(x, y);
    const scale = lit ? 1 + Math.sin(time * 3 + i) * 0.06 : 1;
    ctx.scale(scale, scale);
    ctx.beginPath();
    for (let k = 0; k < 10; k++) {
      const rad = k % 2 === 0 ? 26 : 11;
      const a = (k * Math.PI) / 5 - Math.PI / 2;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

function drawClearScreen(ctx, game, time) {
  dimStage(ctx);
  ctx.textAlign = 'center';
  ctx.fillStyle = GOLD;
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText('Room Cleared!', 640, 220);
  ctx.fillStyle = CREAM;
  ctx.font = '22px sans-serif';
  ctx.fillText(`${game.scene().name} — all 7 differences found`, 640, 262);
  drawStars(ctx, 640, 350, game.stars, time);
  ctx.fillStyle = CREAM;
  ctx.font = '20px sans-serif';
  const bonus = game.clearBonus;
  ctx.fillText(`Time bonus +${bonus}  ·  Level score ${game.levelScore}`, 640, 430);
  ctx.fillText(`Total score ${game.score}`, 640, 464);
  ctx.fillStyle = '#c8b898';
  ctx.font = '16px sans-serif';
  const last = game.level === game.scenes.length - 1;
  if (last) {
    ctx.fillText('That was the last room — you found every difference in the house!', 640, 520);
    ctx.fillText('Press Enter or click to play again from the start.', 640, 556);
  } else {
    const blink = Math.floor(time * 1.5) % 2 === 0;
    if (blink) ctx.fillText('Press N or click for the next room', 640, 520);
    ctx.fillText('Or press 1–6 to jump to any room.', 640, 556);
  }
  ctx.textAlign = 'left';
}

function drawOverScreen(ctx, game, time) {
  dimStage(ctx);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#d94a3a';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText("Time's Up!", 640, 240);
  ctx.fillStyle = CREAM;
  ctx.font = '22px sans-serif';
  ctx.fillText(`${game.scene().name} — ${game.remaining()} difference${game.remaining() === 1 ? '' : 's'} still hiding`, 640, 286);
  ctx.fillText(`Score ${game.score}`, 640, 330);
  ctx.fillStyle = '#c8b898';
  ctx.font = '16px sans-serif';
  const blink = Math.floor(time * 1.5) % 2 === 0;
  if (blink) ctx.fillText('Press R or click to try this room again', 640, 400);
  ctx.fillText('Tip: look for small things — a colour, a missing object, a hand on a clock.', 640, 440);
  ctx.textAlign = 'left';
}

function drawPausedScreen(ctx, game) {
  dimStage(ctx);
  ctx.textAlign = 'center';
  ctx.fillStyle = CREAM;
  ctx.font = 'bold 48px Georgia, serif';
  ctx.fillText('Paused', 640, 360);
  ctx.fillStyle = '#c8b898';
  ctx.font = '18px sans-serif';
  ctx.fillText('Press P or click to carry on looking.', 640, 410);
  ctx.textAlign = 'left';
}

function dimStage(ctx) {
  ctx.fillStyle = 'rgba(20, 14, 8, 0.82)';
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);
}

// ---- Entry point ------------------------------------------------------------

export function render(ctx, game, time) {
  // Backdrop.
  const bg = ctx.createLinearGradient(0, 0, 0, STAGE_H);
  bg.addColorStop(0, '#2e2114');
  bg.addColorStop(1, '#1a120b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);

  if (game.screen === 'title') {
    drawTitleScreen(ctx, game, time);
    return;
  }
  drawHeader(ctx, game, time);
  drawPlayScene(ctx, game, time);
  drawFooter(ctx, game);
  if (game.screen === 'clear') drawClearScreen(ctx, game, time);
  else if (game.screen === 'over') drawOverScreen(ctx, game, time);
  else if (game.screen === 'paused') drawPausedScreen(ctx, game);
}
