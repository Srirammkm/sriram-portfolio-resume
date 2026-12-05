// Zero-dependency Web Audio API synthesizer for subtle, tactile UI micro-sounds.
// AudioContext initializes lazily on first user gesture to respect browser policies.

const STORAGE_KEY = 'portfolio-sound-enabled';

class SoundEngine {
  constructor() {
    this.ctx = null;
    const saved = localStorage.getItem(STORAGE_KEY);
    this.enabled = saved === null ? true : saved === 'true';
    this.listeners = new Set();
  }

  isEnabled() {
    return this.enabled;
  }

  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem(STORAGE_KEY, String(this.enabled));
    this.listeners.forEach((cb) => cb(this.enabled));
    if (this.enabled) {
      this.playTick(760, 0.04);
    }
    return this.enabled;
  }

  onChange(cb) {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  ensureContext() {
    if (!this.enabled) return null;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTick(freq = 620, duration = 0.025, gainPeak = 0.035) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.6, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  // Mechanical pull-chain click-clack sound
  playPullSwitch(toLight) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const click = (offset, f1, f2) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f1, now + offset);
      osc.frequency.exponentialRampToValueAtTime(f2, now + offset + 0.035);
      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.linearRampToValueAtTime(0.075, now + offset + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.045);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.05);
    };

    if (toLight) {
      click(0, 480, 740);
      click(0.055, 860, 1120);
    } else {
      click(0, 820, 520);
      click(0.055, 420, 260);
    }
  }

  playSuccess() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playTick(540, 0.045, 0.04);
    setTimeout(() => this.playTick(810, 0.06, 0.04), 55);
  }
}

export const soundFX = new SoundEngine();
