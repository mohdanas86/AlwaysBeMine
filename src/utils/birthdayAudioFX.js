let sharedAudioCtx = null;
let sharedReverbBus = null;
let noiseBufferCache = null;

function getAudioEngine(soundEnabled) {
  if (!soundEnabled || typeof window === "undefined") return null;
  if (!sharedAudioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }

  if (!sharedReverbBus) {
    const dry = sharedAudioCtx.createGain();
    dry.gain.value = 0.86;

    const wet = sharedAudioCtx.createGain();
    wet.gain.value = 0.28;

    const delay = sharedAudioCtx.createDelay(0.6);
    delay.delayTime.value = 0.14;

    const feedback = sharedAudioCtx.createGain();
    feedback.gain.value = 0.32;

    const warmth = sharedAudioCtx.createBiquadFilter();
    warmth.type = "lowpass";
    warmth.frequency.value = 2600;

    dry.connect(sharedAudioCtx.destination);
    delay.connect(warmth);
    warmth.connect(feedback);
    feedback.connect(delay);
    warmth.connect(wet);
    wet.connect(sharedAudioCtx.destination);

    sharedReverbBus = {
      connect(node) {
        node.connect(dry);
        node.connect(delay);
      },
    };
  }

  return { ctx: sharedAudioCtx, bus: sharedReverbBus };
}

function getNoiseBuffer(ctx) {
  if (noiseBufferCache && noiseBufferCache.sampleRate === ctx.sampleRate) {
    return noiseBufferCache;
  }
  const length = Math.floor(ctx.sampleRate * 0.4);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const channel = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1;
    // Soft pink-leaning noise for silky wind & paper textures
    last = (last + 0.08 * white) / 1.08;
    channel[i] = last * 2.4;
  }
  noiseBufferCache = buffer;
  return buffer;
}

function playWarmTone(engine, freq, duration = 0.7, delay = 0, vol = 0.04, type = "triangle") {
  try {
    const { ctx, bus } = engine;
    const t = ctx.currentTime + delay;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);

    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * 2, t);

    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(0.18, t);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(Math.min(4800, freq * 5), t);
    filter.frequency.exponentialRampToValueAtTime(Math.max(800, freq * 1.6), t + duration);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    osc.connect(filter);
    overtone.connect(overGain);
    overGain.connect(filter);
    filter.connect(gain);
    bus.connect(gain);

    osc.start(t);
    overtone.start(t);
    osc.stop(t + duration + 0.05);
    overtone.stop(t + duration + 0.05);
  } catch {
    // Ignore audio errors
  }
}

function playFilteredNoise(engine, { duration = 0.2, startFreq = 1600, endFreq = 400, vol = 0.05, delay = 0, filterType = "bandpass" }) {
  try {
    const { ctx, bus } = engine;
    const t = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = getNoiseBuffer(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.Q.value = 1.2;
    filter.frequency.setValueAtTime(startFreq, t);
    filter.frequency.exponentialRampToValueAtTime(Math.max(120, endFreq), t + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    src.connect(filter);
    filter.connect(gain);
    bus.connect(gain);

    src.start(t);
    src.stop(t + duration + 0.04);
  } catch {
    // Ignore audio errors
  }
}

export function playGiftOpenChime(soundEnabled = true) {
  const engine = getAudioEngine(soundEnabled);
  if (!engine) return;
  // Lush Fmaj9 harp glissando
  const notes = [349.23, 440.0, 523.25, 659.25, 783.99, 1046.5];
  notes.forEach((f, idx) => {
    playWarmTone(engine, f, 0.95, idx * 0.055, 0.036, "triangle");
  });
}

export function playCardFlipChime(soundEnabled = true) {
  const engine = getAudioEngine(soundEnabled);
  if (!engine) return;
  playFilteredNoise(engine, { duration: 0.09, startFreq: 1800, endFreq: 700, vol: 0.025 });
  playWarmTone(engine, 587.33, 0.48, 0, 0.03, "triangle");
  playWarmTone(engine, 880.0, 0.58, 0.055, 0.024, "sine");
}

export function playPolaroidSwipe(soundEnabled = true) {
  const engine = getAudioEngine(soundEnabled);
  if (!engine) return;
  playFilteredNoise(engine, { duration: 0.14, startFreq: 1200, endFreq: 2600, vol: 0.032 });
  playWarmTone(engine, 659.25, 0.25, 0.02, 0.016, "sine");
}

export function playEnvelopeOpenFx(soundEnabled = true) {
  const engine = getAudioEngine(soundEnabled);
  if (!engine) return;
  playFilteredNoise(engine, { duration: 0.22, startFreq: 950, endFreq: 2200, vol: 0.036 });
  [523.25, 659.25, 783.99, 987.77].forEach((f, idx) => {
    playWarmTone(engine, f, 0.85, 0.05 + idx * 0.06, 0.03, "triangle");
  });
}

const CANDLE_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0];

export function playCandleBlowFx(idx = 0, soundEnabled = true) {
  const engine = getAudioEngine(soundEnabled);
  if (!engine) return;
  playFilteredNoise(engine, {
    duration: 0.22,
    startFreq: 900,
    endFreq: 260,
    vol: 0.045,
    filterType: "lowpass",
  });
  const freq = CANDLE_NOTES[idx % CANDLE_NOTES.length];
  playWarmTone(engine, freq, 0.52, 0.03, 0.028, "triangle");
}

export function playAllCandlesCelebrateFx(soundEnabled = true) {
  const engine = getAudioEngine(soundEnabled);
  if (!engine) return;
  // Crisp champagne-style pop + warm golden Gmaj9 chord
  playFilteredNoise(engine, { duration: 0.11, startFreq: 2400, endFreq: 550, vol: 0.055 });
  [392.0, 493.88, 587.33, 739.99, 880.0, 1174.66].forEach((f, idx) => {
    playWarmTone(engine, f, 1.15, idx * 0.05, 0.036, "triangle");
  });
}

export function playLanternLaunchFx(soundEnabled = true) {
  const engine = getAudioEngine(soundEnabled);
  if (!engine) return;
  playFilteredNoise(engine, { duration: 0.28, startFreq: 420, endFreq: 1400, vol: 0.028 });
  [329.63, 493.88, 659.25, 830.61].forEach((f, idx) => {
    playWarmTone(engine, f, 1.1, idx * 0.075, 0.028, "sine");
  });
}

export function playVoucherRedeemFx(soundEnabled = true) {
  const engine = getAudioEngine(soundEnabled);
  if (!engine) return;
  // Tactile stamp thump + sparkle chime
  try {
    const { ctx, bus } = engine;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(145, t);
    osc.frequency.exponentialRampToValueAtTime(52, t + 0.09);
    g.gain.setValueAtTime(0.08, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
    osc.connect(g);
    bus.connect(g);
    osc.start(t);
    osc.stop(t + 0.12);
  } catch {
    // Ignore audio error
  }
  playWarmTone(engine, 659.25, 0.65, 0.04, 0.032, "triangle");
  playWarmTone(engine, 987.77, 0.85, 0.11, 0.03, "sine");
}

export function playChapterGlideFx(soundEnabled = true) {
  const engine = getAudioEngine(soundEnabled);
  if (!engine) return;
  playWarmTone(engine, 523.25, 0.34, 0, 0.016, "sine");
}

export function playNote(freq = 440, duration = 0.5, vol = 0.03, soundEnabled = true) {
  const engine = getAudioEngine(soundEnabled);
  if (!engine) return;
  playWarmTone(engine, freq, duration, 0, vol, "triangle");
}

export function playSoftChime(soundEnabled = true) {
  playGiftOpenChime(soundEnabled);
}

export function playSoftClick(soundEnabled = true) {
  playChapterGlideFx(soundEnabled);
}
