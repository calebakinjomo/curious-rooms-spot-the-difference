// game.js — the state machine of Curious Rooms.
// Screens: title, play, paused, clear, over. The game owns the timer,
// the found differences, hints, wrong clicks, score and stars, and hands
// render.js everything it needs to draw one frame.

import { SCENES } from './scenes.js';

export const POINTS_PER_FIND = 100;
export const TIME_BONUS_PER_SECOND = 5;
export const WRONG_CLICK_PENALTY = 5;
export const HINT_COST = 10;
export const HINTS_PER_LEVEL = 3;

export class Game {
  constructor(sounds) {
    this.sounds = sounds;
    this.scenes = SCENES;
    this.screen = 'title';
    this.level = 0;
    this.score = 0;
    this.levelScore = 0;
    this.clearBonus = 0;
    this.stars = 0;
    this.muted = false;
    this.timeLeft = 0;
    this.found = [];
    this.wrongMarks = [];
    this.hintsLeft = HINTS_PER_LEVEL;
    this.hintDiff = null;
    this.hintUntil = 0;
    this.mistakes = 0;
    this.hintsUsed = 0;
    this.titleChoice = 0;
    this.frozen = false; // shot mode: the clock never ticks
    this.time = 0;
    this.lastTickSecond = -1; // whole second the low-time tick last fired on
    this.startLevel(0, true);
  }

  scene() {
    return this.scenes[this.level];
  }

  remaining() {
    return this.scene().differences.length - this.found.length;
  }

  get foundCount() {
    return this.found.length;
  }

  startLevel(index, toTitle = false) {
    this.level = index;
    this.found = [];
    this.wrongMarks = [];
    this.hintsLeft = HINTS_PER_LEVEL;
    this.hintDiff = null;
    this.hintUntil = 0;
    this.mistakes = 0;
    this.hintsUsed = 0;
    this.levelScore = 0;
    this.clearBonus = 0;
    this.stars = 0;
    this.timeLeft = this.scene().time;
    this.lastTickSecond = -1;
    this.screen = toTitle ? 'title' : 'play';
  }

  startGame(index = 0) {
    this.score = 0;
    this.startLevel(index);
    this.sounds.start();
  }

  toggleMute() {
    this.muted = !this.muted;
    this.sounds.setMuted(this.muted);
    return this.muted;
  }

  togglePause() {
    if (this.screen === 'play') {
      this.screen = 'paused';
      this.sounds.click();
    } else if (this.screen === 'paused') {
      this.screen = 'play';
      this.sounds.click();
    }
  }

  restartLevel() {
    const keepScore = this.score - this.levelScore;
    this.score = keepScore;
    this.startLevel(this.level);
    this.sounds.start();
  }

  nextLevel() {
    if (this.level < this.scenes.length - 1) {
      this.startLevel(this.level + 1);
      this.sounds.start();
    } else {
      this.startGame(0);
    }
  }

  // A click at panel coordinates (either picture). Returns what happened.
  clickAt(panel, x, y) {
    if (this.screen === 'title') {
      // Title clicks arrive as stage coordinates; main.js routes them
      // to clickTitleStage. A panel click cannot happen on the title.
      return 'none';
    }
    if (this.screen === 'paused') {
      this.togglePause();
      return 'resume';
    }
    if (this.screen === 'clear') {
      this.nextLevel();
      return 'next';
    }
    if (this.screen === 'over') {
      this.restartLevel();
      return 'retry';
    }
    if (this.screen !== 'play') return 'none';

    const scene = this.scene();
    for (const diff of scene.differences) {
      if (this.found.includes(diff)) continue;
      const dx = x - diff.x;
      const dy = y - diff.y;
      if (dx * dx + dy * dy <= diff.r * diff.r) {
        this.found.push(diff);
        this.score += POINTS_PER_FIND;
        this.levelScore += POINTS_PER_FIND;
        this.sounds.found();
        if (this.found.length === scene.differences.length) {
          this.clearLevel();
        }
        return 'found';
      }
    }
    // Wrong click: a red X and five seconds off the clock.
    // The mark keeps its panel so render can place it on the stage.
    this.wrongMarks.push({ panel, x, y, at: this.time });
    this.wrongMarks = this.wrongMarks.filter((m) => this.time - m.at < 1);
    this.timeLeft = Math.max(0, this.timeLeft - WRONG_CLICK_PENALTY);
    this.mistakes += 1;
    this.sounds.wrong();
    if (this.timeLeft <= 0) this.gameOver();
    return 'wrong';
  }

  // Title clicks arrive as stage coordinates; resolve them here.
  clickTitleStage(sx, sy) {
    for (let i = 0; i < 6; i++) {
      const cx = 140 + (i % 3) * 340;
      const cy = 320 + Math.floor(i / 3) * 150;
      if (sx >= cx && sx <= cx + 300 && sy >= cy && sy <= cy + 120) {
        this.titleChoice = i;
        this.startGame(i);
        return true;
      }
    }
    return false;
  }

  useHint() {
    if (this.screen !== 'play') return false;
    if (this.hintsLeft <= 0) {
      this.sounds.denied();
      return false;
    }
    const unfound = this.scene().differences.filter((d) => !this.found.includes(d));
    if (unfound.length === 0) return false;
    this.hintsLeft -= 1;
    this.hintsUsed += 1;
    this.timeLeft = Math.max(0, this.timeLeft - HINT_COST);
    this.hintDiff = unfound[Math.floor(unfound.length / 2)];
    this.hintUntil = this.time + 3;
    this.sounds.hint();
    if (this.timeLeft <= 0) this.gameOver();
    return true;
  }

  clearLevel() {
    this.clearBonus = Math.floor(this.timeLeft) * TIME_BONUS_PER_SECOND;
    this.score += this.clearBonus;
    this.levelScore += this.clearBonus;
    this.stars = this.mistakes === 0 && this.hintsUsed === 0 ? 3 : this.mistakes <= 1 && this.hintsUsed === 0 ? 2 : 1;
    this.screen = 'clear';
    this.sounds.win();
  }

  gameOver() {
    this.timeLeft = 0;
    this.screen = 'over';
    this.sounds.lose();
  }

  key(key) {
    const k = key.toLowerCase();
    if (k === 'm') {
      this.toggleMute();
      return;
    }
    if (this.screen === 'title') {
      if (k >= '1' && k <= '6') {
        this.titleChoice = Number(k) - 1;
        this.startGame(this.titleChoice);
      }
      return;
    }
    if (k >= '1' && k <= '6') {
      this.startGame(Number(k) - 1);
      return;
    }
    if (k === 'p' || key === 'Escape') {
      this.togglePause();
      return;
    }
    if (this.screen === 'clear' && (k === 'n' || key === 'Enter')) {
      this.nextLevel();
      return;
    }
    if (this.screen === 'over' && k === 'r') {
      this.restartLevel();
      return;
    }
    if (this.screen !== 'play') return;
    if (k === 'h') this.useHint();
    else if (k === 'r') this.restartLevel();
  }

  // Advance the clock by dt seconds. Shot mode freezes it.
  update(dt) {
    this.time += dt;
    if (this.frozen) return;
    if (this.screen === 'play') {
      this.timeLeft -= dt;
      // Low-time warning: one tick per second for the last ten seconds.
      if (this.timeLeft <= 10 && this.timeLeft > 0) {
        const whole = Math.ceil(this.timeLeft);
        if (whole !== this.lastTickSecond) {
          this.lastTickSecond = whole;
          this.sounds.tick();
        }
      }
      if (this.timeLeft <= 0) this.gameOver();
    }
    this.wrongMarks = this.wrongMarks.filter((m) => this.time - m.at < 1);
  }

  // Deterministic demo states for screenshots, driven by ?shot=.
  applyShot(kind) {
    this.frozen = true;
    if (kind === 'start') {
      this.startLevel(0, true);
      this.titleChoice = 0;
      this.time = 1.2;
      return;
    }
    if (kind === 'cover') {
      this.startLevel(0);
      this.time = 4;
      this.timeLeft = 117;
      this.score = 300;
      this.levelScore = 300;
      for (let i = 0; i < 3; i++) this.found.push(this.scene().differences[i]);
      return;
    }
    if (kind === 'level3') {
      this.startLevel(2);
      this.time = 4;
      this.timeLeft = 96;
      this.score = 200;
      this.levelScore = 200;
      for (let i = 0; i < 2; i++) this.found.push(this.scene().differences[i]);
      return;
    }
    if (kind === 'win') {
      this.startLevel(0);
      this.time = 4;
      this.timeLeft = 83;
      this.score = 1115;
      this.levelScore = 1115;
      this.clearBonus = 415;
      this.stars = 3;
      this.found = [...this.scene().differences];
      this.screen = 'clear';
      return;
    }
    this.startLevel(0, true);
  }
}
