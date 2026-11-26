// Gentle Web Audio API sound effects for playful tactile feedback
// Only plays when user explicitly enables sound

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(
  enabled: boolean,
  freq: number,
  duration = 0.14,
  type: OscillatorType = 'sine',
  gainPeak = 0.08
): void {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(gainPeak, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration + 0.02);
  } catch {
    // Ignore audio errors on restricted environments
  }
}

export function playPageFlipSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(true, 340, 0.09, 'triangle', 0.06);
  setTimeout(() => playTone(true, 510, 0.11, 'sine', 0.05), 45);
}

export function playMagicChime(enabled: boolean): void {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((note, idx) => {
    setTimeout(() => playTone(true, note, 0.22, 'sine', 0.06), idx * 55);
  });
}

export function playBookPickSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(true, 440, 0.1, 'triangle', 0.07);
  setTimeout(() => playTone(true, 660, 0.14, 'sine', 0.06), 65);
}

export function playStampSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(true, 260, 0.08, 'square', 0.04);
  setTimeout(() => playTone(true, 587.33, 0.16, 'sine', 0.08), 55);
  setTimeout(() => playTone(true, 880, 0.24, 'sine', 0.07), 130);
}
