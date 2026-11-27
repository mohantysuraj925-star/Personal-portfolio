import { useEffect } from "react";

export default function AmbientSpotlight() {
  useEffect(() => {
    let raf = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    const root = document.documentElement;

    const handlePointerMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          root.style.setProperty("--spotlight-transform", `translate3d(${x}px, ${y}px, 0)`);
          raf = 0;
        });
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div className="ambient-spotlight" aria-hidden="true" />;
}
