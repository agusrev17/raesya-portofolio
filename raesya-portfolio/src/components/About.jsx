import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { PRINCIPLES, STATS } from "../data/content";
import { Counter, Reveal, SectionHead, SplitText } from "./Motion";
import Button from "./Button";

export default function About() {
  const [active, setActive] = useState(0);

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__head">
          <SectionHead index="01" label="About" />
          <h2 id="about-title" className="display about__title">
            <SplitText text="More Than Just Writing Code." />
          </h2>
          <Reveal delay={0.2} className="about__stats">
            {STATS.map((s) => (
              <div key={s.label} className="stat">
                <b>
                  <Counter to={s.value} suffix={s.suffix} />
                </b>
                <span>{s.label}</span>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="about__body">
          <Reveal as="p" className="lead">
            I&apos;m a developer and digital creator drawn to technology, programming, artificial intelligence, and
            building digital solutions.
          </Reveal>
          <Reveal as="p" delay={0.08}>
            I build digital products — from websites and automation systems to Telegram bots, WhatsApp bots, and AI
            agents. To me, technology isn&apos;t only about writing code; it&apos;s about turning ideas into something
            genuinely useful.
          </Reveal>
          <Reveal as="p" delay={0.14}>
            My journey started with limited equipment, and I kept going — learning, experimenting, building projects and
            growing my skills on my own. RaesyaStudio is the place where that drive now helps individuals, small
            businesses and brands shape their own digital solutions.
          </Reveal>

          <ol className="principles" aria-label="Principles">
            {PRINCIPLES.map((p, i) => {
              const isActive = active === i;
              return (
                <Reveal as="li" key={p.title} delay={i * 0.06} y={18} className={`principle ${isActive ? "is-active" : ""}`}>
                  <button
                    type="button"
                    className="principle__btn"
                    aria-expanded={isActive}
                    aria-controls={`principle-${i}`}
                    onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                  >
                    <span className="principle__num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="principle__title">{p.title}</span>
                    <Plus size={20} className="principle__icon" aria-hidden="true" />
                  </button>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={`principle-${i}`}
                        className="principle__panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p>{p.text}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Reveal>
              );
            })}
          </ol>

          <Reveal className="about__cta">
            <Button to="journey" variant="ghost" icon={<ArrowUpRight size={18} />}>
              See the full journey
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
