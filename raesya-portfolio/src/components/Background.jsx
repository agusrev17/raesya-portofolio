import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Fixed ambient background: animated grid, drifting gradient mesh, floating particles (canvas) and noise.
 * Particle count is reduced on small screens and animation pauses when the tab is hidden.
 */
export default function Background() {
  const canvasRef = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    let running = true;
    let pts = [];

    const init = () => {
      const count = window.innerWidth < 768 ? 22 : 54;
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.4,
        vx: (Math.random() - 0.5) * 0.12,
        vy: -(Math.random() * 0.22 + 0.04),
        a: Math.random() * 0.45 + 0.12,
        blue: Math.random() > 0.55,
      }));
    };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      init();
      if (reduce) draw(false);
    };

    function draw(step = true) {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        if (step) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -6) {
            p.y = h + 6;
            p.x = Math.random() * w;
          }
          if (p.x < -6) p.x = w + 6;
          if (p.x > w + 6) p.x = -6;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.blue ? `rgba(96,148,255,${p.a})` : `rgba(255,255,255,${p.a * 0.6})`;
        ctx.fill();
      }
    }

    const loop = () => {
      if (!running) return;
      draw(true);
      raf = requestAnimationFrame(loop);
    };

    const onVisibility = () => {
      if (reduce) return;
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        loop();
      }
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    if (!reduce) loop();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduce]);

  return (
    <div className="bg" aria-hidden="true">
      <div className="bg__mesh">
        <span className="bg__blob bg__blob--a" />
        <span className="bg__blob bg__blob--b" />
        <span className="bg__blob bg__blob--c" />
      </div>
      <div className="bg__grid" />
      <canvas ref={canvasRef} className="bg__particles" />
      <div className="bg__noise" />
      <div className="bg__vignette" />
    </div>
  );
}
