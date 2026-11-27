import { useState } from "react";
import "./Footer.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaShareAlt, FaCheck } from "react-icons/fa";

export default function Footer() {
  const [shared, setShared] = useState(false);

  const shareSite = () => {
    navigator.clipboard?.writeText(window.location.href);
    setShared(true);
    setTimeout(() => setShared(false), 1800);
  };

  return (
    <footer className="footer" style={{ padding: "32px var(--page-gutter) 24px" }}>
      <div className="footer-container" style={{ alignItems: "center", gap: "24px" }}>
        <div className="footer-left">
          <h2 style={{ marginBottom: "6px" }}>Suraj<span>.</span></h2>
          <p style={{ marginBottom: "10px", maxWidth: "360px", fontSize: "13.5px" }}>
            Full-Stack Developer building responsive web apps with React, Next.js &amp; Python.
          </p>
          <div className="footer-contact" style={{ marginBottom: "10px" }}>
            <div><FaEnvelope /><span>mohantysuraj925@gmail.com</span></div>
            <div><FaPhoneAlt /><span>+91 9337988950</span></div>
          </div>
          <div className="footer-social">
            <a href="https://www.linkedin.com/in/suraj-kumar-mohanty-9a78b6427/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="https://github.com/mohantysuraj925-star" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=mohantysuraj925@gmail.com" target="_blank" rel="noreferrer" aria-label="Email"><FaEnvelope /></a>
          </div>
        </div>

        <div className="footer-links">
          <h3 style={{ marginBottom: "10px" }}>Quick Links</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, auto)", gap: "8px 26px" }}>
            <a href="#home">Home</a>
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#experience">Journey</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
            <a href="/Suraj_Kumar_Mohanty_CV.pdf" download="Suraj_Kumar_Mohanty_CV.pdf">Download CV</a>
            <a href="/certificates/QIS0145.pdf" download="Suraj_Kumar_Mohanty_QIS0145_Certificate.pdf">Certificate</a>
          </div>
          <button
            type="button"
            onClick={shareSite}
            style={{
              marginTop: "10px", background: "none", border: "none", padding: 0,
              color: "#7dd3fc", fontSize: "12.5px", fontWeight: 700, cursor: "pointer",
              display: "inline-flex", alignItems: "center", gap: "6px"
            }}
          >
            {shared ? <><FaCheck /> Link Copied!</> : <><FaShareAlt /> Share Portfolio</>}
          </button>
        </div>

        <div className="footer-right">
          <p>&copy; 2026 Suraj Kumar Mohanty</p>
          <p>React + Vite</p>
          <button type="button" onClick={() => window.print()} style={{ marginTop: "6px", background: "rgba(56,189,248,0.12)", border: "1px solid rgba(56,189,248,0.3)", color: "#7dd3fc", borderRadius: "8px", padding: "5px 10px", fontSize: "11.5px", fontWeight: 700, cursor: "pointer" }}>Print / Save PDF</button>
        </div>
      </div>
    </footer>
  );
}
