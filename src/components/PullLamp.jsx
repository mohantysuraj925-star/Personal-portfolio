import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export default function PullLamp() {
  const [on, setOn] = useState(false);
  const [pulling, setPulling] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.lamp = on ? "on" : "off";
    return () => { delete document.documentElement.dataset.lamp; };
  }, [on]);

  const toggleLamp = () => {
    setPulling(true);
    setOn((v) => !v);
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
              "radial-gradient(ellipse 55% 45% at 84% 8%, rgba(245, 158, 11, 0.08) 0%, rgba(217, 119, 6, 0.025) 45%, transparent 75%)",
            transition: "opacity 0.45s ease",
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
          title={on ? "Pull cord to turn off" : "Pull cord to turn on Lamp"}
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
              boxShadow: on ? "0 4px 14px rgba(217, 119, 6, 0.35)" : "0 4px 12px rgba(0,0,0,0.45)",
            }}
          />
          <div
            style={{
              width: "10px",
              height: "6px",
              borderRadius: "0 0 8px 8px",
              background: on ? "#fcd34d" : "#475569",
              boxShadow: on ? "0 0 10px 3px rgba(252, 211, 77, 0.35)" : "none",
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
