import "./About.css";

export default function About() {
  return (
    <section id="about" className="about">

      <div className="container">

        <h2>About Me</h2>

        <p>
          Hello! I'm <strong>Suraj Kumar Mohanty</strong>, an aspiring
          Full Stack Developer and Computer Science Engineering student
          currently pursuing a Diploma at Gandhi Institute of Excellent
          Technocrats, Bhubaneswar.
        </p>

        <p>
          I enjoy building responsive, modern and scalable web
          applications using the latest frontend and backend
          technologies. I am continuously improving my skills in
          Full Stack Development, Cybersecurity and Software
          Development.
        </p>

        <div className="about-grid">

          <div className="card">
            <h3>Education</h3>

            <p>
              Diploma in Computer Science Engineering
            </p>

            <p>
              Gandhi Institute of Excellent Technocrats,
              Bhubaneswar
            </p>

            <p>
              Academic Session : 2025 – 2026
            </p>
          </div>

          <div className="card">

            <h3>Technical Skills</h3>

            <ul>
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>Python</li>
              <li>Java</li>
              <li>SQL</li>
              <li>Full Stack Development</li>
              <li>Cybersecurity</li>
            </ul>

          </div>

          <div className="card">

            <h3>Development Tools</h3>

            <ul>
              <li>Termux</li>
              <li>Pydroid 3</li>
              <li>Acode</li>
              <li>Git & GitHub</li>
              <li>VS Code</li>
            </ul>

          </div>

          <div className="card">

            <h3>Digital Creator</h3>

            <p>
              Creator of <strong>SK Fact TV</strong>.
            </p>

            <p>
              Experienced in YouTube SEO,
              Channel Analytics,
              Thumbnail Designing
              and Digital Content Creation.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}
