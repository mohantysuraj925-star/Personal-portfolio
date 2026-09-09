import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";
import "./ScrollTools.css";

export default function ScrollTools(){

const [progress,setProgress]=useState(0);
const [show,setShow]=useState(false);


useEffect(()=>{

const handleScroll=()=>{

const scrollTop=window.scrollY;

const height=
document.documentElement.scrollHeight -
document.documentElement.clientHeight;


const percent=(scrollTop/height)*100;


setProgress(percent);

setShow(scrollTop>500);

};


window.addEventListener(
"scroll",
handleScroll
);


return()=>{

window.removeEventListener(
"scroll",
handleScroll
);

};


},[]);



return(

<>

<div
className="scroll-progress"
style={{
width:`${progress}%`
}}
>
</div>



<button
className={
show?
"top-button show":
"top-button"
}
onClick={()=>
window.scrollTo({
top:0,
behavior:"smooth"
})
}
>

<FaArrowUp/>

</button>


</>

);

}
