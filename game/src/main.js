// main.js — bootstrap for Curious Rooms.
// Sets up the canvas, the game and its sounds, wires mouse and keyboard,
// and runs the frame loop. Deterministic screenshot states come from the
// URL: ?shot=cover (scene 1, 3 of 7 found), ?shot=start (title screen),
// ?shot=level3 (scene 3, 2 of 7 found), ?shot=win (level-clear screen).

import { Game } from './game.js';
import { Sounds } from './audio.js';
import { render, stageToPanel, STAGE_W, STAGE_H } from './render.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const sounds = new Sounds();
const game = new Game(sounds);

if (shot) game.applyShot(shot);
else {
  // Deep-link straight into a room: ?level=1..6.
  const level = Number(params.get('level'));
  if (Number.isInteger(level) && level >= 1 && level <= 6) game.startGame(level - 1);
}

function fitCanvas() {
  // The stage is a fixed 1280x800; CSS scales it to the window while
  // keeping the aspect ratio, so clicks map back cleanly.
  const scale = Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H);
  canvas.style.width = `${Math.floor(STAGE_W * scale)}px`;
  canvas.style.height = `${Math.floor(STAGE_H * scale)}px`;
}

function announce() {
  if (!status) return;
  if (game.screen === 'title') {
    status.textContent = 'Curious Rooms, spot the difference. Choose a room to start.';
  } else {
    status.textContent =
      `${game.scene().name}. ${game.remaining()} differences remaining. ` +
      `Score ${game.score}. ${Math.ceil(game.timeLeft)} seconds left.`;
  }
}

canvas.addEventListener('pointerdown', (event) => {
  sounds.ensure();
  const rect = canvas.getBoundingClientRect();
  const sx = ((event.clientX - rect.left) / rect.width) * STAGE_W;
  const sy = ((event.clientY - rect.top) / rect.height) * STAGE_H;
  if (game.screen === 'title') {
    game.clickTitleStage(sx, sy);
  } else {
    const hit = stageToPanel(sx, sy);
    if (hit) game.clickAt(hit.panel, hit.x, hit.y);
  }
  announce();
});

window.addEventListener('keydown', (event) => {
  if (event.key === ' ') event.preventDefault();
  sounds.ensure();
  game.key(event.key);
  announce();
});

window.addEventListener('resize', fitCanvas);
fitCanvas();
announce();

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  game.update(dt);
  render(ctx, game, game.time);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// A hook the maker uses while play-testing: window.__game.
window.__game = game;
