import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Plus } from "lucide-react";
import { JOURNEY } from "../data/content";
import { EASE, SectionHead, SplitText } from "./Motion";

function Step({ step, index, open, onToggle }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const seen = useInView(ref, { margin: "-42% 0px -42% 0px" });
  const side = index % 2 === 0 ? "left" : "right";

  return (
    <motion.li
      ref={ref}
      className={`step step--${side} ${seen ? "is-current" : ""} ${open ? "is-open" : ""}`}
      initial={reduce ? false : { opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <span className="step__node" aria-hidden="true" />
      <div className="step__card">
        <span className="step__no">Stage {String(index + 1).padStart(2, "0")}</span>
        <h3>{step.title}</h3>
        <p>{step.text}</p>
        <button
          type="button"
          className="step__toggle"
          aria-expanded={open}
          aria-controls={`step-${index}`}
          onClick={onToggle}
        >
          <Plus size={16} aria-hidden="true" />
          <span>{open ? "Less" : "More"}</span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={`step-${index}`}
              className="step__detail"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <p>{step.detail}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.li>
  );
}

export default function Journey() {
  const ref = useRef(null);
  const [openIdx, setOpenIdx] = useState(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 110, damping: 26, restDelta: 0.001 });

  return (
    <section id="journey" className="section journey" aria-labelledby="journey-title">
      <div className="container">
        <SectionHead index="05" label="My Journey" />
        <h2 id="journey-title" className="display journey__title">
          <SplitText text="From curiosity" />
          <br />
          <SplitText text="to a studio." delay={0.15} />
        </h2>

        <div className="timeline" ref={ref}>
          <div className="timeline__rail" aria-hidden="true">
            <motion.span className="timeline__fill" style={{ scaleY }} />
          </div>
          <ol className="timeline__list">
            {JOURNEY.map((s, i) => (
              <Step
                key={s.title}
                step={s}
                index={i}
                open={openIdx === i}
                onToggle={() => setOpenIdx(openIdx === i ? null : i)}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
