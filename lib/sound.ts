"use client";

const SOUND_STORAGE_KEY = "portfolio-sound-enabled";

let audioCtx: AudioContext | null = null;
const listeners = new Set<(enabled: boolean) => void>();

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume();
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const stored = window.localStorage.getItem(SOUND_STORAGE_KEY);
    return stored === null ? true : stored === "true";
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, String(enabled));
  } catch {
    // Ignore storage errors in restricted contexts
  }
  listeners.forEach((listener) => listener(enabled));
}

export function subscribeSoundChange(
  listener: (enabled: boolean) => void,
): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function playTone({
  startFreq,
  endFreq,
  duration,
  type = "sine",
  gainPeak = 0.055,
  delay = 0,
  filterFreq = 2200,
}: {
  startFreq: number;
  endFreq: number;
  duration: number;
  type?: OscillatorType;
  gainPeak?: number;
  delay?: number;
  filterFreq?: number;
}) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(startFreq, now);
  osc.frequency.exponentialRampToValueAtTime(
    Math.max(20, endFreq),
    now + duration,
  );

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(filterFreq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.01);
}

/**
 * Warm, soft tactile click/pop inspired by mechanical glass UI taps.
 */
export function playClickSound(): void {
  if (!isSoundEnabled()) return;
  // Soft rounded body
  playTone({
    startFreq: 520,
    endFreq: 210,
    duration: 0.048,
    type: "sine",
    gainPeak: 0.06,
    filterFreq: 1600,
  });
  // Crisp micro-transient
  playTone({
    startFreq: 1350,
    endFreq: 680,
    duration: 0.018,
    type: "triangle",
    gainPeak: 0.025,
    filterFreq: 2400,
  });
}

/**
 * Crisp wooden marimba-like tick for filter pills and tabs.
 */
export function playTabTick(): void {
  if (!isSoundEnabled()) return;
  playTone({
    startFreq: 740,
    endFreq: 480,
    duration: 0.036,
    type: "sine",
    gainPeak: 0.05,
    filterFreq: 1900,
  });
}

/**
 * Harmonic two-note pluck for theme switching.
 */
export function playThemeToggleSound(toDark: boolean): void {
  if (!isSoundEnabled()) return;
  if (toDark) {
    playTone({
      startFreq: 659.25, // E5
      endFreq: 640,
      duration: 0.09,
      type: "sine",
      gainPeak: 0.045,
      filterFreq: 1800,
    });
    playTone({
      startFreq: 493.88, // B4
      endFreq: 480,
      duration: 0.14,
      type: "sine",
      gainPeak: 0.05,
      delay: 0.055,
      filterFreq: 1500,
    });
  } else {
    playTone({
      startFreq: 523.25, // C5
      endFreq: 530,
      duration: 0.08,
      type: "sine",
      gainPeak: 0.045,
      filterFreq: 2400,
    });
    playTone({
      startFreq: 659.25, // E5
      endFreq: 670,
      duration: 0.14,
      type: "sine",
      gainPeak: 0.05,
      delay: 0.055,
      filterFreq: 2600,
    });
  }
}

/**
 * Warm ascending chord chime for copy/success actions.
 */
export function playSuccessChime(): void {
  if (!isSoundEnabled()) return;
  const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
  notes.forEach((freq, idx) => {
    playTone({
      startFreq: freq,
      endFreq: freq * 1.005,
      duration: 0.16,
      type: "sine",
      gainPeak: 0.04,
      delay: idx * 0.048,
      filterFreq: 2600,
    });
  });
}
