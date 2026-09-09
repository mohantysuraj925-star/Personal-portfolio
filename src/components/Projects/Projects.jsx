import "./Projects.css";

const projects = [
  {
    title: "Premium Portfolio",
    tech: "React • Tailwind CSS • Vite",
    desc: "A modern responsive portfolio website with smooth animations and premium UI.",
    github: "https://github.com/mohantysuraj925-star"
  },
  {
    title: "Green Earth",
    tech: "React • JavaScript",
    desc: "Responsive environmental awareness website with clean UI and reusable components.",
    github: "https://github.com/mohantysuraj925-star"
  },
  {
    title: "Landing Page",
    tech: "HTML • CSS • JavaScript",
    desc: "Professional business landing page optimized for speed and mobile devices.",
    github: "https://github.com/mohantysuraj925-star"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">

        <div className="projects-header">
          <span className="projects-badge">MY WORK</span>
          <h2>Featured Projects</h2>
          <p className="projects-subtitle">
            A selection of projects built with thoughtful design and modern web technologies.
          </p>
        </div>

        <div className="project-grid">

          {projects.map((item,index)=>(
            <div className="project-card" key={index}>

              <h3>{item.title}</h3>

              <p className="tech">{item.tech}</p>

              <p>{item.desc}</p>

              <a
                href={item.github}
                target="_blank"
                rel="noreferrer"
              >
                View Project →
              </a>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
