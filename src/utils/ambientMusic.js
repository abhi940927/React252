/**
 * Plays "/wo-din.mp3" if placed in public/, or falls back seamlessly to a
 * warm Web Audio API felt-piano instrumental inspired by "Woh Din Bhi Kya Din The".
 */
class AmbientMusicPlayer {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.filter = null;
    this.delay = null;
    this.delayFeedback = null;
    this.timerId = null;
    this.audioEl = null;
    this.isPlaying = false;
    this.phraseIndex = 0;

    // Warm nostalgic progression: C -> Am -> F -> G (in Hz)
    this.chords = [
      [130.81, 196.0, 261.63, 329.63], // Cmaj
      [110.0, 220.0, 261.63, 329.63],  // Am
      [174.61, 220.0, 261.63, 349.23], // Fmaj
      [196.0, 246.94, 293.66, 392.0],  // Gmaj
    ];

    // Nostalgic lyrical melody phrases ("Woh din bhi kya din the...")
    this.phrases = [
      [
        { freq: 329.63, delay: 0.0, dur: 0.9 },  // E4
        { freq: 392.0, delay: 0.55, dur: 0.9 },  // G4
        { freq: 440.0, delay: 1.1, dur: 1.1 },   // A4
        { freq: 392.0, delay: 1.75, dur: 0.9 },  // G4
        { freq: 329.63, delay: 2.3, dur: 1.0 },  // E4
        { freq: 293.66, delay: 2.85, dur: 1.3 }, // D4
      ],
      [
        { freq: 293.66, delay: 0.0, dur: 0.9 },  // D4
        { freq: 329.63, delay: 0.55, dur: 0.9 }, // E4
        { freq: 392.0, delay: 1.1, dur: 1.2 },   // G4
        { freq: 329.63, delay: 1.85, dur: 1.0 }, // E4
        { freq: 293.66, delay: 2.45, dur: 1.2 }, // D4
        { freq: 261.63, delay: 3.05, dur: 1.4 }, // C4
      ],
      [
        { freq: 261.63, delay: 0.0, dur: 0.9 },  // C4
        { freq: 329.63, delay: 0.55, dur: 0.9 }, // E4
        { freq: 392.0, delay: 1.1, dur: 1.0 },   // G4
        { freq: 440.0, delay: 1.7, dur: 1.1 },   // A4
        { freq: 523.25, delay: 2.35, dur: 1.3 }, // C5
        { freq: 493.88, delay: 3.05, dur: 1.3 }, // B4
      ],
      [
        { freq: 440.0, delay: 0.0, dur: 1.0 },   // A4
        { freq: 392.0, delay: 0.65, dur: 1.1 },  // G4
        { freq: 329.63, delay: 1.35, dur: 1.1 }, // E4
        { freq: 293.66, delay: 2.05, dur: 1.3 }, // D4
        { freq: 261.63, delay: 2.8, dur: 1.6 },  // C4
      ],
    ];
  }

  initContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;

    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.value = 1150;
    this.filter.Q.value = 0.6;

    this.delay = this.ctx.createDelay(1.0);
    this.delay.delayTime.value = 0.36;
    this.delayFeedback = this.ctx.createGain();
    this.delayFeedback.gain.value = 0.28;

    this.filter.connect(this.masterGain);
    this.filter.connect(this.delay);
    this.delay.connect(this.delayFeedback);
    this.delayFeedback.connect(this.delay);
    this.delay.connect(this.masterGain);

    this.masterGain.connect(this.ctx.destination);
  }

  playTone(freq, duration, volume, type = 'sine', offset = 0) {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime + offset;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.18, duration * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.filter);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  schedulePhrase() {
    if (!this.isPlaying) return;
    const idx = this.phraseIndex % this.phrases.length;
    const chord = this.chords[idx];
    const phrase = this.phrases[idx];

    chord.forEach((freq, i) => {
      this.playTone(freq, 4.0, 0.042, 'sine', i * 0.05);
    });

    phrase.forEach((note) => {
      this.playTone(note.freq, note.dur, 0.065, 'triangle', note.delay);
    });

    this.phraseIndex += 1;
  }

  async start() {
    this.isPlaying = true;

    // Check if user placed public/wo-din.mp3 for direct audio playback
    try {
      const res = await fetch('/wo-din.mp3', { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('audio')) {
        if (!this.audioEl) {
          this.audioEl = new Audio('/wo-din.mp3');
          this.audioEl.loop = true;
          this.audioEl.volume = 0.65;
        }
        await this.audioEl.play();
        return;
      }
    } catch {
      // Fallback to built-in Web Audio instrumental
    }

    if (!this.isPlaying) return;
    this.initContext();
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(0.8, now + 0.9);

    this.schedulePhrase();
    this.timerId = setInterval(() => this.schedulePhrase(), 4200);
  }

  stop() {
    this.isPlaying = false;
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    }
  }
}

export const ambientMusic = new AmbientMusicPlayer();
