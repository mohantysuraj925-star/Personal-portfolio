import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-left">

        <p className="tag">👋 Hello, I'm</p>

        <h1>
          Suraj Kumar
          <br />
          <span>Mohanty</span>
        </h1>

        <h2>Aspiring Full Stack Developer</h2>

        <p className="desc">
          Passionate about building premium responsive websites using
          React, JavaScript, Tailwind CSS and modern frontend technologies.
        </p>

        <div className="hero-buttons">

          <a href="#projects" className="primary-btn">
            View Projects
          </a>

          <a href="#contact" className="secondary-btn">
            Hire Me
          </a>

        </div>

      </div>

      <div className="hero-right">

        <div className="circle"></div>

        <div className="profile-card">

          <img
            src="https://placehold.co/380x450/png"
            alt="Suraj"
          />

        </div>

      </div>

    </section>
  );
}
