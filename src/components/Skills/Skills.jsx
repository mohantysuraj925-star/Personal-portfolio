import "./Skills.css";

const skillGroups = [
  {
    title: "Languages",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "Python",
      "Java",
      "SQL"
    ]
  },
  {
    title: "Frontend",
    skills: [
      "React",
      "Tailwind CSS",
      "Responsive Design",
      "Styled Components",
      "Vite"
    ]
  },
  {
    title: "Backend & Database",
    skills: [
      "Node.js (Learning)",
      "Express.js (Learning)",
      "MySQL",
      "REST API"
    ]
  },
  {
    title: "Tools",
    skills: [
      "Git",
      "GitHub",
      "Termux",
      "Pydroid 3",
      "Acode",
      "VS Code"
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="skills">

      <div className="container">

        <h2>Technical Skills</h2>

        <div className="skills-grid">

          {skillGroups.map((group, index) => (
            <div className="skill-card" key={index}>

              <h3>{group.title}</h3>

              <div className="chips">

                {group.skills.map((skill, i) => (
                  <span key={i}>{skill}</span>
                ))}

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
