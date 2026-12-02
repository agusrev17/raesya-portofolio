import { Fragment, useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";

export const EASE = [0.22, 1, 0.36, 1];

/** Fade + rise on scroll. */
export function Reveal({ children, delay = 0, y = 28, as = "div", className = "", ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.85, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Word-by-word masked text reveal (triggered on scroll). */
export function SplitText({ text, className = "", delay = 0, stagger = 0.07 }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <span className={`split ${className}`}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="split__mask" aria-hidden="true">
            <motion.span
              className="split__word"
              initial={reduce ? false : { y: "115%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.95, delay: delay + i * stagger, ease: EASE }}
            >
              {w}
            </motion.span>
          </span>{" "}
        </Fragment>
      ))}
    </span>
  );
}

/** Per-letter reveal on mount (used in hero). */
export function Letters({ text, delay = 0, stagger = 0.045, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <span className={`letters ${className}`}>
      <span className="sr-only">{text}</span>
      {text.split("").map((c, i) => (
        <span className="letters__mask" aria-hidden="true" key={i}>
          <motion.span
            className="letters__char"
            initial={reduce ? false : { y: "110%", rotate: 6 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{ duration: 1, delay: delay + i * stagger, ease: EASE }}
          >
            {c}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Counts up when scrolled into view. */
export function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, reduce]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export function SectionHead({ index, label, align = "left" }) {
  return (
    <Reveal className={`section-head section-head--${align}`} y={14}>
      <span className="section-head__index">{index}</span>
      <span className="section-head__line" aria-hidden="true" />
      <span className="section-head__label">{label}</span>
    </Reveal>
  );
}
