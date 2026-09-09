import { useEffect } from "react";

export default function AmbientSpotlight() {
  useEffect(() => {
    let animationFrame = 0;
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let renderedX = pointerX;
    let renderedY = pointerY;
    const root = document.documentElement;

    const renderSpotlight = () => {
      renderedX += (pointerX - renderedX) * 0.12;
      renderedY += (pointerY - renderedY) * 0.12;
      root.style.setProperty(
        "--spotlight-transform",
        `translate3d(${renderedX}px, ${renderedY}px, 0)`
      );
      animationFrame = requestAnimationFrame(renderSpotlight);
    };

    const handlePointerMove = (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    animationFrame = requestAnimationFrame(renderSpotlight);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return <div className="ambient-spotlight" aria-hidden="true" />;
}
