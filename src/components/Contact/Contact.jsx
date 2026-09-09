import "./Contact.css";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">

        <h2>Let's Work Together</h2>

        <p>
          Have a project or opportunity? Feel free to contact me.
        </p>

        <div className="contact-grid">

          <div className="card">
            <h3>Email</h3>
            <a href="mailto:mohantysuraj925@gmail.com">
              mohantysuraj925@gmail.com
            </a>
          </div>

          <div className="card">
            <h3>GitHub</h3>
            <a
              href="https://github.com/mohantysuraj925-star"
              target="_blank"
              rel="noreferrer"
            >
              github.com/mohantysuraj925-star
            </a>
          </div>

          <div className="card">
            <h3>LinkedIn</h3>
            <p>Add your LinkedIn profile here</p>
          </div>

        </div>

      </div>
    </section>
  );
}
