import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export default function Loader({ onDone }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    const duration = reduce ? 250 : 1700;
    const start = performance.now();
    let raf;
    let timer;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else timer = setTimeout(onDone, reduce ? 0 : 280);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [onDone, reduce]);

  return (
    <motion.div
      className="loader"
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: reduce ? 0.2 : 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="loader__inner">
        <div className="loader__logo" aria-hidden="true">
          AR<span>.</span>
        </div>
        <div className="loader__bar" aria-hidden="true">
          <span style={{ transform: `scaleX(${n / 100})` }} />
        </div>
        <div className="loader__meta">
          <span>Agus Revansyah</span>
          <span className="loader__count">{String(n).padStart(3, "0")}</span>
        </div>
      </div>
    </motion.div>
  );
}
