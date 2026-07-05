import { useEffect, useRef } from "react";

/**
 * Fully synthesized bomb SFX via the Web Audio API — no audio assets.
 * The AudioContext is created lazily and resumed on the first user gesture
 * (arming the device), which satisfies browser autoplay policies.
 */
export type BombAudioController = {
  ensure: () => void;
  setMuted: (muted: boolean) => void;
  click: () => void;
  arm: () => void;
  disarm: () => void;
  /** Fire on each whole-second boundary; `remaining` is seconds left. */
  second: (remaining: number) => void;
  explode: () => void;
  dispose: () => void;
};

type AudioCtor = typeof AudioContext;

function getAudioCtor(): AudioCtor | null {
  if (typeof window === "undefined") return null;
  return window.AudioContext ?? (window as unknown as { webkitAudioContext?: AudioCtor }).webkitAudioContext ?? null;
}

function createController(): BombAudioController {
  const Ctor = getAudioCtor();
  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let noiseBuffer: AudioBuffer | null = null;
  let muted = false;
  let tickParity = false;

  const ensure = () => {
    if (!Ctor) return;
    if (!ctx) {
      ctx = new Ctor();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.9;
      master.connect(ctx.destination);

      const frames = Math.floor(ctx.sampleRate * 1.6);
      noiseBuffer = ctx.createBuffer(1, frames, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < frames; i += 1) data[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === "suspended") void ctx.resume();
  };

  const now = () => (ctx ? ctx.currentTime : 0);

  const tone = (
    freq: number,
    dur: number,
    peak: number,
    type: OscillatorType = "sine",
    glideTo?: number,
  ) => {
    if (!ctx || !master) return;
    const t = now();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (glideTo !== undefined) osc.frequency.exponentialRampToValueAtTime(Math.max(1, glideTo), t + dur);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(peak, t + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(master);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  };

  const noise = (dur: number, peak: number, filterType: BiquadFilterType, freq: number, glideTo?: number) => {
    if (!ctx || !master || !noiseBuffer) return;
    const t = now();
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(freq, t);
    if (glideTo !== undefined) filter.frequency.exponentialRampToValueAtTime(Math.max(20, glideTo), t + dur);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(peak, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter).connect(gain).connect(master);
    src.start(t);
    src.stop(t + dur + 0.02);
  };

  const click = () => {
    ensure();
    tone(1500, 0.05, 0.18, "square");
    noise(0.03, 0.12, "highpass", 3000);
  };

  const arm = () => {
    ensure();
    // mechanical clunk + rising confirmation tone
    noise(0.09, 0.3, "lowpass", 500);
    tone(320, 0.22, 0.22, "sawtooth", 720);
  };

  const disarm = () => {
    ensure();
    tone(520, 0.18, 0.18, "sawtooth", 200);
    noise(0.07, 0.2, "lowpass", 400);
  };

  const second = (remaining: number) => {
    if (remaining <= 0) return;
    ensure();
    tickParity = !tickParity;
    if (remaining <= 5) {
      // critical: sharp urgent double-blip
      tone(1760, 0.08, 0.24, "square");
      tone(2200, 0.05, 0.12, "square");
      noise(0.02, 0.08, "highpass", 4000);
    } else if (remaining <= 15) {
      // danger: firm mid beep
      tone(tickParity ? 1040 : 940, 0.09, 0.2, "triangle");
    } else {
      // armed: dry tick-tock
      tone(tickParity ? 900 : 660, 0.035, 0.12, "sine");
      noise(0.015, 0.09, "bandpass", 2200);
    }
  };

  const explode = () => {
    ensure();
    if (!ctx || !master) return;
    // sub boom
    tone(120, 1.3, 0.9, "sine", 28);
    tone(80, 1.1, 0.6, "triangle", 24);
    // blast crack
    noise(0.25, 0.9, "highpass", 1800);
    // debris rumble sweeping down
    noise(1.5, 0.7, "lowpass", 1400, 120);
    // mid body
    noise(0.6, 0.5, "bandpass", 600);
  };

  const setMuted = (next: boolean) => {
    muted = next;
    if (master && ctx) {
      master.gain.setTargetAtTime(muted ? 0 : 0.9, ctx.currentTime, 0.02);
    }
  };

  const dispose = () => {
    if (ctx) void ctx.close();
    ctx = null;
    master = null;
    noiseBuffer = null;
  };

  return { ensure, setMuted, click, arm, disarm, second, explode, dispose };
}

export function useBombAudio(): BombAudioController {
  const ref = useRef<BombAudioController | null>(null);
  if (ref.current === null) ref.current = createController();

  useEffect(() => {
    const controller = ref.current;
    return () => controller?.dispose();
  }, []);

  return ref.current;
}
