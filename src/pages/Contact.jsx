import "./Contact.css";
import {
FaEnvelope,
FaPhoneAlt,
FaGithub,
FaPaperPlane
} from "react-icons/fa";

export default function Contact(){

return(

<section
id="contact"
className="contact"
>

<div className="contact-title">

<span>

CONTACT

</span>

<h2>

Let's Work Together

</h2>

<p>

Have a project idea or want to work together?
Feel free to contact me anytime.

</p>

</div>

<div className="contact-wrapper">

<div className="contact-info">

<div className="contact-card">

<FaEnvelope className="contact-icon"/>

<div>

<h3>Email</h3>

<p>

mohantysuraj925@gmail.com

</p>

</div>

</div>

<div className="contact-card">

<FaPhoneAlt className="contact-icon"/>

<div>

<h3>Phone</h3>

<p>

+91 9337988950

</p>

</div>

</div>

<div className="contact-card">

<FaGithub className="contact-icon"/>

<div>

<h3>GitHub</h3>

<a
href="https://github.com/mohantysuraj925-star"
target="_blank"
rel="noreferrer"
>

github.com/mohantysuraj925-star

</a>

</div>

</div>

</div>

<div className="contact-form">

<form>

<input
type="text"
placeholder="Your Name"
/>

<input
type="email"
placeholder="Your Email"
/>

<input
type="text"
placeholder="Subject"
/>

<textarea
rows="6"
placeholder="Your Message"
></textarea>

<button type="submit">

<FaPaperPlane/>

Send Message

</button>

</form>

</div>

</div>

</section>

);

}
