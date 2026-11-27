import { useEffect, useState } from "react";
import "./Skills.css";
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython, FaJava,
  FaGitAlt, FaGithub, FaDatabase, FaTerminal, FaMobileAlt, FaPalette, FaRocket
} from "react-icons/fa";

export default function Skills() {
  const [gh, setGh] = useState({ repos: 12, followers: 0 });

  useEffect(() => {
    fetch("https://api.github.com/users/mohantysuraj925-star")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && typeof d.public_repos === "number") {
          setGh({ repos: d.public_repos, followers: d.followers || 0 });
        }
      })
      .catch(() => {});
  }, []);

  const skills = [
    { icon: <FaMobileAlt />, name: "Termux", level: "76%" },
    { icon: <FaTerminal />, name: "Linux Terminal", level: "74%" },
    { icon: <FaHtml5 />, name: "HTML5", level: "48%" },
    { icon: <FaGitAlt />, name: "Git", level: "48%" },
    { icon: <FaGithub />, name: "GitHub", level: "48%" },
    { icon: <FaCss3Alt />, name: "CSS3 & Tailwind", level: "46%" },
    { icon: <FaPython />, name: "Python", level: "46%" },
    { icon: <FaJs />, name: "JavaScript", level: "45%" },
    { icon: <FaPalette />, name: "UI/UX & Bento UI", level: "45%" },
    { icon: <FaReact />, name: "React & Next.js", level: "44%" },
    { icon: <FaPython />, name: "FastAPI & Django", level: "42%" },
    { icon: <FaDatabase />, name: "SQL & PostgreSQL", level: "40%" },
    { icon: <FaJs />, name: "TypeScript", level: "38%" },
    { icon: <FaJava />, name: "Java", level: "36%" },
  ];

  const learningNow = ["TypeScript", "Next.js App Router", "FastAPI & REST APIs", "System Design Basics", "UI/UX Motion"];

  return (
    <section id="skills" className="skills">
      <div className="skills-title">
        <span>TECH STACK &bull; HONEST PROGRESS</span>
        <h2>Skills &amp; Technologies</h2>
        <p>
          Strong command in Termux &amp; Linux Terminal, while actively building real-world projects and sharpening my full-stack skills every day.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <div className="skill-top">
              <div className="skill-icon">{skill.icon}</div>
              <div>
                <h3>{skill.name}</h3>
                <span>{skill.level}{parseInt(skill.level) < 50 && <em className="learn-hover"> &bull; Learning</em>}</span>
              </div>
              <div className="skill-meter" style={{ "--skill-level": skill.level }} aria-label={`${skill.name} ${skill.level}`}>
                <span>{skill.level}</span>
              </div>
            </div>
            <div className="skill-gauge" style={{ "--skill-level": skill.level }}>
              <span></span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ maxWidth: "1180px", margin: "28px auto 0", display: "grid", gap: "16px", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
        <div className="skill-card" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "14px", padding: "20px 22px" }}>
          <div>
            <span style={{ fontSize: "11px", fontWeight: 700, color: "#38bdf8", textTransform: "uppercase", letterSpacing: "0.08em" }}>Live GitHub Activity</span>
            <h4 style={{ fontSize: "17px", fontWeight: 800, color: "#fff", marginTop: "4px" }}>{gh.repos}+ Public Repositories</h4>
            <p style={{ fontSize: "13px", color: "#94a3b8", marginTop: "2px" }}>@mohantysuraj925-star &bull; Actively shipping code</p>
          </div>
          <a href="https://github.com/mohantysuraj925-star" target="_blank" rel="noreferrer" style={{ padding: "9px 14px", borderRadius: "10px", background: "rgba(56,189,248,0.12)", border: "1px solid rgba(56,189,248,0.35)", color: "#7dd3fc", fontSize: "12.5px", fontWeight: 700, textDecoration: "none", whiteSpace: "nowrap", display: "inline-flex", alignItems: "center", gap: "6px", display: "inline-flex", alignItems: "center", gap: "6px", display: "inline-flex", alignItems: "center", gap: "6px" }}>
            <FaGithub style={{ marginRight: "6px" }} /> GitHub
          </a>
        </div>

        <div className="skill-card" style={{ padding: "20px 22px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
            <FaRocket style={{ color: "#69d3b8" }} />
            <span style={{ fontSize: "11px", fontWeight: 700, color: "#69d3b8", textTransform: "uppercase", letterSpacing: "0.08em" }}>Currently Deepening</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
            {learningNow.map((item) => (
              <span key={item} style={{ fontSize: "12px", padding: "4px 10px", borderRadius: "999px", background: "rgba(105,211,184,0.1)", border: "1px solid rgba(105,211,184,0.25)", color: "#a7f3d0", fontWeight: 600 }}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
