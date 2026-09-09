import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <h2>Suraj Kumar Mohanty</h2>

      <p>
        Aspiring Full Stack Developer
      </p>

      <div className="footer-links">
        <a
          href="https://github.com/mohantysuraj925-star"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>

        <a href="mailto:mohantysuraj925@gmail.com">
          Email
        </a>

        <a href="tel:+919337988950">
          Call
        </a>
      </div>

      <small>
        © 2026 Suraj Kumar Mohanty. All Rights Reserved.
      </small>
    </footer>
  );
}
