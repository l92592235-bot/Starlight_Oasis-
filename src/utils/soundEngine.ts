// Gentle Web Audio synthesizer for relaxing glacial soundscapes

const PENTATONIC_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

class FrostSoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;
  private ambientEnabled: boolean = false;
  private ambientGain: GainNode | null = null;
  private ambientSource: AudioBufferSourceNode | null = null;

  private ensureContext(): AudioContext | null {
    if (this.muted) return null;
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (muted && this.ambientGain && this.ctx) {
      this.ambientGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.2);
    } else if (!muted && this.ambientEnabled && this.ambientGain && this.ctx) {
      this.ambientGain.gain.setTargetAtTime(0.035, this.ctx.currentTime, 0.6);
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleAmbientWind(enable: boolean) {
    this.ambientEnabled = enable;
    if (enable) {
      const ctx = this.ensureContext();
      if (!ctx) return;

      if (!this.ambientSource) {
        const bufferSize = ctx.sampleRate * 4;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let lastOut = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          data[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = data[i];
          data[i] *= 2.4;
        }

        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 340;
        filter.Q.value = 0.7;

        const gain = ctx.createGain();
        gain.gain.value = 0;

        source.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        source.start();

        this.ambientSource = source;
        this.ambientGain = gain;
      }

      if (this.ambientGain && !this.muted) {
        this.ambientGain.gain.setTargetAtTime(0.035, ctx.currentTime, 0.8);
      }
    } else if (this.ambientGain && this.ctx) {
      this.ambientGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.4);
    }
  }

  public playIceChime(noteIndex = 0, volume = 0.11) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freq = PENTATONIC_NOTES[Math.abs(noteIndex) % PENTATONIC_NOTES.length];

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.18, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 1.9);
    overtone.stop(now + 1.9);
  }

  public playOrbCollect(combo = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const baseIdx = combo % 5;
    this.playIceChime(baseIdx + 2, 0.1);
    setTimeout(() => {
      this.playIceChime(baseIdx + 4, 0.075);
    }, 90);
  }

  public playPondRipple() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    const baseFreq = 440 + Math.random() * 140;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.45, now + 0.14);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.8);
  }

  public playLanternWarmth(turningOn: boolean) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = turningOn ? [261.63, 392.0, 523.25] : [392.0, 261.63];
    notes.forEach((freq, i) => {
      const now = ctx.currentTime + i * 0.08;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.065, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.35);
    });
  }

  public playSnowRustle() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.45);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.Q.setValueAtTime(1.2, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  }

  public playPenguinChirp() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [0, 0.11].forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const startF = idx === 0 ? 580 : 720;
      osc.frequency.setValueAtTime(startF, now + offset);
      osc.frequency.exponentialRampToValueAtTime(startF * 1.28, now + offset + 0.08);
      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(0.07, now + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.16);
    });
  }

  public playFoxShimmer() {
    this.playIceChime(4, 0.08);
    setTimeout(() => this.playIceChime(6, 0.06), 110);
  }

  public playAuroraBloom() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    [0, 2, 4, 5, 7].forEach((noteIdx, i) => {
      setTimeout(() => {
        this.playIceChime(noteIdx, 0.09);
      }, i * 130);
    });
  }

  public playCoinCollect(streak = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Ascending C-major / pentatonic combo ladder that shines higher with consecutive catches
    const scale = [
      523.25, 587.33, 659.25, 783.99, 880.0, 1046.5,
      1174.66, 1318.51, 1567.98, 1760.0, 2093.0,
    ];
    const idx = Math.min(scale.length - 2, Math.max(0, streak - 1));
    const f1 = scale[idx];
    const f2 = scale[Math.min(scale.length - 1, idx + 1)];

    const playTone = (freq: number, offset: number, dur: number, type: OscillatorType, vol: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + offset);
      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.linearRampToValueAtTime(vol, now + offset + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + dur + 0.025);
    };

    playTone(f1, 0, 0.14, 'sine', 0.095);
    playTone(f2, 0.05, 0.24, 'triangle', streak >= 5 ? 0.068 : 0.05);
    if (streak >= 5) {
      // Extra crystalline sparkle overtone on high streaks
      playTone(f2 * 1.5, 0.085, 0.26, 'sine', 0.032);
    }
  }

  public playHazardHit() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [196, 146.83];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.09);
      osc.frequency.exponentialRampToValueAtTime(f * 0.65, now + idx * 0.09 + 0.35);
      gain.gain.setValueAtTime(0.001, now + idx * 0.09);
      gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.09 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.09 + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.09);
      osc.stop(now + idx * 0.09 + 0.42);
    });
  }

  public playPowerUp() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    [3, 5, 7].forEach((noteIdx, i) => {
      setTimeout(() => {
        this.playIceChime(noteIdx, 0.11);
      }, i * 75);
    });
  }

  public playShieldBreak() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.28);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.35);
  }

  public playJump() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(590, now + 0.12);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  public playMissionComplete() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    [2, 4, 6, 7].forEach((noteIdx, i) => {
      setTimeout(() => {
        this.playIceChime(noteIdx, 0.11);
      }, i * 85);
    });
  }

  public playFeverStart() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    [0, 2, 4, 6, 7, 5].forEach((noteIdx, i) => {
      setTimeout(() => {
        this.playIceChime(noteIdx, 0.095);
      }, i * 65);
    });
  }
}

export const soundEngine = new FrostSoundEngine();
