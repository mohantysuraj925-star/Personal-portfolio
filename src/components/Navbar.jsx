import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import PullLamp from "./PullLamp";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [lampUnlocked, setLampUnlocked] = useState(false);
  const navRef = useRef(null);
  useEffect(() => { const fn = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setOpen(false); }; document.addEventListener("mousedown", fn); return () => document.removeEventListener("mousedown", fn); }, []);

  const links = [
    { id: "home", name: "Home" },
    { id: "about", name: "About" },
    { id: "skills", name: "Skills" },
    { id: "projects", name: "Projects" },
    { id: "experience", name: "Journey" },
    { id: "contact", name: "Contact" },
  ];

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setOpen(false);
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 82;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.shiftKey && e.key.toLowerCase() === "l") {
        setLampUnlocked((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const footer = document.querySelector("footer");
      if (footer && footer.getBoundingClientRect().top <= window.innerHeight * 0.45) {
        setActiveId("");
        return;
      }
      const trigger = window.innerHeight * 0.45;
      let current = "home";
      for (const item of links) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= trigger) {
          current = item.id;
        }
      }
      setActiveId(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="navbar" ref={navRef}>
      <div className="nav-container">
        <div
          className="logo"
          onDoubleClick={() => setLampUnlocked((v) => !v)}
          title="Double-click for a hidden surprise"
          style={{ cursor: "pointer" }}
        >
          Portfolio<span>.</span>
        </div>

        <div className="desktop-menu">
          {links.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => scrollToSection(e, item.id)}
              className={`nav-link${activeId === item.id ? " active" : ""}`}
            >
              {item.name}
            </a>
          ))}
        </div>

        <div style={{ position: "relative", display: "inline-flex", alignItems: "center" }}>
          <a href="#contact" onClick={(e) => scrollToSection(e, "contact")} className="hire-btn">
            Hire Me
          </a>
          {lampUnlocked && <PullLamp />}
        </div>

        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>
        <div className={open ? "mobile-menu open" : "mobile-menu"}>
          {links.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`mobile-link${activeId === item.id ? " active" : ""}`}
              onClick={(e) => scrollToSection(e, item.id)}
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
