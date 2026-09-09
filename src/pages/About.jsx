import "./About.css";
import {
FaUserGraduate,
FaLaptopCode,
FaShieldAlt,
FaYoutube
} from "react-icons/fa";

export default function About(){

return(

<section id="about" className="about">

<div className="about-title">

<p>ABOUT ME</p>

<h2>Who Am I?</h2>

</div>

<div className="about-container">

<div className="about-left">

<h3>

Suraj Kumar Mohanty

</h3>

<p>

I am an aspiring Full Stack Developer passionate about creating modern, responsive and user-friendly web applications.

Currently pursuing Diploma in Computer Science Engineering at Gandhi Institute of Excellent Technocrats, Bhubaneswar.

My goal is to become a professional Software Engineer while continuously improving my skills in Full Stack Development, Cybersecurity and Modern Web Technologies.

</p>

<div className="stats">

<div>

<h2>10+</h2>

<span>Projects</span>

</div>

<div>

<h2>2025</h2>

<span>Started Journey</span>

</div>

<div>

<h2>100%</h2>

<span>Learning</span>

</div>

</div>

</div>

<div className="about-right">

<div className="about-card">

<FaUserGraduate/>

<h4>Education</h4>

<p>

Diploma in Computer Science Engineering

</p>

</div>

<div className="about-card">

<FaLaptopCode/>

<h4>Full Stack</h4>

<p>

React, JavaScript, SQL, Python, Java and Modern Web Development.

</p>

</div>

<div className="about-card">

<FaShieldAlt/>

<h4>Cybersecurity</h4>

<p>

Continuously learning security concepts and ethical hacking fundamentals.

</p>

</div>

<div className="about-card">

<FaYoutube/>

<h4>Digital Creator</h4>

<p>

Creator of SK Fact TV with experience in YouTube SEO and content creation.

</p>

</div>

</div>

</div>

</section>

);

}
