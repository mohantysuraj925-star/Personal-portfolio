import { useState } from "react";
import "./Home.css";
import profile from "../assets/profile.jpg";
import certificates from "../data/certificates.json";
import { FaGithub, FaLinkedin, FaEnvelope, FaReact, FaJs, FaPython, FaHtml5, FaCss3Alt, FaGitAlt, FaDownload, FaTimes } from "react-icons/fa";

export default function Home() {
  const [certOpen, setCertOpen] = useState(false);
  const singleCert = certificates.length === 1 ? certificates[0] : null;

  return (
    <section id="home" className="hero">
      <div className="hero-left">
        <p className="hero-tag">WELCOME TO MY PORTFOLIO</p>
        <div className="availability-pill">
          <span></span>
          Open to Internships &amp; Full-Stack Roles &bull; Bhubaneswar / Remote
        </div>
        <h1>Suraj Kumar<span> Mohanty</span></h1>
        <h2>Aspiring Full Stack Developer</h2>
        <p className="hero-description">
          I build modern, responsive and premium web applications using React, Next.js, Python, JavaScript and modern UI/UX technologies.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">View Projects</a>
          <a href="/Suraj_Kumar_Mohanty_CV.pdf" download="Suraj_Kumar_Mohanty_CV.pdf" className="secondary-btn">
            <FaDownload style={{ marginRight: "8px" }} /> Download CV
          </a>
          {singleCert ? (
            <a href={singleCert.file} download={singleCert.downloadName || "Certificate.pdf"} className="secondary-btn">
              <FaDownload style={{ marginRight: "8px" }} /> Certificates
            </a>
          ) : (
            <button type="button" onClick={() => setCertOpen(true)} className="secondary-btn" style={{ cursor: "pointer", fontFamily: "inherit", fontSize: "inherit" }}>
              <FaDownload style={{ marginRight: "8px" }} /> Certificates
            </button>
          )}
        </div>

        <div className="hero-social">
          <a href="https://github.com/mohantysuraj925-star" target="_blank" rel="noreferrer"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/suraj-kumar-mohanty-9a78b6427/" target="_blank" rel="noreferrer"><FaLinkedin /></a>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=mohantysuraj925@gmail.com" target="_blank" rel="noreferrer"><FaEnvelope /></a>
        </div>
      </div>

      <div className="hero-right">
        <div className="profile-card">
          <img src={profile} alt="Suraj Kumar Mohanty" />
          <div className="tech-icons">
            <span><FaReact /></span><span><FaJs /></span><span><FaPython /></span>
            <span><FaHtml5 /></span><span><FaCss3Alt /></span><span><FaGitAlt /></span>
          </div>
        </div>
      </div>

      {certOpen && !singleCert && (
        <div onClick={() => setCertOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(4,9,18,0.82)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: "min(540px, 100%)", maxHeight: "80vh", overflowY: "auto", background: "#0f172a", border: "1px solid rgba(56,189,248,0.35)", borderRadius: "20px", padding: "22px", color: "#f8fafc", boxShadow: "0 24px 60px rgba(0,0,0,0.6)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <h3 style={{ fontSize: "19px", fontWeight: 800 }}>Select Certificate</h3>
              <button type="button" onClick={() => setCertOpen(false)} aria-label="Close" style={{ width: "32px", height: "32px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.06)", color: "#fff", cursor: "pointer", display: "grid", placeItems: "center" }}>
                <FaTimes />
              </button>
            </div>
            <div style={{ display: "grid", gap: "10px" }}>
              {certificates.map((c, idx) => (
                <a key={idx} href={c.file} download={c.downloadName || `${c.title}.pdf`} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", padding: "14px 16px", borderRadius: "14px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)", color: "#fff", textDecoration: "none" }}>
                  <span style={{ fontSize: "14px", fontWeight: 700 }}>{c.title}</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "12px", fontWeight: 700, color: "#69d3b8", whiteSpace: "nowrap" }}>
                    {c.year} <FaDownload style={{ color: "#38bdf8" }} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
