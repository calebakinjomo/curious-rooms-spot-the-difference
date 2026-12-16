// audio.js — every sound in Curious Rooms is synthesised with WebAudio.
// No audio files, no network: short oscillators and a little noise.

// A note table for the chimes, in Hz.
const NOTES = {
  c5: 523.25,
  d5: 587.33,
  e5: 659.25,
  g5: 783.99,
  a5: 880.0,
  c6: 1046.5,
  e6: 1318.5,
  g6: 1567.98,
};

export class Sounds {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  // The AudioContext is created on the first user gesture, so browsers
  // never block it. Calls before that are silent no-ops.
  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    return true;
  }

  setMuted(muted) {
    this.muted = muted;
  }

  tone(freq, at, dur, type = 'sine', vol = 0.16) {
    if (this.muted || !this.ensure()) return;
    const t0 = this.ctx.currentTime + at;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  // Two-note chime, rising, when a difference is found.
  found() {
    this.tone(NOTES.e5, 0, 0.22);
    this.tone(NOTES.g5, 0.07, 0.3);
    this.tone(NOTES.c6, 0.14, 0.34, 'sine', 0.12);
  }

  // Low dull thud for a wrong click.
  wrong() {
    this.tone(140, 0, 0.18, 'triangle', 0.2);
    this.tone(90, 0.02, 0.22, 'sine', 0.18);
  }

  // A soft blip for buttons and pauses.
  click() {
    this.tone(NOTES.c5, 0, 0.08, 'sine', 0.08);
  }

  // A shimmering arpeggio for a hint.
  hint() {
    this.tone(NOTES.a5, 0, 0.16, 'sine', 0.1);
    this.tone(NOTES.c6, 0.06, 0.16, 'sine', 0.1);
    this.tone(NOTES.e6, 0.12, 0.22, 'sine', 0.1);
  }

  // A short rising phrase when a level starts.
  start() {
    this.tone(NOTES.c5, 0, 0.14);
    this.tone(NOTES.e5, 0.09, 0.14);
    this.tone(NOTES.g5, 0.18, 0.2);
  }

  // A bright fanfare when a room is cleared.
  win() {
    const seq = [NOTES.c5, NOTES.e5, NOTES.g5, NOTES.c6, NOTES.e6, NOTES.g6];
    seq.forEach((f, i) => this.tone(f, i * 0.09, 0.3, 'sine', 0.14));
  }

  // A low descending phrase when time runs out.
  lose() {
    this.tone(NOTES.e5, 0, 0.3, 'triangle', 0.14);
    this.tone(NOTES.d5, 0.22, 0.3, 'triangle', 0.14);
    this.tone(NOTES.c5, 0.44, 0.5, 'triangle', 0.14);
  }

  // A short high tick for the last ten seconds of a level.
  tick() {
    this.tone(1250, 0, 0.06, 'square', 0.05);
  }

  // A flat buzz when a hint is not available.
  denied() {
    this.tone(180, 0, 0.12, 'square', 0.06);
  }
}
