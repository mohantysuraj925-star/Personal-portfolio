import { Menu, X } from "lucide-react";
import { useState } from "react";
import "./Navbar.css";

export default function Navbar(){

const [open,setOpen]=useState(false);

const links=[
{id:"home",name:"Home"},
{id:"about",name:"About"},
{id:"skills",name:"Skills"},
{id:"projects",name:"Projects"},
{id:"experience",name:"Journey"},
{id:"contact",name:"Contact"},
];

return(

<nav className="navbar">

<div className="nav-container">

<div className="logo">

Portfolio<span>.</span>

</div>

<div className="desktop-menu">{links.map((item)=>(

<a
key={item.id}
href={`#${item.id}`}
className="nav-link"
>

{item.name}

</a>

))}

</div>

<a
href="#contact"
className="hire-btn"
>

Hire Me

</a>

<button
className="menu-btn"
onClick={()=>setOpen(!open)}
>

{open ? <X size={30}/> : <Menu size={30}/>}

</button>

<div className={open ? "mobile-menu open" : "mobile-menu"}>{links.map((item)=>(

<a
key={item.id}
href={`#${item.id}`}
className="mobile-link"
onClick={()=>setOpen(false)}
>

{item.name}

</a>

))}

</div>

</div>

</nav>

);

}

