import { useState } from "react";
import "./Contact.css";
import { FaEnvelope, FaPhoneAlt, FaGithub, FaLinkedin, FaPaperPlane, FaCopy, FaCheck } from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState("");

  const copyText = (label, text) => {
    navigator.clipboard?.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(""), 1800);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("Please fill in your name, email, and message.");
      return;
    }
    setSending(true);
    setStatus("Sending message...");
    try {
      const res = await fetch("https://formsubmit.co/ajax/mohantysuraj925@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          _subject: form.subject.trim() || `Portfolio Inquiry from ${form.name}`,
          message: form.message,
          _captcha: "false",
        }),
      });
      const data = await res.json();
      if (res.ok && (data.success === "true" || data.success === true)) {
        setStatus("Message sent directly to Suraj's inbox!");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("Could not send right now. Please try again or use Email directly.");
      }
    } catch {
      setStatus("Network error. Please try again or email mohantysuraj925@gmail.com.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-title">
        <span>CONTACT</span>
        <h2>Let&apos;s Work Together</h2>
        <p>Open to internships, freelance builds, and junior developer roles. Reach out anytime.</p>
      </div>

      <div className="contact-wrapper">
        <div className="contact-info">
          <div className="contact-card" style={{ justifyContent: "space-between" }}>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=mohantysuraj925@gmail.com" target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: "14px", textDecoration: "none", color: "inherit", flex: 1 }}>
              <FaEnvelope className="contact-icon" />
              <div><h3>Email</h3><p>mohantysuraj925@gmail.com</p></div>
            </a>
            <button type="button" onClick={() => copyText("email", "mohantysuraj925@gmail.com")} title="Copy Email" style={{ background: "rgba(56,189,248,0.12)", border: "1px solid rgba(56,189,248,0.3)", color: "#7dd3fc", borderRadius: "8px", padding: "6px 10px", cursor: "pointer", fontSize: "12px", display: "inline-flex", alignItems: "center", gap: "5px" }}>
              {copied === "email" ? <><FaCheck /> Copied</> : <><FaCopy /> Copy</>}
            </button>
          </div>

          <div className="contact-card" style={{ justifyContent: "space-between" }}>
            <a href="tel:+919337988950" style={{ display: "flex", alignItems: "center", gap: "14px", textDecoration: "none", color: "inherit", flex: 1 }}>
              <FaPhoneAlt className="contact-icon" />
              <div><h3>Phone</h3><p>+91 9337988950</p></div>
            </a>
            <button type="button" onClick={() => copyText("phone", "+91 9337988950")} title="Copy Phone" style={{ background: "rgba(56,189,248,0.12)", border: "1px solid rgba(56,189,248,0.3)", color: "#7dd3fc", borderRadius: "8px", padding: "6px 10px", cursor: "pointer", fontSize: "12px", display: "inline-flex", alignItems: "center", gap: "5px" }}>
              {copied === "phone" ? <><FaCheck /> Copied</> : <><FaCopy /> Copy</>}
            </button>
          </div>

          <a href="https://github.com/mohantysuraj925-star" target="_blank" rel="noreferrer" className="contact-card" style={{ textDecoration: "none", color: "inherit" }}>
            <FaGithub className="contact-icon" />
            <div><h3>GitHub</h3><p>github.com/mohantysuraj925-star</p></div>
          </a>

          <a href="https://www.linkedin.com/in/suraj-kumar-mohanty-9a78b6427/" target="_blank" rel="noreferrer" className="contact-card" style={{ textDecoration: "none", color: "inherit" }}>
            <FaLinkedin className="contact-icon" />
            <div><h3>LinkedIn</h3><p>linkedin.com/in/suraj-kumar-mohanty-9a78b6427</p></div>
          </a>
        </div>

        <div className="contact-form">
          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input type="email" placeholder="Your Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <input type="text" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
            <textarea rows="6" placeholder="Your Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required></textarea>
            {status && <p style={{ fontSize: "13px", color: "#69d3b8", marginBottom: "10px" }}>{status}</p>}
            <button type="submit" disabled={sending}>
              <FaPaperPlane /> {sending ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
