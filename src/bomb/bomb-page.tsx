import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

import { useBombAudio } from "./use-bomb-audio";

type Phase = "idle" | "armed" | "danger" | "critical" | "detonated";

const DANGER_AT = 15; // seconds remaining
const CRITICAL_AT = 5; // seconds remaining
const TICK_MS = 50;

const PRESETS = [
  { label: "10s", seconds: 10 },
  { label: "30s", seconds: 30 },
  { label: "1:00", seconds: 60 },
  { label: "3:00", seconds: 180 },
  { label: "5:00", seconds: 300 },
];

function clampSeconds(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 60;
  return Math.min(Math.floor(value), 60 * 60);
}

function readInitialSeconds(): number {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("t");
  return raw ? clampSeconds(Number.parseInt(raw, 10)) : 60;
}

function formatTime(msRemaining: number): string {
  const total = Math.max(0, msRemaining);
  const seconds = total / 1000;
  if (seconds < 10) return seconds.toFixed(1).padStart(4, "0");
  const whole = Math.ceil(seconds);
  const mm = Math.floor(whole / 60);
  const ss = whole % 60;
  return `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
}

export function BombPage() {
  const audio = useBombAudio();

  const [durationMs, setDurationMs] = useState(() => readInitialSeconds() * 1000);
  const [remainingMs, setRemainingMs] = useState(durationMs);
  const [running, setRunning] = useState(false);
  const [detonated, setDetonated] = useState(false);
  const [muted, setMuted] = useState(false);

  const deadlineRef = useRef<number | null>(null);
  const loopRef = useRef<number | null>(null);
  const prevSecRef = useRef<number | null>(null);

  const stopLoop = useCallback(() => {
    if (loopRef.current !== null) {
      window.clearTimeout(loopRef.current);
      loopRef.current = null;
    }
  }, []);

  const detonate = useCallback(() => {
    stopLoop();
    audio.explode();
    setRunning(false);
    setRemainingMs(0);
    setDetonated(true);
    deadlineRef.current = null;
  }, [stopLoop, audio]);

  useEffect(() => {
    if (!running) return;

    const tick = () => {
      const deadline = deadlineRef.current;
      if (deadline === null) return;
      const left = deadline - performance.now();
      if (left <= 0) {
        detonate();
        return;
      }
      const whole = Math.ceil(left / 1000);
      if (prevSecRef.current !== null && whole < prevSecRef.current) {
        audio.second(whole);
      }
      prevSecRef.current = whole;
      setRemainingMs(left);
      loopRef.current = window.setTimeout(tick, TICK_MS);
    };

    loopRef.current = window.setTimeout(tick, TICK_MS);
    return stopLoop;
  }, [running, detonate, stopLoop, audio]);

  const start = useCallback(() => {
    if (running || detonated) return;
    const left = remainingMs > 0 ? remainingMs : durationMs;
    deadlineRef.current = performance.now() + left;
    prevSecRef.current = Math.ceil(left / 1000);
    audio.arm();
    setRemainingMs(left);
    setRunning(true);
  }, [running, detonated, remainingMs, durationMs, audio]);

  const pause = useCallback(() => {
    if (!running) return;
    stopLoop();
    audio.disarm();
    setRunning(false);
    if (deadlineRef.current !== null) {
      setRemainingMs(Math.max(0, deadlineRef.current - performance.now()));
    }
    deadlineRef.current = null;
  }, [running, stopLoop, audio]);

  const reset = useCallback(() => {
    stopLoop();
    audio.disarm();
    setRunning(false);
    setDetonated(false);
    deadlineRef.current = null;
    prevSecRef.current = null;
    setRemainingMs(durationMs);
  }, [durationMs, stopLoop, audio]);

  const applyPreset = useCallback(
    (seconds: number) => {
      stopLoop();
      audio.click();
      setRunning(false);
      setDetonated(false);
      deadlineRef.current = null;
      prevSecRef.current = null;
      const ms = seconds * 1000;
      setDurationMs(ms);
      setRemainingMs(ms);
    },
    [stopLoop, audio],
  );

  const addTime = useCallback(
    (seconds: number) => {
      audio.click();
      const deltaMs = seconds * 1000;
      setRemainingMs((prev) => {
        if (running && deadlineRef.current !== null) deadlineRef.current += deltaMs;
        return Math.max(0, prev + deltaMs);
      });
    },
    [running, audio],
  );

  const toggleSwitch = useCallback(() => {
    if (detonated) return;
    if (running) pause();
    else start();
  }, [detonated, running, pause, start]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      audio.setMuted(next);
      audio.click();
      return next;
    });
  }, [audio]);

  const secondsLeft = remainingMs / 1000;
  const phase: Phase = detonated
    ? "detonated"
    : !running && remainingMs === durationMs
      ? "idle"
      : secondsLeft <= CRITICAL_AT
        ? "critical"
        : secondsLeft <= DANGER_AT
          ? "danger"
          : "armed";

  const progress = durationMs > 0 ? Math.max(0, Math.min(1, remainingMs / durationMs)) : 0;
  const display = formatTime(remainingMs);
  const ghost = display.replace(/\d/g, "8");

  const statusColor = useMemo(() => {
    switch (phase) {
      case "danger":
      case "critical":
      case "detonated":
        return "oklch(0.63 0.24 28)";
      case "armed":
        return "oklch(0.68 0.22 42)";
      default:
        return "oklch(0.86 0.15 178)";
    }
  }, [phase]);

  const statusLabel = useMemo(() => {
    switch (phase) {
      case "idle":
        return "Seguro";
      case "armed":
        return "Armada";
      case "danger":
        return "Peligro";
      case "critical":
        return "Crítico";
      case "detonated":
        return "Detonada";
    }
  }, [phase]);

  return (
    <div className="bomb-root" data-phase={phase}>
      <div className="bomb-ambient" />
      <div className="bomb-scorch" />

      <div className="bomb-frame" aria-hidden>
        <span className="tl">
          <b>UNIT</b> DTX-04
        </span>
        <span className="tr">
          <b>CH</b> 07 · <b>PWR</b> 98%
        </span>
        <span className="bl">
          <b>SEC</b> {statusLabel.toUpperCase()}
        </span>
        <span className="br">
          <b>SN</b> 4B-1994-CV
        </span>
      </div>

      {!detonated && (
        <div className="bomb-device">
          <div className="bomb-hazard" />
          <svg className="bomb-connector" width="70" height="34" viewBox="0 0 70 34" fill="none" aria-hidden>
            <path d="M20 34 C20 12 8 18 6 2" stroke="oklch(0.6 0.22 28)" strokeWidth="3" strokeLinecap="round" />
            <path d="M50 34 C50 12 62 18 64 2" stroke="oklch(0.7 0.14 250)" strokeWidth="3" strokeLinecap="round" />
            <rect x="24" y="20" width="22" height="14" rx="3" fill="oklch(0.22 0.01 70)" stroke="oklch(0.05 0 0)" />
            <circle cx="30" cy="27" r="2" fill="oklch(0.6 0.22 28)" />
            <circle cx="40" cy="27" r="2" fill="oklch(0.7 0.14 250)" />
          </svg>

          <div className="bomb-body">
            <div className="bomb-header">
              <span className="bomb-brand">
                DETONADOR <small>C-4 / TEMPORIZADOR</small>
              </span>
              <span className="bomb-headmeta">
                <span className="bomb-status" style={{ color: statusColor }}>
                  <span className="dot" />
                  {statusLabel}
                </span>
                <button
                  type="button"
                  className="bomb-mute"
                  onClick={toggleMute}
                  aria-label={muted ? "Activar sonido" : "Silenciar"}
                  title={muted ? "Activar sonido" : "Silenciar"}
                >
                  {muted ? <IconMuted /> : <IconSound />}
                </button>
              </span>
            </div>

            <div className="bomb-readout">
              <div className="bomb-display">
                <div className="bomb-ghost" aria-hidden>
                  {ghost}
                </div>
                <div className="bomb-time">{display}</div>
              </div>
              <div className="bomb-sub">
                {phase === "idle"
                  ? "listo para armar"
                  : phase === "detonated"
                    ? "detonado"
                    : running
                      ? "detonación en curso"
                      : "en pausa"}
              </div>
              <div className="bomb-plate">
                <span>Peligro</span>
                <span className="rule" />
                <span>Explosivo</span>
              </div>
            </div>

            <div className="bomb-fuse" aria-hidden>
              <div className="bomb-fuse-fill" style={{ width: `${progress * 100}%` }} />
            </div>

            <div className="bomb-deck">
              <div className="bomb-switch" data-on={running}>
                <button
                  type="button"
                  className="bomb-switch-track"
                  role="switch"
                  aria-checked={running}
                  aria-label={running ? "Desarmar" : "Armar"}
                  onClick={toggleSwitch}
                  disabled={remainingMs <= 0}
                >
                  <span className="bomb-switch-lever" />
                </button>
                <span className="bomb-switch-labels">
                  <span className="on">ARM</span>
                  <span className="off">OFF</span>
                </span>
                <span className="bomb-switch-cap">{running ? "armado" : "seguro"}</span>
              </div>

              <div className="bomb-deck-right">
                <div className="bomb-presets">
                  {PRESETS.map((preset) => (
                    <button
                      key={preset.seconds}
                      type="button"
                      className="bomb-chip"
                      aria-pressed={durationMs === preset.seconds * 1000}
                      onClick={() => applyPreset(preset.seconds)}
                      disabled={running}
                    >
                      {preset.label}
                    </button>
                  ))}
                  <button type="button" className="bomb-chip" onClick={() => addTime(30)}>
                    +30s
                  </button>
                </div>
                <button type="button" className="btn-ghost bomb-reset" onClick={reset}>
                  Reiniciar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {detonated && <Detonation onReset={reset} />}

      <div className="bomb-hint">
        tip: usa <code>?t=SEGUNDOS</code> en la URL para fijar el tiempo
      </div>
    </div>
  );
}

function Detonation({ onReset }: { onReset: () => void }) {
  const particles = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => {
        const angle = (i / 34) * Math.PI * 2 + Math.random() * 0.5;
        const dist = 240 + Math.random() * 420;
        const size = 6 + Math.random() * 14;
        return {
          id: i,
          dx: `${Math.cos(angle) * dist}px`,
          dy: `${Math.sin(angle) * dist}px`,
          delay: `${Math.random() * 0.14}s`,
          color: Math.random() > 0.5 ? "oklch(0.72 0.19 55)" : "oklch(0.85 0.16 88)",
          size,
        };
      }),
    [],
  );

  return (
    <div className="bomb-detonated">
      <div className="bomb-boom" aria-hidden>
        <div className="bomb-flash" />
        <div className="bomb-smoke" />
        <div className="bomb-shockwave" />
        <div className="bomb-shockwave two" />
        <div className="bomb-shockwave three" />
        {particles.map((p) => (
          <span
            key={p.id}
            className="bomb-particle"
            style={
              {
                "--dx": p.dx,
                "--dy": p.dy,
                animationDelay: p.delay,
                background: p.color,
                width: p.size,
                height: p.size,
                boxShadow: `0 0 12px ${p.color}`,
              } as CSSProperties
            }
          />
        ))}
        <div className="bomb-boom-label">BOOM</div>
      </div>

      <div className="bomb-again">
        <div className="bomb-again-inner">
          <p>objetivo neutralizado</p>
          <button type="button" className="btn-phosphor" onClick={onReset}>
            Rearmar
          </button>
        </div>
      </div>
    </div>
  );
}

function IconSound() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5 6 9H2v6h4l5 4z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M19 5a9 9 0 0 1 0 14" />
    </svg>
  );
}

function IconMuted() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5 6 9H2v6h4l5 4z" />
      <path d="m22 9-6 6" />
      <path d="m16 9 6 6" />
    </svg>
  );
}
