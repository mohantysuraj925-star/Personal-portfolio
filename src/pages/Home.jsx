import "./Home.css";

import profile from "../assets/profile.jpg";

import {
FaGithub,
FaEnvelope,
FaReact,
FaJs,
FaPython,
FaHtml5,
FaCss3Alt,
FaGitAlt,
FaDownload
} from "react-icons/fa";

export default function Home(){

return(

<section id="home" className="hero">

<div className="hero-left">

<p className="hero-tag">
WELCOME TO MY PORTFOLIO
</p>

<div className="availability-pill">
<span></span>
Available for projects
</div>

<h1>
Suraj Kumar
<span> Mohanty</span>
</h1>

<h2>
Aspiring Full Stack Developer
</h2>

<p className="hero-description">

I build modern, responsive and premium web applications using React,
JavaScript and modern frontend technologies.

</p>

<div className="hero-buttons">

<a
href="#projects"
className="primary-btn"
>

View Projects

</a>

<a
href="/Suraj_Kumar_Mohanty_CV.pdf"
download="Suraj_Kumar_Mohanty_CV.pdf"
className="secondary-btn"
>

<FaDownload
style={{marginRight:"8px"}}
/>

Download CV

</a>

</div>

<div className="hero-social">

<a
href="https://github.com/mohantysuraj925-star"
target="_blank"
rel="noreferrer"
>

<FaGithub/>

</a>

<a
href="mailto:mohantysuraj925@gmail.com"
>

<FaEnvelope/>

</a>

</div>

</div>

<div className="hero-right">

<div className="profile-card">

<img
src={profile}
alt="Suraj Kumar Mohanty"
/>

<div className="tech-icons">

<span><FaReact/></span>

<span><FaJs/></span>

<span><FaPython/></span>

<span><FaHtml5/></span>

<span><FaCss3Alt/></span>

<span><FaGitAlt/></span>

</div>

</div>

</div>

</section>

);

}
