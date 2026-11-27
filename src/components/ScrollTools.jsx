import { useEffect, useRef, useState } from "react";
import { FaArrowUp, FaAward, FaDownload, FaTimes } from "react-icons/fa";
import "./ScrollTools.css";

export default function ScrollTools() {
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const percent = height > 0 ? (scrollTop / height) * 100 : 0;
      setProgress(percent);
      const visible = scrollTop > 420;
      setShow(visible);
      if (!visible) setMenuOpen(false);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = () => {
    if (menuOpen) {
      setMenuOpen(false);
      return;
    }
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 230);
  };

  const handleDoubleClick = () => {
    clearTimeout(timerRef.current);
    setMenuOpen((v) => !v);
  };

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />

      {show && menuOpen && (
        <div
          style={{
            position: "fixed",
            bottom: "82px",
            right: "24px",
            zIndex: 9999,
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            animation: "dockPop 0.25s ease",
          }}
        >
          <style>{`@keyframes dockPop { from { opacity: 0; transform: translateY(10px) scale(0.9); } to { opacity: 1; transform: translateY(0) scale(1); } }`}</style>
          <a
            href="/Suraj_Kumar_Mohanty_CV.pdf"
            download="Suraj_Kumar_Mohanty_CV.pdf"
            title="Download CV"
            aria-label="Download CV"
            style={{
              width: "44px", height: "44px", borderRadius: "50%",
              background: "linear-gradient(135deg,#0284c7,#06b6d4)", color: "#fff",
              display: "grid", placeItems: "center", textDecoration: "none",
              boxShadow: "0 10px 24px rgba(6,182,212,0.45)", fontSize: "15px"
            }}
          >
            <FaDownload />
          </a>
          <a
            href="/certificates/QIS0145.pdf"
            download="Suraj_Kumar_Mohanty_QIS0145_Certificate.pdf"
            title="Download Certificate"
            aria-label="Download Certificate"
            style={{
              width: "44px", height: "44px", borderRadius: "50%",
              background: "#0f172a", border: "1px solid rgba(105,211,184,0.55)",
              color: "#69d3b8", display: "grid", placeItems: "center", textDecoration: "none",
              boxShadow: "0 10px 24px rgba(0,0,0,0.55)", fontSize: "16px"
            }}
          >
            <FaAward />
          </a>
        </div>
      )}

      <button
        type="button"
        className={show ? "top-button show" : "top-button"}
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
        title="Click: Top | Double-click: CV & Certificate"
        aria-label="Scroll to top or double-click for CV and Certificate"
      >
        {menuOpen ? <FaTimes /> : <FaArrowUp />}
      </button>
    </>
  );
}
