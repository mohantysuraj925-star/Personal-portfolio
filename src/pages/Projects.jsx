import "./Projects.css";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function Projects() {

const projects=[

{
title:"SK AI Student Search",
tech:"HTML • CSS • JavaScript",
desc:"Student search application developed and deployed using WebIntoApp with cloud hosting.",
live:"https://sk-ai-student-search.netlify.app/",
github:"https://github.com/mohantysuraj925-star/SK-AI"
},

{
title:"Typing Storm",
tech:"React • JavaScript",
desc:"Modern typing speed practice website with responsive UI and performance optimization.",
live:"https://typingstorm.netlify.app/",
github:"https://github.com/mohantysuraj925-star/Typing"
},

{
title:"Indian Scientific Calculator",
tech:"HTML • CSS • JavaScript",
desc:"Offline scientific calculator with premium Indian flag inspired interface.",
live:"https://indian-calculator-s-m.netlify.app/",
github:"https://github.com/mohantysuraj925-star/indian-calculator-s-m"
},

{
title:"Green Earth",
tech:"React • JavaScript",
desc:"Responsive environmental awareness website with clean UI and reusable components.",
live:"https://green-earth-project-theta.vercel.app",
github:"https://github.com/mohantysuraj925-star/Green-Earth-Project"
},

{
title:"Coffee House",
tech:"React • Django • Python",
desc:"Full Stack Coffee House project with modern UI, backend integration and responsive design.",
live:"https://coffee-house-app.vercel.app/",
github:"https://github.com/mohantysuraj925-star/coffee-house-fullstack"
}

];

return(

<section id="projects" className="projects">

<div className="projects-header-centered">

<span>MY WORK</span>

<h2 className="featured-projects-heading">
Featured Projects
</h2>

<p>
A collection of projects focused on responsive UI,
performance and modern web development.
</p>

</div>

<div className="projects-grid">

{

projects.map((project,index)=>(

<div className={`project-card project-card-${index + 1}`} key={index}>

<div className="project-image">

<div className="mockup-frame" aria-hidden="true">

<div className="mockup-toolbar">
<span></span>
<span></span>
<span></span>
<span className="mockup-urlbar"></span>
</div>

<div className="mockup-screen">

<div className="mockup-sidebar"></div>
<div className="mockup-lines">
<span></span>
<span></span>
<span></span>
</div>

</div>

</div>

<h3 className="project-title">
{project.title}
</h3>

</div>

<div className="project-content">

<h4>
{project.tech}
</h4>

<p>
{project.desc}
</p>

<div className="project-buttons">

<a
className="live-demo-button"
href={project.live}
target="_blank"
rel="noreferrer"
>

<FaExternalLinkAlt/>

Live Demo

</a>

<a
href={project.github}
target="_blank"
rel="noreferrer"
>

<FaGithub/>

Source Code

</a>

</div>

</div>

</div>

))

}

</div>

</section>

);

}
