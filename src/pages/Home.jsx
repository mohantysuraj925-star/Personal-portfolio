import { useEffect, useState } from "react";
import "./Home.css";
import profile from "../assets/profile.jpg";
import certificates from "../data/certificates.json";
import { FaGithub, FaLinkedin, FaEnvelope, FaYoutube, FaInstagram, FaReact, FaJs, FaPython, FaHtml5, FaCss3Alt, FaGitAlt, FaDownload, FaTimes } from "react-icons/fa";

const ROLES = [
  "Full-Stack Developer",
  "UI/UX & Motion Craftsperson",
  "Python & Next.js Builder",
];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "GOOD MORNING";
  if (h < 17) return "GOOD AFTERNOON";
  return "GOOD EVENING";
}

export default function Home() {
  const [certOpen, setCertOpen] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const [greet, setGreet] = useState("WELCOME");
  const singleCert = certificates.length === 1 ? certificates[0] : null;

  useEffect(() => {
    setGreet(getGreeting());
    const id = setInterval(() => setRoleIdx((i) => (i + 1) % ROLES.length), 2800);
    return () => clearInterval(id);
  }, []);

  const techIcons = [
    { icon: <FaReact />, label: "React.js" },
    { icon: <FaJs />, label: "JavaScript" },
    { icon: <FaPython />, label: "Python" },
    { icon: <FaHtml5 />, label: "HTML5" },
    { icon: <FaCss3Alt />, label: "CSS3" },
    { icon: <FaGitAlt />, label: "Git" },
  ];

  return (
    <section id="home" className="hero">
      <div className="hero-left">
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "8px" }}>
          <p className="hero-tag" style={{ margin: 0 }}>{greet} &bull; WELCOME TO MY PORTFOLIO</p>
          <div className="availability-pill" style={{ margin: 0 }}>
            <span></span>
            Open to Internships &amp; Full-Stack Roles &bull; Bhubaneswar / Remote
          </div>
        </div>

        <h1>I&apos;m Suraj Kumar<span> Mohanty</span></h1>
        <h2 key={roleIdx} style={{ animation: "roleFade 0.45s ease" }}>
          {ROLES[roleIdx]}
        </h2>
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
          <a href="https://github.com/mohantysuraj925-star" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/suraj-kumar-mohanty-9a78b6427/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=mohantysuraj925@gmail.com" target="_blank" rel="noreferrer" aria-label="Email"><FaEnvelope /></a>
          <a href="https://www.youtube.com/@Surajmohanty25" target="_blank" rel="noreferrer" aria-label="YouTube"><FaYoutube /></a>
          <a href="https://www.instagram.com/surajmohanty62/" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
        </div>
      </div>

      <div className="hero-right">
        <div className="profile-card">
          <img src={profile} alt="Suraj Kumar Mohanty" />
          <div className="tech-icons">
            {techIcons.map((t) => (
              <span key={t.label} title={t.label} aria-label={t.label}>{t.icon}</span>
            ))}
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
