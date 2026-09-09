import "./Footer.css";
import {
FaGithub,
FaEnvelope,
FaArrowUp,
FaPhoneAlt
} from "react-icons/fa";

export default function Footer(){

const top=()=>window.scrollTo({
top:0,
behavior:"smooth"
});

return(

<footer className="footer">

<div className="footer-container">

<div className="footer-left">

<h2>

Suraj<span>.</span>

</h2>

<p>

Aspiring Full Stack Developer passionate about building
premium web experiences using React, JavaScript and
modern frontend technologies.

</p>

<div className="footer-contact">

<div>

<FaEnvelope/>

<span>

mohantysuraj925@gmail.com

</span>

</div>

<div>

<FaPhoneAlt/>

<span>

+91 9337988950

</span>

</div>

</div>

<div className="footer-social">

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

</div><div className="footer-links">

<h3>

Quick Links

</h3>

<a href="#home">Home</a>

<a href="#about">About</a>

<a href="#skills">Skills</a>

<a href="#projects">Projects</a>

<a href="#experience">Journey</a>

<a href="#contact">Contact</a>

</div>

<div className="footer-right">

<button
onClick={top}
aria-label="Back to Top"
>

<FaArrowUp/>

</button>

<p>

© 2026 Suraj Kumar Mohanty

</p>

<p>

Designed & Developed with ❤️ using React + Vite

</p>

</div>

</div>

</footer>

);

}

