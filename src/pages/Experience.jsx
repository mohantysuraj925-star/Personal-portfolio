import "./Experience.css";
import {
FaLaptopCode,
FaCode,
FaGraduationCap
} from "react-icons/fa";

export default function Experience(){

const timeline=[

{
icon:<FaGraduationCap/>,
year:"2025 - Present",
title:"Diploma in Computer Science Engineering",
company:"Gandhi Institute of Excellent Technocrats",
desc:"Currently pursuing Diploma in Computer Science Engineering while continuously improving programming and software development skills."
},

{
icon:<FaCode/>,
year:"2024 - Present",
title:"Frontend Web Development",
company:"Self Learning Journey",
desc:"Building responsive websites using HTML, CSS, JavaScript and React while exploring modern UI/UX practices."
},

{
icon:<FaLaptopCode/>,
year:"2025 - Present",
title:"Projects & Freelance Practice",
company:"Personal Portfolio",
desc:"Developing premium portfolio websites, web applications, calculators and continuously learning Full Stack Development."
}

];

return(

<section
id="experience"
className="experience"
>

<div className="experience-title">

<span>

MY JOURNEY

</span>

<h2>

Experience & Education

</h2>

<p>

A timeline of my learning journey,
development experience and continuous
growth in software engineering.

</p>

</div>

<div className="timeline">

{

timeline.map((item,index)=>(

<div
className="timeline-item"
key={index}
>

<div className="timeline-icon">

{item.icon}

</div>

<div className="timeline-card">

<h5>

{item.year}

</h5>

<h3>

{item.title}

</h3>

<h4>

{item.company}

</h4>

<p>

{item.desc}

</p>

</div>

</div>

))

}

</div>

</section>

);

}
