import "./Experience.css";
import { FaLaptopCode, FaGraduationCap, FaAward, FaSchool } from "react-icons/fa";

export default function Experience() {
  const timeline = [
    {
      icon: <FaAward />,
      year: "June 5, 2026 – August 5, 2026 (Completed)",
      title: "Python Full-Stack Development Intern",
      company: "Qlith Innovation Pvt. Ltd., Bhubaneswar • Certificate ID: QIS0145",
      desc: "Completed a 2-month hands-on Python Full-Stack internship covering HTML, CSS, JavaScript (ES6+), React.js, Tailwind CSS, Python, Django, SQLite, JWT, REST APIs, Postman, and deployments on Vercel, Netlify & Render."
    },
    {
      icon: <FaLaptopCode />,
      year: "2025 – Present",
      title: "Full-Stack Web & UI/UX Builder",
      company: "Live Deployed Projects (EDUVERSE, Coffee House, Green Earth)",
      desc: "Designed, built, and deployed 6+ live applications with Next.js 14, React, FastAPI, Django, and Tile/Bento UI systems."
    },
    {
      icon: <FaGraduationCap />,
      year: "2025 – 2028 (Pursuing)",
      title: "Diploma in Computer Science Engineering",
      company: "Gandhi Institute of Excellent Technocrats, Bhubaneswar (SCTE&VT Odisha)",
      desc: "Pursuing Diploma in Computer Science Engineering with hands-on focus on full-stack development, Linux/Termux, and software engineering."
    },
    {
      icon: <FaSchool />,
      year: "2025 (Completed)",
      title: "10th / High School Certificate (HSC)",
      company: "Saraswati Sishu Mandir, Khatiguda • Board of Secondary Education, Odisha",
      desc: "Completed secondary schooling in Nabarangpur district, building the foundation for Computer Science Engineering."
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="experience-title">
        <span>MY JOURNEY</span>
        <h2>Experience &amp; Education</h2>
        <p>From school foundation to Diploma in CSE, completed internship, and live deployed projects.</p>
      </div>
      <div className="timeline">
        {timeline.map((item, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-icon">{item.icon}</div>
            <div className="timeline-card">
              <h5>{item.year}</h5><h3>{item.title}</h3><h4>{item.company}</h4><p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
