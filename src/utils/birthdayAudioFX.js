let sharedAudioCtx = null;

function getAudioContext(soundEnabled) {
  if (!soundEnabled || typeof window === "undefined") return null;
  if (!sharedAudioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx && sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playTone(ctx, freq, duration = 0.45, delay = 0, vol = 0.045) {
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(vol, ctx.currentTime + delay + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.05);
  } catch {
    // Audio playback blocked
  }
}

export function playSoftChime(soundEnabled = true) {
  const ctx = getAudioContext(soundEnabled);
  if (!ctx) return;
  playTone(ctx, 523.25, 0.55, 0, 0.045);
  playTone(ctx, 659.25, 0.55, 0.09, 0.04);
  playTone(ctx, 783.99, 0.75, 0.18, 0.04);
}

export function playNote(freq = 440, duration = 0.5, vol = 0.03, soundEnabled = true) {
  const ctx = getAudioContext(soundEnabled);
  if (!ctx) return;
  playTone(ctx, freq, duration, 0, vol);
}

export function playSoftClick(soundEnabled = true) {
  playNote(440, 0.2, 0.025, soundEnabled);
}
