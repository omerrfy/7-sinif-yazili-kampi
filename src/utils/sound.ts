// Cheerful, non-intrusive Web Audio API sound effects (zero external assets)

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function playTone(
  frequency: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'sine',
  peakGain = 0.08
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore audio context autoplay errors silently
  }
}

export function playCorrectSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0, 0.12, 'triangle', 0.08); // C5
  playTone(659.25, 0.09, 0.18, 'triangle', 0.09); // E5
}

export function playWrongSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(311.13, 0, 0.12, 'triangle', 0.06); // Eb4
  playTone(261.63, 0.1, 0.16, 'triangle', 0.05); // C4
}

export function playClickSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(580, 0, 0.045, 'sine', 0.04);
}

export function playFlipSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(440, 0, 0.05, 'sine', 0.035);
  playTone(554.37, 0.04, 0.06, 'sine', 0.03);
}

export function playSuccessFanfare(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0, 0.12, 'triangle', 0.075); // C5
  playTone(659.25, 0.09, 0.12, 'triangle', 0.08); // E5
  playTone(783.99, 0.18, 0.14, 'triangle', 0.085); // G5
  playTone(1046.5, 0.28, 0.28, 'triangle', 0.09); // C6
}

export function playTimerDoneSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(659.25, 0, 0.22, 'sine', 0.08);
  playTone(880, 0.2, 0.25, 'sine', 0.08);
  playTone(1046.5, 0.42, 0.35, 'sine', 0.09);
}
