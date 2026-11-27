import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

function playSoothingChime(turningOn) {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    if (ctx.state === "suspended") ctx.resume();
    const now = ctx.currentTime;
    const notes = turningOn ? [523.25, 659.25] : [523.25, 392.0];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.001, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.22, now + i * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.45);
    });
  } catch {}
}

export default function PullLamp() {
  const [on, setOn] = useState(false);
  const [pulling, setPulling] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.lamp = on ? "on" : "off";
    return () => { delete document.documentElement.dataset.lamp; };
  }, [on]);

  const toggleLamp = () => {
    setPulling(true);
    setOn((v) => {
      const next = !v;
      playSoothingChime(next);
      return next;
    });
    setTimeout(() => setPulling(false), 320);
  };

  return (
    <>
      {on && createPortal(
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 35,
            pointerEvents: "none",
            background:
              "radial-gradient(ellipse 60% 45% at 85% 6%, rgba(251, 191, 36, 0.10) 0%, rgba(245, 158, 11, 0.03) 45%, transparent 75%)",
            transition: "opacity 0.4s ease",
          }}
        />,
        document.body
      )}

      <div
        style={{
          position: "absolute",
          top: "100%",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          userSelect: "none",
        }}
      >
        <button
          type="button"
          onClick={toggleLamp}
          title={on ? "Pull cord to turn off" : "Pull cord to turn on Warm Lamp"}
          aria-label="Toggle desk lamp"
          style={{
            background: "transparent",
            border: "none",
            padding: "0 10px 8px",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: pulling ? "translateY(8px) rotate(-3deg)" : "translateY(0) rotate(0deg)",
            transition: "transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        >
          <div style={{ width: "2px", height: "10px", background: "#64748b" }} />
          <div
            style={{
              width: "36px",
              height: "18px",
              borderRadius: "18px 18px 5px 5px",
              background: on ? "linear-gradient(180deg, #d97706, #92400e)" : "linear-gradient(180deg, #334155, #1e293b)",
              border: "1px solid rgba(255,255,255,0.22)",
              boxShadow: on ? "0 4px 14px rgba(217, 119, 6, 0.45)" : "0 4px 12px rgba(0,0,0,0.45)",
            }}
          />
          <div
            style={{
              width: "10px",
              height: "6px",
              borderRadius: "0 0 8px 8px",
              background: on ? "#fcd34d" : "#475569",
              boxShadow: on ? "0 0 12px 4px rgba(252, 211, 77, 0.45)" : "none",
            }}
          />
          <div
            style={{
              width: "2px",
              height: pulling ? "34px" : "22px",
              background: "#94a3b8",
              transition: "height 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          />
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: on ? "#f59e0b" : "#38bdf8",
              border: "1.5px solid #e2e8f0",
            }}
          />
        </button>
      </div>
    </>
  );
}
