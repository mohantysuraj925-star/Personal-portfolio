import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "./Projects.css";
import { FaGithub, FaExternalLinkAlt, FaInfoCircle, FaTimes, FaCheckCircle, FaProjectDiagram, FaTools, FaStar, FaRegStar } from "react-icons/fa";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (active) {
      document.body.style.overflow = "hidden";
      const onKey = (e) => { if (e.key === "Escape") setActive(null); };
      window.addEventListener("keydown", onKey);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", onKey);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [active]);

  const projects = [
    {
      title: "GARUDA AI Ecosystem",
      category: "Full-Stack",
      stars: 5.0,
      tech: "Python \u2022 PyQt \u2022 FastAPI \u2022 Kotlin \u2022 Gemini API \u2022 SQLite",
      arch: "Windows Desktop (Python/PyQt) + Android Companion (Kotlin Cyber-HUD) \u2194 FastAPI Web Portal \u2194 Unified portal.db",
      desc: "Flagship autonomous AI assistant ecosystem engineered to replace mouse & keyboard with 100% hands-free voice control, offline fallback & cross-device sync (7+ months R&D \u2022 ~9% milestone).",
      live: "https://garuda-core-1.onrender.com",
      image: "/projects/garuda.png",
      problem: "Conventional chatbots only reply in text and still force users to rely on a mouse and keyboard, while exposing API keys or personal data in the cloud. GARUDA is being engineered over 7+ months (~9% core milestone completed, with massive future scalability) as a fully autonomous, mouse-and-keyboard-free AI ecosystem across Windows, Android, and Web.",
      solved: "Designed Voice-Passphrase Developer Authentication and Zero-Leak User Isolation so personal chat history and Gemini API keys remain encrypted locally while only aggregated license telemetry syncs via portal.db. Added Barge-In voice interruption and a Virtual Professor PDF Engine.",
      highlights: [
        "How to Use: Open the live GARUDA Web Portal (garuda-core-1.onrender.com), Sign Up or Log In, click Download to get the installer for your system, and start using it ? all remaining details and docs are inside the portal.",
        "100% Hands-Free Voice & Barge-In: Built to replace mouse and keyboard with instant voice interruption and multi-step autonomous execution.",
        "Cross-Platform Hybrid Engine: Unites Windows Desktop (Python/PyQt), Android Companion (Kotlin Cyber-HUD & Voice Orb), and FastAPI Web Portal via Gemini API + offline fallback.",
        "Security & Virtual Professor: Voice-Passphrase Developer Auth, Zero-Leak local user vault, and a Virtual Professor PDF Engine that explains complex documents step-by-step.",
        "Flagship R&D Roadmap: 7+ months of active engineering with ~9% of the complete autonomous vision built so far."
      ]
    },
  {
      title: "EDUVERSE",
      stars: 4.8,
      category: "Full-Stack",
      tech: "Next.js 14 • TypeScript • FastAPI • PostgreSQL",
      arch: "Next.js 14 (Vercel) → FastAPI REST + JWT → PostgreSQL (Render)",
      desc: "Full-stack AI-powered academic workspace for school and college students with offline-first notes, study planner, exam countdowns, and question-paper analyzer.",
      live: "https://eduverse-seven-weld.vercel.app/",
      image: "/projects/Screenshot 2026-11-26 190053.png",
      problem: "Students juggle scattered PDFs, notes, exam dates, and study timers across disconnected apps with ads and paywalls.",
      solved: "Fixed SQLite/PostgreSQL driver compatibility (psycopg2), PDF magic-byte validation, rate-limit tuning, and verified 10 concurrent browser users with 0 JS errors.",
      highlights: [
        "15+ integrated study modules including Notes, Planner, Exam Center, Question Paper Analyzer, and AI Assistant",
        "FastAPI + PostgreSQL backend with JWT authentication, dynamic math captcha, and role-based analytics",
        "Terracotta Bento & Warm Paper themes with smooth Framer Motion transitions and offline-ready notes"
      ]
    },
    {
      title: "Coffee House",
      stars: 4.3,
      category: "Full-Stack",
      tech: "React • Django • Python",
      arch: "React UI (Vercel) → Django Backend → SQLite / REST API",
      desc: "Full Stack Coffee House project with modern UI, backend integration and responsive design.",
      live: "https://coffee-house-app.vercel.app/",
      github: "https://github.com/mohantysuraj925-star/coffee-house-fullstack",
      image: "/projects/Screenshot 2026-11-26 190148.png",
      problem: "Local cafes need a fast, mobile-first menu showcase and order/inquiry workflow.",
      solved: "Structured reusable menu cards and connected frontend views cleanly with Django endpoints.",
      highlights: [
        "React frontend paired with Python Django backend APIs",
        "Responsive product cards, smooth navigation, and clean menu browsing"
      ]
    },
    {
      title: "Green Earth",
      stars: 3.8,
      category: "Frontend & Tools",
      tech: "React • JavaScript",
      arch: "React SPA → Component CSS → Vercel Edge Hosting",
      desc: "Responsive environmental awareness website with clean UI and reusable components.",
      live: "https://green-earth-project-theta.vercel.app/",
      github: "https://github.com/mohantysuraj925-star/Green-Earth-Project",
      image: "/projects/Screenshot 2026-11-26 190252.png",
      problem: "Environmental campaigns often lack engaging, structured web storytelling.",
      solved: "Built responsive multi-section layouts with zero horizontal overflow across mobile and desktop.",
      highlights: [
        "Modular React components with clean visual hierarchy",
        "Mobile-responsive layout optimized for fast loading on Vercel"
      ]
    },
    {
      title: "Typing Storm",
      stars: 3.8,
      category: "Frontend & Tools",
      tech: "React • JavaScript",
      arch: "React Hooks State → Real-Time Keystroke Timer → Netlify",
      desc: "Modern typing speed practice website with responsive UI and performance optimization.",
      live: "https://typingstorm.netlify.app/",
      github: "https://github.com/mohantysuraj925-star/Typing",
      image: "/projects/Screenshot 2026-11-26 190411.png",
      problem: "Learners need a distraction-free typing speed trainer that works smoothly in any browser.",
      solved: "Eliminated input lag on rapid keystrokes by optimizing state updates for live WPM & accuracy.",
      highlights: [
        "Real-time WPM and accuracy calculation",
        "Clean keyboard-focused interface with instant feedback"
      ]
    },
    {
      title: "SK AI Student Search",
      stars: 3.6,
      category: "Frontend & Tools",
      tech: "HTML • CSS • JavaScript",
      arch: "HTML/CSS/JS → WebIntoApp Android Packaging → Netlify",
      desc: "Student search application developed and deployed using WebIntoApp with cloud hosting.",
      live: "https://sk-ai-student-search.netlify.app/",
      github: "https://github.com/mohantysuraj925-star/SK-AI",
      image: "/projects/Screenshot 2026-11-26 190437.png",
      problem: "Students on mobile devices need quick access to study search utilities.",
      solved: "Kept bundle lightweight so it runs smoothly both in browsers and inside Android WebView.",
      highlights: [
        "Lightweight HTML/CSS/JS build packaged for web and Android WebIntoApp",
        "Fast cloud-hosted search UI"
      ]
    },
    {
      title: "Indian Scientific Calculator",
      stars: 3.5,
      category: "Frontend & Tools",
      tech: "HTML • CSS • JavaScript",
      arch: "Vanilla JS Math Engine → Offline-Ready UI → Netlify",
      desc: "Offline scientific calculator with premium Indian flag inspired interface.",
      live: "https://indian-calculator-s-m.netlify.app/",
      github: "https://github.com/mohantysuraj925-star/indian-calculator-s-m",
      image: "/projects/Screenshot 2026-11-26 190512.png",
      problem: "Students need reliable scientific calculations offline with an intuitive layout.",
      solved: "Handled edge cases in chained scientific expressions and button state feedback cleanly.",
      highlights: [
        "Supports trigonometric, logarithmic, and scientific operations offline",
        "Custom Indian tricolor-inspired responsive UI"
      ]
    }
  ];

  const categories = ["All", "Full-Stack", "Frontend & Tools"];
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="projects">
      <div className="projects-header-centered">
        <span>MY WORK</span>
        <h2 className="featured-projects-heading">Featured Projects</h2>
        <p>A collection of projects focused on responsive UI, performance and modern web development.</p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px", marginTop: "18px" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              style={{
                padding: "8px 18px", borderRadius: "999px", fontSize: "13px", fontWeight: 700, cursor: "pointer",
                border: filter === cat ? "1px solid rgba(56,189,248,0.85)" : "1px solid rgba(255,255,255,0.16)",
                background: filter === cat ? "linear-gradient(135deg,#0284c7,#06b6d4)" : "#0f172a",
                color: "#fff", transition: "all .25s ease"
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {visible.map((project, index) => (
          <div className={`project-card project-card-${index + 1}`} key={project.title}>
            <div className="project-image">
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "24px", zIndex: 3, display: "flex", alignItems: "center", gap: "5px", padding: "0 10px", background: "rgba(7, 11, 20, 0.85)", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#f87171" }} />
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#fbbf24" }} />
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#34d399" }} />
                <span style={{ marginLeft: "6px", fontSize: "10px", color: "#94a3b8", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }}>{project.live.replace("https://", "").replace(/\/$/, "")}</span>
                {project.stars && (
                  <span title={`Engineering Scope: ${project.stars.toFixed(1)} / 5.0`} style={{ display: "inline-flex", alignItems: "center", gap: "2px", fontSize: "10px", fontWeight: 800, color: "#fbbf24", whiteSpace: "nowrap", flexShrink: 0 }}>
                    {[1, 2, 3, 4, 5].map((n) =>
                      n <= Math.round(project.stars) ? <FaStar key={n} size={9} /> : <FaRegStar key={n} size={9} style={{ opacity: 0.45 }} />
                    )}
                    <span style={{ color: "#fde68a", fontSize: "9.5px", marginLeft: "3px" }}>{project.stars.toFixed(1)}</span>
                  </span>
                )}
              </div>
              <img src={project.image} alt={`${project.title} preview`} className="project-screenshot" style={{ top: "24px", height: "calc(100% - 24px)" }} loading="lazy" />
              <span
                style={{
                  position: "absolute", top: "32px", right: "10px", zIndex: 3,
                  display: "inline-flex", alignItems: "center", gap: "6px",
                  padding: "4px 10px", borderRadius: "999px",
                  backgroundColor: "rgba(6, 12, 24, 0.85)", border: "1px solid rgba(52, 211, 153, 0.45)",
                  color: "#6ee7b7", fontSize: "11px", fontWeight: 700
                }}
              >
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "#10b981" }} />
                Live
              </span>
              <span style={{ position: "absolute", top: "32px", left: "10px", zIndex: 3, padding: "4px 9px", borderRadius: "999px", backgroundColor: "rgba(15,23,42,0.88)", border: "1px solid rgba(99,102,241,0.45)", color: "#a5b4fc", fontSize: "10.5px", fontWeight: 700 }}>{project.category}</span>
              <h3 className="project-title">{project.title}</h3>
            </div>
            <div className="project-content">
              <h4>{project.tech}</h4>
              <p>{project.desc}</p>
              <div className="project-buttons">
                <a className="live-demo-button" href={project.live} target="_blank" rel="noreferrer">
                  <FaExternalLinkAlt style={{ flexShrink: 0 }} /> <span>Live Demo</span>
                </a>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <FaGithub style={{ flexShrink: 0 }} /> <span>Source</span>
                  </a>
                )}
                <button
                  type="button"
                  className="details-btn-3d" onClick={() => setActive(project)}
                  style={{
                    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px",
                    minHeight: "44px", padding: "0 14px", borderRadius: "12px",
                    border: "1px solid rgba(56,189,248,0.35)", background: "rgba(56,189,248,0.1)",
                    color: "#7dd3fc", fontSize: "13px", fontWeight: 700, cursor: "pointer"
                  }}
                >
                  <FaInfoCircle style={{ flexShrink: 0 }} /> <span>Details</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {active && createPortal(
        <div
          onClick={() => setActive(null)}
          style={{
            position: "fixed", inset: 0, zIndex: 999999,
            backgroundColor: "rgba(3, 7, 18, 0.9)", backdropFilter: "blur(12px)",
            display: "flex", alignItems: "center", justifyContent: "center", padding: "20px"
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(680px, 100%)", maxHeight: "88vh", overflowY: "auto",
              backgroundColor: "#0b1222", border: "1px solid rgba(56,189,248,0.45)",
              borderRadius: "22px", padding: "26px", color: "#f8fafc",
              boxShadow: "0 30px 80px rgba(0,0,0,0.85)", animation: "modal3DPop 0.35s cubic-bezier(0.16, 1, 0.3, 1)"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <div>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "#38bdf8", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  {active.category} Case Study
                </span>
                <h3 style={{ fontSize: "24px", fontWeight: 800, color: "#ffffff", marginTop: "2px" }}>{active.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close details"
                style={{
                  width: "36px", height: "36px", borderRadius: "10px",
                  border: "1px solid rgba(255,255,255,0.2)", backgroundColor: "#1e293b",
                  color: "#fff", cursor: "pointer", display: "grid", placeItems: "center"
                }}
              >
                <FaTimes />
              </button>
            </div>
            <img
              src={active.image}
              alt={active.title}
              style={{
                width: "100%", height: "220px", objectFit: "cover", objectPosition: "top center",
                borderRadius: "14px", border: "1px solid rgba(255,255,255,0.15)", marginBottom: "14px", display: "block"
              }}
            />
            <div style={{ padding: "10px 14px", borderRadius: "10px", backgroundColor: "#111c33", border: "1px solid rgba(56,189,248,0.25)", marginBottom: "14px", fontSize: "12.5px", color: "#7dd3fc", display: "flex", alignItems: "center", gap: "8px" }}>
              <FaProjectDiagram style={{ flexShrink: 0 }} />
              <span><strong>Architecture:</strong> {active.arch}</span>
            </div>
            <div style={{ marginBottom: "12px" }}>
              <h4 style={{ fontSize: "14px", fontWeight: 700, color: "#ffffff", marginBottom: "4px" }}>Problem Solved</h4>
              <p style={{ fontSize: "13.5px", color: "#cbd5e1", lineHeight: 1.6 }}>{active.problem}</p>
            </div>
            <div style={{ marginBottom: "14px" }}>
              <h4 style={{ fontSize: "14px", fontWeight: 700, color: "#69d3b8", marginBottom: "4px", display: "flex", alignItems: "center", gap: "6px" }}>
                <FaTools /> Engineering Challenge Solved
              </h4>
              <p style={{ fontSize: "13.5px", color: "#cbd5e1", lineHeight: 1.6 }}>{active.solved}</p>
            </div>
            <div style={{ marginBottom: "20px" }}>
              <h4 style={{ fontSize: "14px", fontWeight: 700, color: "#ffffff", marginBottom: "8px" }}>Key Highlights</h4>
              <ul style={{ listStyle: "none", display: "grid", gap: "7px", padding: 0 }}>
                {active.highlights.map((h) => (
                  <li key={h} style={{ display: "flex", alignItems: "flex-start", gap: "8px", fontSize: "13.5px", color: "#e2e8f0" }}>
                    <FaCheckCircle style={{ color: "#38bdf8", marginTop: "3px", flexShrink: 0 }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <a
                href={active.live}
                target="_blank"
                rel="noreferrer"
                style={{
                  padding: "10px 18px", borderRadius: "10px", background: "linear-gradient(135deg,#0284c7,#06b6d4)",
                  color: "#fff", fontWeight: 700, fontSize: "13px", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "7px"
                }}
              >
                <FaExternalLinkAlt /> Open Live App
              </a>
              {active.github && (
                <a
                  href={active.github}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    padding: "10px 18px", borderRadius: "10px", backgroundColor: "#1e293b",
                    border: "1px solid rgba(255,255,255,0.2)", color: "#fff", fontWeight: 700, fontSize: "13px", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "7px"
                  }}
                >
                  <FaGithub /> View Source
                </a>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
