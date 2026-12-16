// Procedural Web Audio API sound effects for Diorama Twins (offline, zero assets).

class DioramaAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  _ensure() {
    if (this.muted) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playTone(freq, duration = 0.16, type = 'triangle', gainPeak = 0.14, delay = 0) {
    const ctx = this._ensure();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playFind(streak = 1) {
    // Rising marimba interval scaled by active streak
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 987.77, 1046.5];
    const base = scale[Math.min(streak - 1, scale.length - 1)];
    this.playTone(base, 0.22, 'triangle', 0.16, 0);
    this.playTone(base * 1.5, 0.26, 'sine', 0.1, 0.045);
  }

  playMiss() {
    const ctx = this._ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(168, now);
    osc.frequency.exponentialRampToValueAtTime(92, now + 0.16);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  playHint() {
    this.playTone(659.25, 0.22, 'sine', 0.1, 0);
    this.playTone(987.77, 0.28, 'sine', 0.09, 0.07);
    this.playTone(1318.5, 0.34, 'triangle', 0.07, 0.14);
  }

  playLoupe(active) {
    this.playTone(active ? 740 : 540, 0.08, 'sine', 0.07, 0);
  }

  playTick() {
    this.playTone(880, 0.045, 'square', 0.03, 0);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.34, idx % 2 === 0 ? 'triangle' : 'sine', 0.13, idx * 0.075);
    });
  }

  playTimeUp() {
    [392, 349.23, 311.13, 261.63].forEach((n, idx) => {
      this.playTone(n, 0.28, 'triangle', 0.11, idx * 0.11);
    });
  }
}

export const audio = new DioramaAudio();
