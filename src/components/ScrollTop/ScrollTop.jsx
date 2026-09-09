import { useEffect, useState } from "react";
import "./ScrollTop.css";

export default function ScrollTop(){

const [show,setShow]=useState(false);

useEffect(()=>{

const onScroll=()=>{

setShow(window.scrollY>300);

};

window.addEventListener("scroll",onScroll);

return()=>window.removeEventListener("scroll",onScroll);

},[]);

return(

show?

<button

className="scrollTop"

onClick={()=>window.scrollTo({

top:0,

behavior:"smooth"

})}

>

↑

</button>

:null

);

}
