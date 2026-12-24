/**
 * Serene Web Audio API ambient wedding music engine inspired by Raga Yaman
 * (warm tanpura drone + velvety pad chords + delicate santoor/harp plucks with convolution reverb).
 * Zero external audio dependencies — works instantly offline and on every modern browser.
 * If `customAudioUrl` is provided, plays that audio file cleanly with smooth fade in/out instead.
 */

const YAMAN_SCALE_HZ = [
  293.66, // D4 (Sa)
  329.63, // E4 (Re)
  369.99, // F#4 (Ga)
  415.30, // G#4 (Ma tivra)
  440.00, // A4 (Pa)
  493.88, // B4 (Dha)
  554.37, // C#5 (Ni)
  587.33, // D5 (Sa')
  659.25, // E5 (Re')
  739.99, // F#5 (Ga')
];

// Gentle, timeless ascending/descending melodic phrases (indices into YAMAN_SCALE_HZ)
const MELODY_PHRASES: number[][] = [
  [0, 2, 4, 6, 7],
  [7, 6, 4, 2, 0],
  [2, 4, 5, 4, 2],
  [4, 6, 8, 7, 4],
  [0, 1, 2, 4, 2, 0],
  [7, 9, 8, 7, 4],
];

export class WeddingMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private droneNodes: AudioNode[] = [];
  private timers: number[] = [];
  private phraseIndex = 0;
  private noteStep = 0;
  private playing = false;
  private targetVolume = 0.24;

  // Optional custom MP3 fallback
  private audioEl: HTMLAudioElement | null = null;
  private customUrl: string;

  constructor(customAudioUrl = '') {
    this.customUrl = customAudioUrl.trim();
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);

      this.reverbNode = this.createSoftHallReverb(this.ctx, 3.4, 2.4);
      const reverbGain = this.ctx.createGain();
      reverbGain.gain.value = 0.48;
      this.reverbNode.connect(reverbGain);
      reverbGain.connect(this.masterGain);
    }
    return this.ctx;
  }

  /** Generates a silky in-memory hall impulse response for warm palace acoustics */
  private createSoftHallReverb(ctx: AudioContext, durationSec: number, decay: number): ConvolverNode {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * durationSec);
    const impulse = ctx.createBuffer(2, length, sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const channelData = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const envelope = Math.pow(1 - i / length, decay);
        // Subtle smoothed noise for velvet decay (no metallic ringing)
        channelData[i] = (Math.random() * 2 - 1) * envelope * 0.45;
      }
    }

    const convolver = ctx.createConvolver();
    convolver.buffer = impulse;
    return convolver;
  }

  private startTanpuraDrone(ctx: AudioContext): void {
    if (!this.masterGain || !this.reverbNode || this.droneNodes.length > 0) return;

    const droneBus = ctx.createGain();
    droneBus.gain.value = 0.14;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 390;
    filter.Q.value = 0.9;

    // Gentle LFO breathing across the low-pass filter (evokes tanpura overtones)
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.11;
    lfoGain.gain.value = 115;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    filter.connect(droneBus);
    droneBus.connect(this.masterGain);
    droneBus.connect(this.reverbNode);

    const droneFreqs = [146.83, 220.0, 293.66]; // D3 (Sa), A3 (Pa), D4 (Sa)
    const oscs: OscillatorNode[] = [];
    droneFreqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      osc.detune.value = idx === 2 ? 3 : -2;
      oscGain.gain.value = idx === 0 ? 0.52 : idx === 1 ? 0.28 : 0.2;
      osc.connect(oscGain);
      oscGain.connect(filter);
      osc.start();
      oscs.push(osc);
    });

    this.droneNodes = [droneBus, filter, lfo, lfoGain, ...oscs];
  }

  private playWarmPadChord(ctx: AudioContext): void {
    if (!this.masterGain || !this.reverbNode || !this.playing) return;

    const chords = [
      [146.83, 220.0, 293.66, 369.99], // Dmaj add9 feel
      [164.81, 246.94, 329.63, 440.0], // Em / sus warmth
      [185.0, 220.0, 293.66, 440.0], // F#m7 / D6
      [146.83, 220.0, 329.63, 369.99], // Dmaj9
    ];
    const chord = chords[this.phraseIndex % chords.length];
    const now = ctx.currentTime;

    chord.forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 620;

      osc.type = 'sine';
      osc.frequency.value = freq;

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.048, now + 2.4);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 8.6);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain!);
      gain.connect(this.reverbNode!);

      osc.start(now);
      osc.stop(now + 8.8);
    });

    const nextPadTimer = window.setTimeout(() => this.playWarmPadChord(ctx), 7400);
    this.timers.push(nextPadTimer);
  }

  /** Soft plucked santoor/harp chime note */
  private scheduleMelodyNote(ctx: AudioContext): void {
    if (!this.masterGain || !this.reverbNode || !this.playing) return;

    const phrase = MELODY_PHRASES[this.phraseIndex % MELODY_PHRASES.length];
    const scaleIdx = phrase[this.noteStep % phrase.length];
    const freq = YAMAN_SCALE_HZ[scaleIdx];
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const env = ctx.createGain();
    const harmEnv = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.value = freq;

    harmonic.type = 'sine';
    harmonic.frequency.value = freq * 2;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.11, now + 0.045);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

    harmEnv.gain.setValueAtTime(0.0001, now);
    harmEnv.gain.linearRampToValueAtTime(0.032, now + 0.025);
    harmEnv.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 1850;

    osc.connect(env);
    harmonic.connect(harmEnv);
    harmEnv.connect(env);
    env.connect(lowpass);
    lowpass.connect(this.masterGain);
    lowpass.connect(this.reverbNode);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 3.3);
    harmonic.stop(now + 1.5);

    this.noteStep += 1;
    let delayMs = 1350 + (this.noteStep % 3) * 380;
    if (this.noteStep >= phrase.length) {
      this.noteStep = 0;
      this.phraseIndex += 1;
      delayMs = 2600; // Serene pause between melodic phrases
    }

    const nextTimer = window.setTimeout(() => this.scheduleMelodyNote(ctx), delayMs);
    this.timers.push(nextTimer);
  }

  private clearTimers(): void {
    this.timers.forEach((id) => window.clearTimeout(id));
    this.timers = [];
  }

  public async play(): Promise<boolean> {
    if (this.playing) return true;

    // Optional custom MP3 path if configured in weddingConfig.ts
    if (this.customUrl) {
      try {
        if (!this.audioEl) {
          this.audioEl = new Audio(this.customUrl);
          this.audioEl.loop = true;
          this.audioEl.volume = 0.02;
        }
        await this.audioEl.play();
        this.playing = true;
        this.fadeAudioElement(this.targetVolume * 1.8, 1200);
        return true;
      } catch {
        // Gracefully fall back to procedural Web Audio if custom file fails
      }
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      this.playing = true;
      this.startTanpuraDrone(ctx);

      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(this.targetVolume, now + 1.8);

      this.clearTimers();
      this.playWarmPadChord(ctx);
      this.timers.push(window.setTimeout(() => this.scheduleMelodyNote(ctx), 650));
      return true;
    } catch {
      this.playing = false;
      return false;
    }
  }

  public pause(): void {
    if (!this.playing) return;
    this.playing = false;
    this.clearTimers();

    if (this.audioEl && !this.audioEl.paused) {
      this.fadeAudioElement(0, 600, () => this.audioEl?.pause());
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);
    }
  }

  public dispose(): void {
    this.clearTimers();
    this.playing = false;
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
      this.reverbNode = null;
      this.droneNodes = [];
    }
  }

  private fadeAudioElement(target: number, durationMs: number, onDone?: () => void): void {
    if (!this.audioEl) return;
    const el = this.audioEl;
    const start = el.volume;
    const delta = Math.min(1, Math.max(0, target)) - start;
    const startTime = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      el.volume = Math.min(1, Math.max(0, start + delta * t));
      if (t < 1) {
        window.requestAnimationFrame(step);
      } else if (onDone) {
        onDone();
      }
    };
    window.requestAnimationFrame(step);
  }
}
