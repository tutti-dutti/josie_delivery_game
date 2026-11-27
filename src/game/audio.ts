export class Sounds {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private engine: OscillatorNode | null = null;
  private engineGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private nextNote = 0;
  private step = 0;
  private song = 0;
  private noise: AudioBuffer | null = null;
  muted = false;
  private readonly songs: {
    melody: number[];
    bass: number[];
    chords: number[][];
    step: number;
    feel: "sunny" | "bounce" | "coast" | "spark";
  }[] = [
    {
      feel: "sunny",
      step: 0.23,
      melody: [523, 659, 784, 880, 0, 784, 659, 587, 784, 880, 784, 659, 523, 587, 659, 784],
      bass: [131, 0, 131, 165, 98, 0, 98, 123, 110, 0, 110, 131, 87, 0, 87, 110],
      chords: [
        [262, 330, 392],
        [196, 247, 294],
        [220, 262, 330],
        [175, 220, 262],
      ],
    },
    {
      feel: "bounce",
      step: 0.2,
      melody: [587, 659, 784, 659, 880, 784, 659, 587, 523, 587, 659, 784, 659, 587, 523, 494],
      bass: [147, 0, 147, 175, 110, 0, 110, 131, 98, 0, 98, 117, 87, 0, 131, 147],
      chords: [
        [294, 370, 440],
        [196, 247, 294],
        [220, 277, 330],
        [247, 294, 370],
      ],
    },
    {
      feel: "coast",
      step: 0.28,
      melody: [440, 0, 523, 494, 0, 440, 392, 349, 330, 349, 392, 0, 440, 392, 349, 330],
      bass: [110, 0, 0, 110, 87, 0, 0, 87, 98, 0, 0, 98, 82, 0, 98, 110],
      chords: [
        [220, 262, 330],
        [175, 220, 262],
        [131, 165, 196],
        [196, 247, 294],
      ],
    },
    {
      feel: "spark",
      step: 0.19,
      melody: [659, 784, 988, 880, 784, 880, 1047, 880, 784, 698, 784, 880, 784, 659, 698, 784],
      bass: [165, 165, 0, 165, 131, 131, 0, 147, 110, 110, 0, 131, 98, 0, 110, 131],
      chords: [
        [262, 330, 392],
        [220, 277, 330],
        [175, 220, 262],
        [196, 247, 294],
      ],
    },
  ];

  unlock() {
    if (!this.ctx) {
      const ctx = new AudioContext();
      const master = ctx.createGain();
      master.gain.value = 0.45;
      master.connect(ctx.destination);
      const engineGain = ctx.createGain();
      engineGain.gain.value = 0;
      engineGain.connect(master);
      const engine = ctx.createOscillator();
      engine.type = "triangle";
      engine.frequency.value = 70;
      engine.connect(engineGain);
      engine.start();
      const musicGain = ctx.createGain();
      musicGain.gain.value = this.muted ? 0 : 1;
      musicGain.connect(master);
      this.ctx = ctx;
      this.musicGain = musicGain;
      this.noise = this.makeNoise(ctx);
      this.master = master;
      this.engine = engine;
      this.engineGain = engineGain;
      this.tickMusic();
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.master) this.master.gain.value = muted ? 0 : 0.45;
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(muted ? 0 : 1, this.ctx.currentTime, 0.05);
      if (!muted) this.tickMusic();
    }
    if (!muted && this.ctx?.state === "suspended") void this.ctx.resume();
  }

  keepMusic() {
    if (!this.ctx || this.muted) return;
    if (this.ctx.state === "suspended") void this.ctx.resume();
    if (this.musicGain) this.musicGain.gain.setTargetAtTime(1, this.ctx.currentTime, 0.05);
    this.tickMusic();
  }

  setSpeed(speed: number) {
    if (!this.engine || !this.engineGain || !this.ctx) return;
    const s = Math.abs(speed);
    this.engine.frequency.setTargetAtTime(64 + s * 6, this.ctx.currentTime, 0.08);
    const vol = this.muted ? 0 : Math.min(0.07, s * 0.0035);
    this.engineGain.gain.setTargetAtTime(vol, this.ctx.currentTime, 0.08);
    this.tickMusic();
  }

  private makeNoise(ctx: AudioContext) {
    const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
    return buffer;
  }

  private tickMusic() {
    if (!this.ctx || !this.musicGain || this.muted) return;
    const now = this.ctx.currentTime;
    if (this.nextNote < now) this.nextNote = now + 0.02;
    while (this.nextNote < now + 1.4) {
      if (this.step > 0 && this.step % 128 === 0) this.song = (this.song + 1) % this.songs.length;
      const tune = this.songs[this.song];
      if (!tune) break;
      const beat = this.step % 16;
      const at = this.nextNote;
      this.beatDrums(tune.feel, beat, at);
      const bass = tune.bass[beat] ?? 0;
      if (bass > 0) this.note(bass, at, tune.feel === "coast" ? 0.36 : 0.22, "sawtooth", tune.feel === "coast" ? 0.24 : 0.34);
      if (beat % 4 === 0) {
        const chord = tune.chords[Math.floor(this.step / 4) % tune.chords.length] ?? [];
        for (const freq of chord) this.note(freq, at, tune.feel === "coast" ? 0.9 : 0.7, "triangle", tune.feel === "coast" ? 0.12 : 0.16);
      }
      const lead = tune.melody[beat] ?? 0;
      if (lead > 0) this.playLead(tune.feel, lead, beat, at);
      this.step += 1;
      this.nextNote += tune.step;
    }
  }

  private beatDrums(feel: "sunny" | "bounce" | "coast" | "spark", beat: number, at: number) {
    if (feel === "coast") {
      if (beat % 4 === 0) this.hat(at, false);
      if (beat === 0 || beat === 10) this.kick(at);
      if (beat === 8) this.snare(at);
      return;
    }
    if (feel === "bounce") {
      this.hat(at, beat % 4 === 2);
      if (beat % 8 === 0 || beat === 3 || beat === 11) this.kick(at);
      if (beat === 4 || beat === 12) this.snare(at);
      return;
    }
    if (feel === "spark") {
      this.hat(at, beat % 2 === 1);
      if (beat === 0 || beat === 7 || beat === 8) this.kick(at);
      if (beat === 4 || beat === 12) this.snare(at);
      return;
    }
    this.hat(at, beat % 2 === 1);
    if (beat % 4 === 0 || beat === 10) this.kick(at);
    if (beat % 8 === 4) this.snare(at);
  }

  private playLead(feel: "sunny" | "bounce" | "coast" | "spark", lead: number, beat: number, at: number) {
    if (feel === "coast") {
      this.note(lead, at, 0.46, "sine", 0.2);
      if (beat % 8 === 0) this.bell(lead * 2, at);
      return;
    }
    if (feel === "bounce") {
      this.note(lead, at, 0.16, "square", 0.14);
      this.note(lead * 1.5, at, 0.12, "triangle", 0.06);
      if (beat % 2 === 0) this.bell(lead * 2, at);
      return;
    }
    if (feel === "spark") {
      this.note(lead, at, 0.12, "square", 0.13);
      this.note(lead * 1.005, at, 0.1, "sawtooth", 0.06);
      this.bell(lead * 2, at);
      return;
    }
    this.note(lead, at, 0.2, "square", 0.16);
    this.note(lead * 1.005, at, 0.2, "sawtooth", 0.08);
    if (beat % 4 === 0) this.bell(lead * 2, at);
  }

  private kick(at: number) {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(170, at);
    osc.frequency.exponentialRampToValueAtTime(46, at + 0.12);
    gain.gain.setValueAtTime(0.85, at);
    gain.gain.exponentialRampToValueAtTime(0.001, at + 0.22);
    osc.connect(gain);
    gain.connect(this.musicGain);
    osc.start(at);
    osc.stop(at + 0.24);
  }

  private snare(at: number) {
    this.noiseHit(at, 0.16, 0.42, 900);
    this.note(190, at, 0.1, "triangle", 0.22);
  }

  private hat(at: number, open: boolean) {
    this.noiseHit(at, open ? 0.09 : 0.04, open ? 0.16 : 0.1, 5000);
  }

  private bell(freq: number, at: number) {
    this.note(freq, at, 0.35, "sine", 0.14);
    this.note(freq * 2.01, at, 0.22, "sine", 0.06);
  }

  private noiseHit(at: number, dur: number, vol: number, highpass: number) {
    if (!this.ctx || !this.musicGain || !this.noise) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = highpass;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol, at);
    gain.gain.exponentialRampToValueAtTime(0.001, at + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    src.start(at);
    src.stop(at + dur + 0.02);
  }

  private note(freq: number, at: number, dur: number, type: OscillatorType, vol: number) {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, at);
    gain.gain.exponentialRampToValueAtTime(0.001, at + dur);
    osc.connect(gain);
    gain.connect(this.musicGain);
    osc.start(at);
    osc.stop(at + dur + 0.02);
  }

  private beep(freq: number, at: number, dur: number, type: OscillatorType, vol: number) {
    if (!this.ctx || !this.master || this.muted) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, at);
    gain.gain.exponentialRampToValueAtTime(0.001, at + dur);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(at);
    osc.stop(at + dur + 0.02);
  }

  ring() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.beep(880, t, 0.12, "sine", 0.18);
    this.beep(1175, t + 0.16, 0.16, "sine", 0.18);
    this.beep(880, t + 0.42, 0.12, "sine", 0.16);
    this.beep(1175, t + 0.58, 0.18, "sine", 0.16);
  }

  pickup() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.beep(523, t, 0.12, "sine", 0.2);
    this.beep(784, t + 0.1, 0.18, "sine", 0.2);
  }

  cash() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.beep(880, t, 0.1, "square", 0.07);
    this.beep(1175, t + 0.09, 0.12, "square", 0.07);
    this.beep(1568, t + 0.18, 0.2, "square", 0.06);
  }

  bump() {
    if (!this.ctx) return;
    this.beep(95, this.ctx.currentTime, 0.14, "sawtooth", 0.1);
  }

  horn() {
    if (!this.ctx || !this.master || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const bus = ctx.createGain();
    bus.gain.setValueAtTime(1, t);
    bus.connect(this.master);
    const tone = (freq: number, at: number, dur: number, type: OscillatorType, vol: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, at);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.94, at + dur);
      gain.gain.setValueAtTime(vol, at);
      gain.gain.setValueAtTime(vol * 0.9, at + dur * 0.65);
      gain.gain.exponentialRampToValueAtTime(0.001, at + dur);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(at);
      osc.stop(at + dur + 0.02);
    };
    const blast = (at: number, dur: number) => {
      tone(412, at, dur, "square", 0.85);
      tone(498, at, dur, "sawtooth", 0.7);
      tone(824, at, dur, "square", 0.22);
    };
    blast(t, 0.3);
    blast(t + 0.34, 0.38);
  }

  stop() {
    try {
      this.engine?.stop();
    } catch {
      /* already stopped */
    }
    void this.ctx?.close();
    this.ctx = null;
    this.engine = null;
    this.master = null;
    this.engineGain = null;
    this.musicGain = null;
  }
}
