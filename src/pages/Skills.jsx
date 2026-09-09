import "./Skills.css";
import {
FaHtml5,
FaCss3Alt,
FaJs,
FaReact,
FaPython,
FaJava,
FaGitAlt,
FaGithub,
FaDatabase
} from "react-icons/fa";

export default function Skills(){

const skills=[

{icon:<FaHtml5/>,name:"HTML",level:"95%"},
{icon:<FaCss3Alt/>,name:"CSS",level:"90%"},
{icon:<FaJs/>,name:"JavaScript",level:"88%"},
{icon:<FaReact/>,name:"React",level:"85%"},
{icon:<FaPython/>,name:"Python",level:"82%"},
{icon:<FaJava/>,name:"Java",level:"78%"},
{icon:<FaDatabase/>,name:"SQL",level:"80%"},
{icon:<FaGitAlt/>,name:"Git",level:"80%"},
{icon:<FaGithub/>,name:"GitHub",level:"85%"}

];

return(

<section id="skills" className="skills">

<div className="skills-title">

<span>TECH STACK</span>

<h2>

Skills & Technologies

</h2>

<p>

Technologies I use for building modern responsive websites,
frontend applications and continuously improving my development journey.

</p>

</div>

<div className="skills-grid">

{

skills.map((skill,index)=>(

<div className="skill-card" key={index}>

<div className="skill-top">

<div className="skill-icon">

{skill.icon}

</div>

<div>

<h3>

{skill.name}

</h3>

<span>

{skill.level}

</span>

</div>

<div
className="skill-meter"
style={{"--skill-level":skill.level}}
aria-label={`${skill.name} ${skill.level}`}
>

<span>
{skill.level}
</span>

</div>

</div>

<div
className="skill-gauge"
style={{"--skill-level":skill.level}}
>

<span></span>

</div>

</div>

))

}

</div>

</section>

);

}
