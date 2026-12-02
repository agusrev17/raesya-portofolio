import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import useMediaQuery, { FINE_POINTER } from "../hooks/useMediaQuery";

const INTERACTIVE = "a, button, input, textarea, select, summary, [role='button'], [data-cursor]";

/** Custom cursor — only on devices with a fine pointer (desktop), disabled for reduced motion. */
export default function Cursor() {
  const fine = useMediaQuery(FINE_POINTER);
  const reduce = useReducedMotion();
  const enabled = fine && !reduce;
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 180, damping: 22, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 180, damping: 22, mass: 0.5 });
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-cursor");
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHover(Boolean(e.target.closest && e.target.closest(INTERACTIVE)));
    };
    const dn = () => setDown(true);
    const up = () => setDown(false);
    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mousedown", dn);
    window.addEventListener("mouseup", up);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", dn);
      window.removeEventListener("mouseup", up);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        className="cursor-ring"
        aria-hidden="true"
        style={{ x: rx, y: ry }}
        animate={{ scale: down ? 0.8 : hover ? 1.9 : 1, opacity: hover ? 0.9 : 0.55 }}
        transition={{ duration: 0.25 }}
      />
      <motion.div
        className="cursor-dot"
        aria-hidden="true"
        style={{ x, y }}
        animate={{ scale: hover ? 0.4 : 1 }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
