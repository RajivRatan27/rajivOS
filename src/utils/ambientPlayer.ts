/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Background music player: loops a track from /public/audio at a gentle volume,
// with a short fade in/out so it never starts or stops abruptly.
//
// Volume goes through a Web Audio GainNode rather than `audio.volume`:
// some browsers (Safari on iPhone/iPad) ignore `audio.volume` entirely.

const TRACK_URL = '/audio/mozart-symphony-40.mp3';

// How loud it should *sound*, 0–1. Ears hear loudness on a curve, so a raw
// 0.3 gain still sounds about half as loud. Squaring maps "30%" to a gain
// that actually sounds like 30%.
const TARGET_VOLUME = 0.3;
const TARGET_GAIN = TARGET_VOLUME * TARGET_VOLUME; // ≈ 0.09

const FADE_SECONDS = 1.2;

class AmbientPlayer {
  private audio: HTMLAudioElement | null = null;
  private ctx: AudioContext | null = null;
  private gain: GainNode | null = null;
  private isPlaying = false;
  private pauseTimer: ReturnType<typeof setTimeout> | null = null;
  private stateChangeListeners: ((isPlaying: boolean) => void)[] = [];

  public registerListener(callback: (isPlaying: boolean) => void) {
    this.stateChangeListeners.push(callback);
    callback(this.isPlaying);
  }

  public unregisterListener(callback: (isPlaying: boolean) => void) {
    this.stateChangeListeners = this.stateChangeListeners.filter((l) => l !== callback);
  }

  private notifyListeners() {
    this.stateChangeListeners.forEach((l) => l(this.isPlaying));
  }

  // Built on the first click: browsers only allow audio after a user gesture.
  private setup() {
    if (this.audio) return;
    const audio = new Audio(TRACK_URL);
    audio.loop = true;
    audio.preload = 'auto';
    this.audio = audio;

    const Ctx = window.AudioContext || (window as any).webkitAudioContext;
    if (Ctx) {
      this.ctx = new Ctx();
      this.gain = this.ctx.createGain();
      this.gain.gain.value = 0;
      this.ctx.createMediaElementSource(audio).connect(this.gain);
      this.gain.connect(this.ctx.destination);
    } else {
      audio.volume = 0; // very old browsers: fall back to element volume
    }
  }

  private fadeTo(target: number) {
    if (this.gain && this.ctx) {
      const g = this.gain.gain;
      const now = this.ctx.currentTime;
      g.cancelScheduledValues(now);
      g.setValueAtTime(g.value, now);
      g.linearRampToValueAtTime(target, now + FADE_SECONDS);
    } else if (this.audio) {
      this.audio.volume = target;
    }
  }

  public toggleMute() {
    this.setup();
    const audio = this.audio!;

    if (this.isPlaying) {
      this.isPlaying = false;
      this.notifyListeners();
      this.fadeTo(0);
      this.pauseTimer = setTimeout(() => audio.pause(), FADE_SECONDS * 1000);
      return;
    }

    if (this.pauseTimer) clearTimeout(this.pauseTimer);
    this.ctx?.resume();
    audio
      .play()
      .then(() => {
        this.isPlaying = true;
        this.notifyListeners();
        this.fadeTo(TARGET_GAIN);
      })
      .catch(() => {
        this.isPlaying = false;
        this.notifyListeners();
      });
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

export const ambientPlayer = new AmbientPlayer();
