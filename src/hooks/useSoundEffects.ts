import { useCallback, useRef } from 'react';

// Sound effect types
export type SoundType = 'pop' | 'chime' | 'magic' | 'celebration' | 'success' | 'bounce';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled: boolean = true;

  constructor() {
    // AudioContext is created lazily on first user interaction
  }

  private getContext(): AudioContext {
    if (!this.ctx) {
      this.ctx = new AudioContext();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  isEnabled() {
    return this.enabled;
  }

  // Soft "pop" sound - for click/ tap advancement
  playPop() {
    if (!this.enabled) return;
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(500, now);
      osc.frequency.exponentialRampToValueAtTime(200, now + 0.12);

      osc.connect(gain);
      gain.connect(ctx.destination);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.25, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      osc.start(now);
      osc.stop(now + 0.15);
    } catch {
      // Silent fail
    }
  }

  // Gentle chime - for equation appearing
  playChime() {
    if (!this.enabled) return;
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;
      const frequencies = [523.25, 659.25, 783.99]; // C5, E5, G5 (major triad)

      frequencies.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);

        osc.connect(gain);
        gain.connect(ctx.destination);

        const startT = now + i * 0.08;
        gain.gain.setValueAtTime(0, startT);
        gain.gain.linearRampToValueAtTime(0.15, startT + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, startT + 1.2);

        osc.start(startT);
        osc.stop(startT + 1.2);
      });
    } catch {
      // Silent fail
    }
  }

  // Magic sparkle sound - for answer reveal
  playMagic() {
    if (!this.enabled) return;
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;

      // Sliding frequency for "magic swoosh"
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, now);
      osc.frequency.exponentialRampToValueAtTime(400, now + 0.6);

      osc.connect(gain);
      gain.connect(ctx.destination);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

      osc.start(now);
      osc.stop(now + 0.8);

      // Sparkle notes layered on top
      const sparkleFreqs = [880, 1100, 1320, 1568];
      sparkleFreqs.forEach((freq, i) => {
        const sOsc = ctx.createOscillator();
        const sGain = ctx.createGain();

        sOsc.type = 'sine';
        sOsc.frequency.setValueAtTime(freq, now + 0.15 + i * 0.05);

        sOsc.connect(sGain);
        sGain.connect(ctx.destination);

        const sT = now + 0.15 + i * 0.05;
        sGain.gain.setValueAtTime(0, sT);
        sGain.gain.linearRampToValueAtTime(0.12, sT + 0.005);
        sGain.gain.exponentialRampToValueAtTime(0.001, sT + 0.4);

        sOsc.start(sT);
        sOsc.stop(sT + 0.4);
      });
    } catch {
      // Silent fail
    }
  }

  // Celebration cheer - confetti burst sound
  playCelebration() {
    if (!this.enabled) return;
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;

      // Triumphant major chord arpeggio
      const frequencies = [523.25, 659.25, 783.99, 1046.5];
      frequencies.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.1);

        osc.connect(gain);
        gain.connect(ctx.destination);

        const startT = now + i * 0.1;
        gain.gain.setValueAtTime(0, startT);
        gain.gain.linearRampToValueAtTime(0.2, startT + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, startT + 0.8);

        osc.start(startT);
        osc.stop(startT + 0.8);
      });

      // Add some sparkly high notes
      const sparkles = [1568, 1975.5, 2349.3];
      sparkles.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + 0.35 + i * 0.06);

        osc.connect(gain);
        gain.connect(ctx.destination);

        const sT = now + 0.35 + i * 0.06;
        gain.gain.setValueAtTime(0, sT);
        gain.gain.linearRampToValueAtTime(0.1, sT + 0.005);
        gain.gain.exponentialRampToValueAtTime(0.001, sT + 0.5);

        osc.start(sT);
        osc.stop(sT + 0.5);
      });
    } catch {
      // Silent fail
    }
  }

  // Success chord - for step completion
  playSuccess() {
    if (!this.enabled) return;
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;

      // Major chord: C - E - G
      const frequencies = [523.25, 659.25, 783.99];
      frequencies.forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        osc.connect(gain);
        gain.connect(ctx.destination);

        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.2, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

        osc.start(now);
        osc.stop(now + 0.6);
      });
    } catch {
      // Silent fail
    }
  }

  // Bouncy sound for red terms appearing
  playBounce() {
    if (!this.enabled) return;
    try {
      const ctx = this.getContext();
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(600, now + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      osc.start(now);
      osc.stop(now + 0.12);
    } catch {
      // Silent fail
    }
  }

  play(type: SoundType) {
    switch (type) {
      case 'pop':
        this.playPop();
        break;
      case 'chime':
        this.playChime();
        break;
      case 'magic':
        this.playMagic();
        break;
      case 'celebration':
        this.playCelebration();
        break;
      case 'success':
        this.playSuccess();
        break;
      case 'bounce':
        this.playBounce();
        break;
    }
  }
}

// Singleton instance
let soundEngineInstance: SoundEngine | null = null;

function getSoundEngine(): SoundEngine {
  if (!soundEngineInstance) {
    soundEngineInstance = new SoundEngine();
  }
  return soundEngineInstance;
}

export function useSoundEffects() {
  const engineRef = useRef<SoundEngine>(getSoundEngine());

  const play = useCallback((type: SoundType) => {
    engineRef.current.play(type);
  }, []);

  const setEnabled = useCallback((enabled: boolean) => {
    engineRef.current.setEnabled(enabled);
  }, []);

  const isEnabled = useCallback(() => {
    return engineRef.current.isEnabled();
  }, []);

  return { play, setEnabled, isEnabled };
}

export { getSoundEngine };
