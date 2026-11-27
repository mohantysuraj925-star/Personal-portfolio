import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import profile from "../assets/profile.jpg";
import { FaReact, FaPython, FaJs, FaGitAlt, FaTerminal, FaTimes } from "react-icons/fa";

const TECHS = [
  {
    name: "React.js",
    icon: FaReact,
    color: "#38bdf8",
    history: "Created by Jordan Walke at Meta (Facebook) in 2013. Revolutionized frontend with Virtual DOM & reusable components.",
    usage: "Used to build this Portfolio, Coffee House, Green Earth & Typing Storm."
  },
  {
    name: "Python",
    icon: FaPython,
    color: "#facc15",
    history: "Created by Guido van Rossum in 1991. One of the world's most versatile languages for backend, AI, and automation.",
    usage: "Used for EDUVERSE FastAPI backend, Qlith Django projects & automation scripts."
  },
  {
    name: "JavaScript",
    icon: FaJs,
    color: "#fde047",
    history: "Created by Brendan Eich in 1995 in just 10 days. Powers almost every interactive website on the web.",
    usage: "Core language powering all interactive UI, calculators & API integrations."
  },
  {
    name: "Linux & Termux",
    icon: FaTerminal,
    color: "#4ade80",
    history: "Linux kernel launched by Linus Torvalds in 1991; Termux brings full Linux CLI power to Android.",
    usage: "Suraj's daily command-line environment for Git, Python & server workflows."
  },
  {
    name: "Git & GitHub",
    icon: FaGitAlt,
    color: "#fb923c",
    history: "Git was created by Linus Torvalds in 2005 for fast, distributed version control across software teams.",
    usage: "Manages 12+ repositories and automated cloud deployments to Vercel & Render."
  }
];

export default function TechOrbit3D({ open, onClose }) {
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 999999,
        backgroundColor: "rgba(3, 7, 18, 0.92)", backdropFilter: "blur(14px)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        padding: "20px", perspective: "1100px"
      }}
    >
      <style>{`
        @keyframes boomIn {
          0% { opacity: 0; transform: scale(0.45) rotateY(-18deg); }
          70% { opacity: 1; transform: scale(1.04) rotateY(4deg); }
          100% { opacity: 1; transform: scale(1) rotateY(0deg); }
        }
        @keyframes orbit3D {
          0% { transform: rotateY(0deg); }
          100% { transform: rotateY(360deg); }
        }
        @keyframes counterOrbit3D {
          0% { transform: rotateY(0deg); }
          100% { transform: rotateY(-360deg); }
        }
      `}</style>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close 3D Showcase"
        style={{
          position: "fixed", top: "22px", right: "22px", zIndex: 1000000,
          width: "40px", height: "40px", borderRadius: "12px",
          border: "1px solid rgba(255,255,255,0.22)", backgroundColor: "#1e293b",
          color: "#fff", cursor: "pointer", display: "grid", placeItems: "center", fontSize: "16px"
        }}
      >
        <FaTimes />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          width: "min(560px, 95vw)",
          height: "380px",
          display: "grid",
          placeItems: "center",
          transformStyle: "preserve-3d",
          animation: "boomIn 0.55s cubic-bezier(0.16, 1, 0.3, 1)"
        }}
      >
        {/* Center 3D Photo */}
        <div
          style={{
            width: "160px", height: "160px", borderRadius: "50%", padding: "5px",
            background: "linear-gradient(135deg, #38bdf8, #6366f1, #69d3b8)",
            boxShadow: "0 0 50px rgba(56, 189, 248, 0.45)",
            transform: "translateZ(0px)", zIndex: 5
          }}
        >
          <img
            src={profile}
            alt="Suraj Kumar Mohanty"
            style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover", objectPosition: "top" }}
          />
        </div>

        {/* 3D Orbit Ring */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transformStyle: "preserve-3d",
            animation: "orbit3D 14s linear infinite",
            animationPlayState: hovered ? "paused" : "running",
          }}
        >
          {TECHS.map((t, i) => {
            const Icon = t.icon;
            const deg = (360 / TECHS.length) * i;
            return (
              <div
                key={t.name}
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transformStyle: "preserve-3d",
                  transform: `rotateY(${deg}deg) translateZ(205px) translate(-50%, -50%)`,
                }}
              >
                <div
                  onMouseEnter={() => setHovered(t)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "16px",
                    backgroundColor: "#0f172a",
                    border: `2px solid ${t.color}`,
                    boxShadow: `0 0 22px ${t.color}55`,
                    display: "grid",
                    placeItems: "center",
                    color: t.color,
                    fontSize: "26px",
                    cursor: "pointer",
                    animation: "counterOrbit3D 14s linear infinite",
                    animationPlayState: hovered ? "paused" : "running",
                  }}
                  title={t.name}
                >
                  <Icon />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Hover Tech Bio Card */}
      <div onClick={(e) => e.stopPropagation()} style={{ minHeight: "120px", width: "min(520px, 94vw)", marginTop: "8px" }}>
        {hovered ? (
          <div style={{ padding: "16px 20px", borderRadius: "16px", backgroundColor: "#0b1222", border: `1px solid ${hovered.color}`, boxShadow: "0 18px 40px rgba(0,0,0,0.7)", color: "#f8fafc" }}>
            <h4 style={{ fontSize: "17px", fontWeight: 800, color: hovered.color, marginBottom: "6px" }}>{hovered.name}</h4>
            <p style={{ fontSize: "13px", color: "#cbd5e1", marginBottom: "6px" }}><strong>History:</strong> {hovered.history}</p>
            <p style={{ fontSize: "13px", color: "#69d3b8" }}><strong>In Suraj&apos;s Work:</strong> {hovered.usage}</p>
          </div>
        ) : (
          <p style={{ textAlign: "center", fontSize: "13px", color: "#94a3b8" }}>
            Hover over any orbiting icon to inspect its history &amp; usage
          </p>
        )}
      </div>
    </div>,
    document.body
  );
}
