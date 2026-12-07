// Web Audio API generative soothing ambient soundscape engine
// Guarantees 100% offline playback with zero external dependencies and zero broken URLs

class AudioEngine {
  private ctx: AudioContext | null = null;
  private isRunning: boolean = false;
  private currentSoundType: string | null = null;
  private masterGain: GainNode | null = null;
  private timerInterval: any = null;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.7, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setVolume(volume: number) {
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(Math.max(0, Math.min(1, volume)), this.ctx.currentTime);
    }
  }

  public play(soundType: 'lullaby' | 'rain' | 'ocean' | 'piano' | 'harp' | 'forest') {
    this.stop();
    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    this.isRunning = true;
    this.currentSoundType = soundType;

    switch (soundType) {
      case 'rain':
        this.startRainSound();
        break;
      case 'ocean':
        this.startOceanSound();
        break;
      case 'piano':
      case 'harp':
        this.startHarmonicChords(soundType);
        break;
      case 'lullaby':
        this.startLullabySound();
        break;
      case 'forest':
        this.startForestSound();
        break;
      default:
        this.startLullabySound();
        break;
    }
  }

  public stop() {
    this.isRunning = false;
    this.currentSoundType = null;
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
    if (this.ctx) {
      try {
        this.ctx.close();
      } catch (e) {
        // ignore
      }
      this.ctx = null;
      this.masterGain = null;
    }
  }

  public getCurrentType() {
    return this.currentSoundType;
  }

  // --- SOUND ENGINES ---

  private startRainSound() {
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
      b6 = white * 0.115926;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, this.ctx.currentTime);

    whiteNoise.connect(filter);
    filter.connect(this.masterGain);
    whiteNoise.start();
  }

  private startOceanSound() {
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.15;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(300, this.ctx.currentTime);

    // LFO for slow ocean waves
    const lfo = this.ctx.createOscillator();
    lfo.frequency.setValueAtTime(0.12, this.ctx.currentTime); // ~8 sec wave period
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.setValueAtTime(250, this.ctx.currentTime);

    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    whiteNoise.connect(filter);
    filter.connect(this.masterGain);
    whiteNoise.start();
  }

  private startHarmonicChords(type: 'piano' | 'harp') {
    if (!this.ctx || !this.masterGain) return;
    // Pentatonic soothing frequencies (F, G, A, C, D)
    const notes = [174.61, 220.00, 261.63, 329.63, 392.00, 440.00, 523.25];
    let noteIndex = 0;

    const playNote = () => {
      if (!this.ctx || !this.masterGain || !this.isRunning) return;
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      osc.type = type === 'harp' ? 'triangle' : 'sine';
      const freq = notes[noteIndex % notes.length];
      noteIndex = (noteIndex + Math.floor(Math.random() * 3) + 1) % notes.length;

      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      noteGain.gain.setValueAtTime(0, this.ctx.currentTime);
      noteGain.gain.linearRampToValueAtTime(0.2, this.ctx.currentTime + 0.15);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 3.5);

      osc.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start();
      osc.stop(this.ctx.currentTime + 3.6);
    };

    playNote();
    this.timerInterval = setInterval(playNote, 2200);
  }

  private startLullabySound() {
    if (!this.ctx || !this.masterGain) return;
    // Traditional Kazakh lullaby pentatonic scale notes (E, G, A, B, D)
    const lullabyNotes = [329.63, 392.00, 440.00, 493.88, 587.33, 659.25];
    const sequence = [0, 1, 2, 1, 3, 2, 1, 0, 2, 4, 3, 2, 1, 0];
    let step = 0;

    const playBell = () => {
      if (!this.ctx || !this.masterGain || !this.isRunning) return;
      const osc = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const bellGain = this.ctx.createGain();

      osc.type = 'sine';
      osc2.type = 'triangle';

      const baseFreq = lullabyNotes[sequence[step % sequence.length]];
      step++;

      osc.frequency.setValueAtTime(baseFreq, this.ctx.currentTime);
      osc2.frequency.setValueAtTime(baseFreq * 2, this.ctx.currentTime);

      bellGain.gain.setValueAtTime(0, this.ctx.currentTime);
      bellGain.gain.linearRampToValueAtTime(0.22, this.ctx.currentTime + 0.05);
      bellGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 2.8);

      osc.connect(bellGain);
      osc2.connect(bellGain);
      bellGain.connect(this.masterGain);

      osc.start();
      osc2.start();
      osc.stop(this.ctx.currentTime + 2.9);
      osc2.stop(this.ctx.currentTime + 2.9);
    };

    playBell();
    this.timerInterval = setInterval(playBell, 1800);
  }

  private startForestSound() {
    this.startRainSound();
  }
}

export const audioEngine = new AudioEngine();
