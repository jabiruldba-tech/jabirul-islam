/**
 * Procedural Web Audio API sound generator for Cat Simulator
 * Generates cat vocalizations (meows, purrs, chirps), footsteps, collar bells, eating sounds
 */

class CatAudioEngine {
  private ctx: AudioContext | null = null;
  private purrOsc: OscillatorNode | null = null;
  private purrGain: GainNode | null = null;
  private isPurring: boolean = false;
  private soundEnabled: boolean = true;

  private initContext() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioContextClass();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setSoundEnabled(enabled: boolean) {
    this.soundEnabled = enabled;
    if (!enabled && this.isPurring) {
      this.stopPurr();
    }
  }

  /**
   * Generates a dynamic synthesized cat meow with pitch modulation and formant filters
   */
  public playMeow(type: 'cute' | 'chirp' | 'happy' | 'loud' | 'greeting' = 'happy') {
    if (!this.soundEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      filter.type = 'bandpass';
      filter.Q.value = 3.5;

      let duration = 0.5;
      let startFreq = 420;
      let peakFreq = 780;
      let endFreq = 340;

      if (type === 'cute') {
        duration = 0.35;
        startFreq = 540;
        peakFreq = 950;
        endFreq = 620;
      } else if (type === 'chirp') {
        duration = 0.22;
        startFreq = 650;
        peakFreq = 1200;
        endFreq = 800;
      } else if (type === 'loud') {
        duration = 0.7;
        startFreq = 380;
        peakFreq = 880;
        endFreq = 300;
      } else if (type === 'greeting') {
        duration = 0.4;
        startFreq = 480;
        peakFreq = 840;
        endFreq = 520;
      }

      osc.type = 'triangle';
      osc2.type = 'sawtooth';

      // Pitch contour
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(peakFreq, now + duration * 0.35);
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

      osc2.frequency.setValueAtTime(startFreq * 1.01, now);
      osc2.frequency.exponentialRampToValueAtTime(peakFreq * 1.01, now + duration * 0.35);
      osc2.frequency.exponentialRampToValueAtTime(endFreq * 1.01, now + duration);

      filter.frequency.setValueAtTime(startFreq * 1.8, now);
      filter.frequency.exponentialRampToValueAtTime(peakFreq * 2.2, now + duration * 0.35);
      filter.frequency.exponentialRampToValueAtTime(endFreq * 1.6, now + duration);

      // Amplitude envelope
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.3, now + duration * 0.15);
      gain.gain.linearRampToValueAtTime(0.2, now + duration * 0.6);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc2.start(now);
      osc.stop(now + duration);
      osc2.stop(now + duration);
    } catch {
      // Audio context might be restricted before user gesture
    }
  }

  /**
   * Continuous rhythmic purring generator
   */
  public startPurr() {
    if (!this.soundEnabled || this.isPurring) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      this.purrOsc = this.ctx.createOscillator();
      this.purrGain = this.ctx.createGain();

      // Low frequency vibration with AM modulation
      const modOsc = this.ctx.createOscillator();
      const modGain = this.ctx.createGain();

      this.purrOsc.type = 'sawtooth';
      this.purrOsc.frequency.setValueAtTime(28, now); // ~25-30 Hz purr vibration

      modOsc.type = 'sine';
      modOsc.frequency.setValueAtTime(22, now);
      modGain.gain.setValueAtTime(0.04, now);

      modOsc.connect(this.purrGain.gain);

      this.purrGain.gain.setValueAtTime(0.001, now);
      this.purrGain.gain.linearRampToValueAtTime(0.06, now + 0.3);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(140, now);

      this.purrOsc.connect(filter);
      filter.connect(this.purrGain);
      this.purrGain.connect(this.ctx.destination);

      this.purrOsc.start(now);
      modOsc.start(now);
      this.isPurring = true;
    } catch {
      // Ignore audio init errors
    }
  }

  public stopPurr() {
    if (!this.isPurring || !this.purrGain || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      this.purrGain.gain.linearRampToValueAtTime(0.001, now + 0.2);
      setTimeout(() => {
        if (this.purrOsc) {
          try { this.purrOsc.stop(); } catch {}
          this.purrOsc.disconnect();
          this.purrOsc = null;
        }
        this.isPurring = false;
      }, 250);
    } catch {
      this.isPurring = false;
    }
  }

  /**
   * Cat footstep / paw tap sound
   */
  public playFootstep() {
    if (!this.soundEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(80 + Math.random() * 20, now);
      osc.frequency.exponentialRampToValueAtTime(30, now + 0.04);

      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.05);
    } catch {}
  }

  /**
   * Collar bell chime
   */
  public playBell() {
    if (!this.soundEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(2400 + Math.random() * 300, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    } catch {}
  }

  /**
   * Eating crunch / treat munch
   */
  public playCrunch() {
    if (!this.soundEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      
      for (let i = 0; i < 3; i++) {
        const offset = i * 0.08;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(350 + Math.random() * 200, now + offset);
        gain.gain.setValueAtTime(0.06, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.06);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.07);
      }
    } catch {}
  }

  /**
   * Laser click / Toy bounce sound
   */
  public playBounce() {
    if (!this.soundEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(450, now);
      osc.frequency.exponentialRampToValueAtTime(150, now + 0.1);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.11);
    } catch {}
  }
}

export const catAudio = new CatAudioEngine();
