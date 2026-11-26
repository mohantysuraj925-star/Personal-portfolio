import "./About.css";
import { FaUserGraduate, FaLaptopCode, FaAward, FaRocket, FaServer, FaCloudUploadAlt, FaLayerGroup } from "react-icons/fa";

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-title">
        <p>ABOUT ME</p>
        <h2>Who Am I?</h2>
      </div>

      <div className="about-container">
        <div className="about-left">
          <h3>Suraj Kumar Mohanty</h3>
          <p>
            I am a Diploma in Computer Science Engineering student at Gandhi Institute of Excellent Technocrats, Bhubaneswar, and a Python Full-Stack Development Intern graduate from Qlith Innovation Pvt. Ltd. (Certificate ID: QIS0145).
          </p>
          <p>
            I focus on building clean, fast, real-world web platforms like EDUVERSE, Coffee House, and Green Earth — with special love for Tile/Bento UI systems, interactive animations, and practical problem solving.
          </p>

          <div className="stats">
            <div><h2>6+</h2><span>Live Deployed Apps</span></div>
            <div><h2>1</h2><span>Completed Internship</span></div>
            <div><h2>2025</h2><span>Started CSE Journey</span></div>
          </div>
        </div>

        <div className="about-right">
          <div className="about-card">
            <FaAward />
            <h4>Industry Internship</h4>
            <p>Completed 2-month Python Full-Stack internship at Qlith Innovation Pvt. Ltd. (ID: QIS0145).</p>
          </div>

          <div className="about-card">
            <FaRocket />
            <h4>Flagship Build</h4>
            <p>Built EDUVERSE — a full-stack Next.js 14 + FastAPI + PostgreSQL student platform.</p>
          </div>

          <div className="about-card">
            <FaLaptopCode />
            <h4>UI/UX &amp; Motion</h4>
            <p>Crafting Tile/Bento layouts, responsive interfaces, and smooth storytelling animations.</p>
          </div>

          <div className="about-card">
            <FaUserGraduate />
            <h4>Education</h4>
            <p>Diploma in Computer Science Engineering (2025–2028) after completing 10th from BSE Odisha (2025).</p>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "1180px", margin: "28px auto 0", display: "grid", gap: "16px", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
        <div className="about-card">
          <FaLayerGroup />
          <h4>1. Responsive Frontend &amp; Bento UI</h4>
          <p>Clean, mobile-first React &amp; Next.js interfaces with smooth micro-interactions and zero clutter.</p>
        </div>
        <div className="about-card">
          <FaServer />
          <h4>2. Python APIs &amp; Databases</h4>
          <p>FastAPI &amp; Django REST backends with JWT auth, validation, and PostgreSQL / SQLite storage.</p>
        </div>
        <div className="about-card">
          <FaCloudUploadAlt />
          <h4>3. Cloud Deploy &amp; QA Testing</h4>
          <p>Production deployments on Vercel, Render &amp; Netlify with Git workflows and automated browser testing.</p>
        </div>
      </div>
    </section>
  );
}
