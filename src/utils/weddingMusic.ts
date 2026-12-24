/**
 * Authentic, zero-dependency Indian Wedding BGM Engine (Web Audio API)
 * Inspired by classic royal wedding music:
 *   - Soulful Shehnai lead with nasal formant filtering, meend (pitch glides) & gentle vibrato
 *   - Whispered Tabla / Dholak 8-beat Keherwa groove (soft Bayan bass + muted Dayan rim taps)
 *   - Joyous auspicious Raga Bhupali / Yaman pentatonic phrases in D
 *   - Warm Tanpura drone (Sa–Pa–Sa) & delicate Santoor shimmer on Sam (beat 1)
 *
 * Also supports dropping a licensed MP3 into `public/audio/` and setting `customAudioUrl`.
 */

// Auspicious joyous Indian wedding scale in D (Raga Bhupali / Yaman pentatonic)
const WEDDING_SCALE_HZ = [
  293.66, // 0: D4 (Sa)
  329.63, // 1: E4 (Re)
  369.99, // 2: F#4 (Ga)
  440.00, // 3: A4 (Pa)
  493.88, // 4: B4 (Dha)
  554.37, // 5: C#5 (Ni — Yaman sweet lift)
  587.33, // 6: D5 (Sa')
  659.25, // 7: E5 (Re')
  739.99, // 8: F#5 (Ga')
];

interface ShehnaiNote {
  idx: number; // Index into WEDDING_SCALE_HZ
  beats: number; // Duration in beats (1 beat = ~520ms at ~115 BPM feel / gentle half-time)
  glide?: boolean; // Apply soulful meend pitch glide from previous note
}

// Traditional royal wedding-inspired Shehnai melodic phrases (joyful, stately & nostalgic)
const SHEHNAI_PHRASES: ShehnaiNote[][] = [
  // Opening auspicious call: Sa - Re - Ga - Pa~~ - Ga - Re - Sa
  [
    { idx: 0, beats: 1 },
    { idx: 1, beats: 0.75, glide: true },
    { idx: 2, beats: 1.25, glide: true },
    { idx: 3, beats: 2.5, glide: true },
    { idx: 2, beats: 0.75, glide: true },
    { idx: 1, beats: 0.75, glide: true },
    { idx: 0, beats: 2.2, glide: true },
  ],
  // Joyful soaring phrase: Ga - Pa - Dha - Sa'~~ - Dha - Pa
  [
    { idx: 2, beats: 1 },
    { idx: 3, beats: 1, glide: true },
    { idx: 4, beats: 1, glide: true },
    { idx: 6, beats: 2.6, glide: true },
    { idx: 4, beats: 0.8, glide: true },
    { idx: 3, beats: 2.2, glide: true },
  ],
  // Regal celebratory ornament: Pa - Dha - Ni - Sa' - Re'~~ - Sa' - Dha - Pa
  [
    { idx: 3, beats: 0.75 },
    { idx: 4, beats: 0.75, glide: true },
    { idx: 5, beats: 0.5, glide: true },
    { idx: 6, beats: 1.0, glide: true },
    { idx: 7, beats: 2.0, glide: true },
    { idx: 6, beats: 0.8, glide: true },
    { idx: 4, beats: 0.8, glide: true },
    { idx: 3, beats: 2.2, glide: true },
  ],
  // Tender closing resolution: Re - Ga - Pa - Ga - Re - Sa~~~
  [
    { idx: 1, beats: 1 },
    { idx: 2, beats: 1, glide: true },
    { idx: 3, beats: 1.5, glide: true },
    { idx: 2, beats: 1, glide: true },
    { idx: 1, beats: 1, glide: true },
    { idx: 0, beats: 3.2, glide: true },
  ],
];

const BEAT_MS = 520; // Stately ~115 BPM feel for warm royal Indian wedding Keherwa groove

export class WeddingMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private droneNodes: AudioNode[] = [];
  private timers: number[] = [];
  private phraseIndex = 0;
  private beatCount = 0;
  private lastShehnaiFreq = WEDDING_SCALE_HZ[0];
  private playing = false;
  private targetVolume = 0.28;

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
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);

      this.reverbNode = this.createPalaceHallReverb(this.ctx, 2.8, 2.5);
      const reverbGain = this.ctx.createGain();
      reverbGain.gain.value = 0.42;
      this.reverbNode.connect(reverbGain);
      reverbGain.connect(this.masterGain);
    }
    return this.ctx;
  }

  /** Silky warm palace courtyard reverb impulse */
  private createPalaceHallReverb(
    ctx: AudioContext,
    durationSec: number,
    decay: number
  ): ConvolverNode {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * durationSec);
    const impulse = ctx.createBuffer(2, length, sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const env = Math.pow(1 - i / length, decay);
        data[i] = (Math.random() * 2 - 1) * env * 0.42;
      }
    }

    const convolver = ctx.createConvolver();
    convolver.buffer = impulse;
    return convolver;
  }

  /** Warm Sa–Pa–Sa tanpura drone grounding the shehnai */
  private startTanpuraDrone(ctx: AudioContext): void {
    if (!this.masterGain || !this.reverbNode || this.droneNodes.length > 0) return;

    const bus = ctx.createGain();
    bus.gain.value = 0.13;

    const lpf = ctx.createBiquadFilter();
    lpf.type = 'lowpass';
    lpf.frequency.value = 430;
    lpf.Q.value = 1.0;

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.14;
    lfoGain.gain.value = 110;
    lfo.connect(lfoGain);
    lfoGain.connect(lpf.frequency);
    lfo.start();

    lpf.connect(bus);
    bus.connect(this.masterGain);
    bus.connect(this.reverbNode);

    const freqs = [146.83, 220.0, 293.66]; // D3, A3, D4
    const oscs: OscillatorNode[] = [];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.value = f;
      osc.detune.value = idx === 2 ? 2.5 : -2;
      g.gain.value = idx === 0 ? 0.34 : idx === 1 ? 0.28 : 0.2;
      osc.connect(g);
      g.connect(lpf);
      osc.start();
      oscs.push(osc);
    });

    this.droneNodes = [bus, lpf, lfo, lfoGain, ...oscs];
  }

  /** Expressive Shehnai note using dual formant filters, meend glide & vibrato */
  private playShehnaiNote(ctx: AudioContext, freq: number, durationSec: number, glide: boolean): void {
    if (!this.masterGain || !this.reverbNode) return;
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc2.type = 'triangle';

    const startFreq = glide ? this.lastShehnaiFreq : freq * 0.985;
    osc1.frequency.setValueAtTime(startFreq, now);
    osc2.frequency.setValueAtTime(startFreq * 2, now); // subtle bright overtone

    // Soulful meend (pitch glide) into target note
    const glideTime = glide ? 0.11 : 0.055;
    osc1.frequency.exponentialRampToValueAtTime(freq, now + glideTime);
    osc2.frequency.exponentialRampToValueAtTime(freq * 2, now + glideTime);

    // Expressive gentle vibrato (gamak) blooming after attack
    const vibrato = ctx.createOscillator();
    const vibratoGain = ctx.createGain();
    vibrato.frequency.value = 5.1;
    vibratoGain.gain.setValueAtTime(0, now);
    vibratoGain.gain.linearRampToValueAtTime(freq * 0.0085, now + 0.28);
    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc1.frequency);
    vibratoGain.connect(osc2.frequency);

    // Dual nasal formant filters mimicking real double-reed shehnai warmth
    const formant1 = ctx.createBiquadFilter();
    formant1.type = 'bandpass';
    formant1.frequency.value = 960;
    formant1.Q.value = 2.6;

    const formant2 = ctx.createBiquadFilter();
    formant2.type = 'bandpass';
    formant2.frequency.value = 1880;
    formant2.Q.value = 3.2;

    const warmthLpf = ctx.createBiquadFilter();
    warmthLpf.type = 'lowpass';
    warmthLpf.frequency.value = 2400;

    const osc2Mix = ctx.createGain();
    osc2Mix.gain.value = 0.26;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.24, now + 0.09);
    env.gain.setValueAtTime(0.21, now + Math.max(0.14, durationSec * 0.72));
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.18);

    osc1.connect(formant1);
    osc1.connect(formant2);
    osc2.connect(osc2Mix);
    osc2Mix.connect(formant2);

    formant1.connect(warmthLpf);
    formant2.connect(warmthLpf);
    warmthLpf.connect(env);
    env.connect(this.masterGain);
    env.connect(this.reverbNode);

    osc1.start(now);
    osc2.start(now);
    vibrato.start(now);

    const stopAt = now + durationSec + 0.22;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    vibrato.stop(stopAt);

    this.lastShehnaiFreq = freq;
  }

  /** Soft Tabla / Dholak Bayan bass stroke ("Dha" / "Ge") */
  private playBayan(ctx: AudioContext, accent: number): void {
    if (!this.masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(92, now);
    osc.frequency.exponentialRampToValueAtTime(126, now + 0.065);
    osc.frequency.exponentialRampToValueAtTime(72, now + 0.28);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.2 * accent, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.36);
  }

  /** Soft Tabla Dayan rim tap ("Na" / "Tin" / "Ta") */
  private playDayan(ctx: AudioContext, pitched: boolean, accent: number): void {
    if (!this.masterGain || !this.reverbNode) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitched ? 293.66 : 392, now); // Tuned to Sa / G
    osc.frequency.exponentialRampToValueAtTime(pitched ? 286 : 330, now + 0.14);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.095 * accent, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, now + (pitched ? 0.22 : 0.12));

    osc.connect(g);
    g.connect(this.masterGain);
    g.connect(this.reverbNode);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  /** Delicate shimmering Santoor / Manjira sparkle on Sam (beat 1) */
  private playSantoorShimmer(ctx: AudioContext): void {
    if (!this.masterGain || !this.reverbNode) return;
    const shimmerNotes = [587.33, 739.99, 880.0]; // D5 - F#5 - A5
    shimmerNotes.forEach((freq, i) => {
      const start = ctx.currentTime + i * 0.065;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;

      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(0.042, start + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 1.8);

      osc.connect(g);
      g.connect(this.masterGain!);
      g.connect(this.reverbNode!);
      osc.start(start);
      osc.stop(start + 1.85);
    });
  }

  /** Gentle 8-beat Keherwa wedding groove: Dha Ge Na Ti | Na Ka Dhi Na */
  private scheduleTablaLoop(ctx: AudioContext): void {
    if (!this.playing) return;
    const step = this.beatCount % 8;

    if (step === 0) {
      // Sam (Dha) + shimmering santoor sparkle
      this.playBayan(ctx, 1.0);
      this.playDayan(ctx, true, 0.95);
      this.playSantoorShimmer(ctx);
    } else if (step === 1) {
      this.playBayan(ctx, 0.55); // Ge
    } else if (step === 2) {
      this.playDayan(ctx, false, 0.72); // Na
    } else if (step === 3) {
      this.playDayan(ctx, true, 0.62); // Ti
    } else if (step === 4) {
      this.playDayan(ctx, false, 0.8); // Na (Khali)
    } else if (step === 5) {
      this.playDayan(ctx, false, 0.45); // Ka
    } else if (step === 6) {
      this.playBayan(ctx, 0.8); // Dhi
      this.playDayan(ctx, true, 0.75);
    } else if (step === 7) {
      this.playDayan(ctx, false, 0.65); // Na
    }

    this.beatCount += 1;
    const nextTimer = window.setTimeout(() => this.scheduleTablaLoop(ctx), BEAT_MS);
    this.timers.push(nextTimer);
  }

  private scheduleShehnaiPhrase(ctx: AudioContext): void {
    if (!this.playing) return;
    const phrase = SHEHNAI_PHRASES[this.phraseIndex % SHEHNAI_PHRASES.length];
    let offsetMs = 0;

    phrase.forEach((n) => {
      const t = window.setTimeout(() => {
        if (!this.playing) return;
        this.playShehnaiNote(
          ctx,
          WEDDING_SCALE_HZ[n.idx],
          (n.beats * BEAT_MS) / 1000,
          Boolean(n.glide)
        );
      }, offsetMs);
      this.timers.push(t);
      offsetMs += n.beats * BEAT_MS;
    });

    this.phraseIndex += 1;
    // Regal breath pause between Shehnai phrases (let the tabla & tanpura breathe!)
    const nextPhraseTimer = window.setTimeout(
      () => this.scheduleShehnaiPhrase(ctx),
      offsetMs + BEAT_MS * 2.5
    );
    this.timers.push(nextPhraseTimer);
  }

  private clearTimers(): void {
    this.timers.forEach((id) => window.clearTimeout(id));
    this.timers = [];
  }

  public async play(): Promise<boolean> {
    if (this.playing) return true;

    // Optional custom MP3 override
    if (this.customUrl) {
      try {
        if (!this.audioEl) {
          this.audioEl = new Audio(this.customUrl);
          this.audioEl.loop = true;
          this.audioEl.volume = 0.02;
        }
        await this.audioEl.play();
        this.playing = true;
        this.fadeAudioElement(this.targetVolume * 1.65, 1100);
        return true;
      } catch {
        // Gracefully fall back to procedural Indian wedding BGM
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
      this.masterGain.gain.exponentialRampToValueAtTime(this.targetVolume, now + 1.4);

      this.clearTimers();
      this.beatCount = 0;
      this.scheduleTablaLoop(ctx);
      this.timers.push(window.setTimeout(() => this.scheduleShehnaiPhrase(ctx), BEAT_MS * 1.5));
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
      this.fadeAudioElement(0, 550, () => this.audioEl?.pause());
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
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
