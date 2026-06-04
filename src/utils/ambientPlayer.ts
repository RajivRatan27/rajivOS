/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Procedural Retro Lofi Ambient Generator using the Web Audio API
// High-fidelity analog warm pads, subtle filter sweeps, delay effects, and vintage vinyl crackle.
// This is 100% serverless, zero-network footprint, and perfectly immune to CORS or broken URLs.

class AmbientPlayer {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = true;
  private isInitialized: boolean = false;
  private masterGain: GainNode | null = null;
  private crackleNode: AudioBufferSourceNode | null = null;
  private crackleGain: GainNode | null = null;
  private activeVoices: { osc: OscillatorNode; gain: GainNode }[] = [];
  private currentChordIndex: number = 0;
  private chordTimer: any = null;
  private filterLfo: OscillatorNode | null = null;
  private mainFilter: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayGain: GainNode | null = null;
  private stateChangeListeners: ((isPlaying: boolean) => void)[] = [];

  // Dreaming 7th chords: Cmaj9 -> Am9 -> Fmaj7 -> G6/9 
  private chords = [
    [130.81, 164.81, 196.00, 246.94, 293.66], // Cmaj9 (C3, E3, G3, B3, D4)
    [110.00, 130.81, 164.81, 196.00, 220.00], // Am9 (A2, C3, E3, G3, A3)
    [87.31, 130.81, 174.61, 220.00, 261.63],  // Fmaj7 (F2, C3, F3, A3, C4)
    [98.00, 123.47, 146.83, 196.00, 246.94],  // G6/9 (G2, B2, D3, G3, B3)
  ];

  constructor() {
    // Lazy instance initialization
  }

  public registerListener(callback: (isPlaying: boolean) => void) {
    this.stateChangeListeners.push(callback);
    callback(!this.isMuted);
  }

  public unregisterListener(callback: (isPlaying: boolean) => void) {
    this.stateChangeListeners = this.stateChangeListeners.filter(l => l !== callback);
  }

  private notifyListeners() {
    const isPlaying = !this.isMuted && this.isInitialized;
    this.stateChangeListeners.forEach(l => l(isPlaying));
  }

  private initCtx() {
    if (this.ctx) return;
    
    // Create AudioContext (supports all modern browsers)
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    this.ctx = new AudioContextClass();
    
    // Create master gain
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);

    // Create main sweet low-pass filter
    this.mainFilter = this.ctx.createBiquadFilter();
    this.mainFilter.type = 'lowpass';
    this.mainFilter.frequency.setValueAtTime(450, this.ctx.currentTime); // nice warm cut-off
    this.mainFilter.Q.setValueAtTime(1.5, this.ctx.currentTime);
    this.mainFilter.connect(this.masterGain);

    // Warm LFO filter sweeper to give "motion" and "dreaminess"
    this.filterLfo = this.ctx.createOscillator();
    this.filterLfo.type = 'sine';
    this.filterLfo.frequency.setValueAtTime(0.06, this.ctx.currentTime); // super slow sweep (approx 16s cycle)
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.setValueAtTime(120, this.ctx.currentTime); // moderate sweep range
    
    this.filterLfo.connect(lfoGain);
    if (this.mainFilter && this.mainFilter.frequency) {
      lfoGain.connect(this.mainFilter.frequency);
    }
    this.filterLfo.start();

    // Create a cozy analog delay effect
    this.delayNode = this.ctx.createDelay(2.0);
    this.delayNode.delayTime.setValueAtTime(0.6, this.ctx.currentTime); // spacey slap
    this.delayGain = this.ctx.createGain();
    this.delayGain.gain.setValueAtTime(0.35, this.ctx.currentTime); // moderate wet mix

    // Feedback loop
    this.delayNode.connect(this.delayGain);
    this.delayGain.connect(this.delayNode);
    
    // Hook delay to filter & output
    this.mainFilter.connect(this.delayNode);
    this.delayGain.connect(this.masterGain);

    // Start lofi tape crackle engine
    this.initCrackle();

    this.isInitialized = true;
  }

  private initCrackle() {
    if (!this.ctx || !this.masterGain) return;

    // Generate vinyl/tape noise buffer
    const bufferSize = this.ctx.sampleRate * 4; // 4 seconds loops
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const channelData = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      // Background pinkish cassette hiss
      let hiss = (Math.random() * 2 - 1) * 0.004;
      
      // Random dust crackles/pops
      if (Math.random() < 0.00018) {
        hiss += (Math.random() > 0.5 ? 1 : -1) * (0.04 + Math.random() * 0.08); // sharp micro spike
      }
      channelData[i] = hiss;
    }

    this.crackleNode = this.ctx.createBufferSource();
    this.crackleNode.buffer = buffer;
    this.crackleNode.loop = true;

    this.crackleGain = this.ctx.createGain();
    this.crackleGain.gain.setValueAtTime(0.12, this.ctx.currentTime); // subtle volume

    this.crackleNode.connect(this.crackleGain);
    this.crackleGain.connect(this.masterGain);
    this.crackleNode.start();
  }

  private playChord(frequencies: number[]) {
    if (!this.ctx || !this.mainFilter) return;

    const now = this.ctx.currentTime;
    const fadeTime = 2.5; // Beautiful long tape/pad fade is smooth

    // Fade out old voices if they exist
    const oldVoices = [...this.activeVoices];
    this.activeVoices = [];

    oldVoices.forEach(voice => {
      voice.gain.gain.cancelScheduledValues(now);
      voice.gain.gain.setValueAtTime(voice.gain.gain.value, now);
      voice.gain.gain.exponentialRampToValueAtTime(0.001, now + fadeTime);
      
      // Stop and disconnect after fade complete
      setTimeout(() => {
        try {
          voice.osc.stop();
          voice.osc.disconnect();
          voice.gain.disconnect();
        } catch (_) {}
      }, fadeTime * 1000 + 100);
    });

    // Start new warm osc voices
    frequencies.forEach((freq, index) => {
      if (!this.ctx || !this.mainFilter) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Alternate triangle (mellow) and sine (pure) for vintage organ/synth warm texture
      osc.type = index % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);

      // Warm retro synthesizer detune (chorus effect)
      const detuneAmount = (Math.random() * 2 - 1) * 12; // cents
      osc.detune.setValueAtTime(detuneAmount, now);

      // Pitch vibrato (wow & flutter)
      const pitchLfo = this.ctx.createOscillator();
      pitchLfo.frequency.setValueAtTime(4.5 + Math.random() * 2, now); // lofi tape ripple speed
      const pitchLfoGain = this.ctx.createGain();
      pitchLfoGain.gain.setValueAtTime(3 + Math.random() * 3, now); // subtle vibrato depth
      pitchLfo.connect(pitchLfoGain);
      pitchLfoGain.connect(osc.frequency);
      pitchLfo.start();

      gain.gain.setValueAtTime(0.001, now);
      // Soft touch attack
      gain.gain.exponentialRampToValueAtTime(0.035, now + fadeTime);

      osc.connect(gain);
      gain.connect(this.mainFilter);
      osc.start();

      this.activeVoices.push({ osc, gain });
    });
  }

  private startSequencer() {
    if (this.chordTimer) return;

    const tick = () => {
      if (this.isMuted) return;
      const notes = this.chords[this.currentChordIndex];
      this.playChord(notes);
      this.currentChordIndex = (this.currentChordIndex + 1) % this.chords.length;
    };

    // Instant trigger first chord
    tick();

    // 8.5 seconds loop intervals
    this.chordTimer = setInterval(tick, 8500);
  }

  private stopSequencer() {
    if (this.chordTimer) {
      clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
  }

  public toggleMute() {
    this.initCtx();

    if (!this.ctx) return;

    // Standard safety for state resumes
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (this.isMuted) {
      // UNMUTE
      this.isMuted = false;
      
      const now = this.ctx.currentTime;
      if (this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
        this.masterGain.gain.linearRampToValueAtTime(0.85, now + 1.5); // long ambient ease-in
      }

      this.startSequencer();
    } else {
      // MUTE
      this.isMuted = true;
      
      const now = this.ctx.currentTime;
      if (this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
        this.masterGain.gain.linearRampToValueAtTime(0.001, now + 1.0); // smooth dip of levels
      }

      setTimeout(() => {
        if (this.isMuted) {
          this.stopSequencer();
        }
      }, 1100);
    }

    this.notifyListeners();
    return !this.isMuted;
  }

  public getIsPlaying(): boolean {
    return !this.isMuted && this.isInitialized;
  }
}

export const ambientPlayer = new AmbientPlayer();
