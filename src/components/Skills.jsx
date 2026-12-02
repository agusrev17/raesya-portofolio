import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SKILLS } from "../data/content";
import { Reveal, SectionHead, SplitText } from "./Motion";

export default function Skills() {
  const [cat, setCat] = useState(0);
  const [itemIdx, setItemIdx] = useState(0);
  const current = SKILLS[cat];
  const item = current.items[Math.min(itemIdx, current.items.length - 1)];
  const ItemIcon = item.icon;
  const CatIcon = current.icon;

  const pickCat = (i) => {
    setCat(i);
    setItemIdx(0);
  };

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHead index="02" label="Expertise" />
        <h2 id="skills-title" className="display skills__title">
          <SplitText text="Tools I think with." />
        </h2>
        <Reveal as="p" className="lead skills__lead" delay={0.1}>
          Pick a discipline and explore what&apos;s inside. Hover or tap any skill for a short note.
        </Reveal>

        <div className="skills__explorer">
          <div className="skills__cats" role="tablist" aria-label="Skill categories" aria-orientation="vertical">
            {SKILLS.map((s, i) => (
              <button
                key={s.id}
                role="tab"
                id={`tab-${s.id}`}
                aria-selected={cat === i}
                aria-controls="skills-panel"
                tabIndex={cat === i ? 0 : -1}
                type="button"
                className={`cat ${cat === i ? "is-active" : ""}`}
                onClick={() => pickCat(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                    e.preventDefault();
                    pickCat((i + 1) % SKILLS.length);
                    document.getElementById(`tab-${SKILLS[(i + 1) % SKILLS.length].id}`)?.focus();
                  } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                    e.preventDefault();
                    const n = (i - 1 + SKILLS.length) % SKILLS.length;
                    pickCat(n);
                    document.getElementById(`tab-${SKILLS[n].id}`)?.focus();
                  }
                }}
              >
                <span className="cat__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="cat__name">{s.title}</span>
                <span className="cat__count">{s.items.length}</span>
              </button>
            ))}
          </div>

          <div className="skills__panel" id="skills-panel" role="tabpanel" aria-labelledby={`tab-${current.id}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="panel__head">
                  <span className="panel__icon">
                    <CatIcon size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{current.title}</h3>
                    <p>{current.blurb}</p>
                  </div>
                </div>

                <ul className="chips">
                  {current.items.map((it, i) => {
                    const Icon = it.icon;
                    return (
                      <motion.li
                        key={it.name}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 + i * 0.05, duration: 0.45 }}
                      >
                        <button
                          type="button"
                          className={`skill ${itemIdx === i ? "is-active" : ""}`}
                          onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setItemIdx(i)}
                          onFocus={() => setItemIdx(i)}
                          onClick={() => setItemIdx(i)}
                          aria-pressed={itemIdx === i}
                        >
                          <Icon size={18} aria-hidden="true" />
                          <span>{it.name}</span>
                        </button>
                      </motion.li>
                    );
                  })}
                </ul>

                <div className="detail" aria-live="polite">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={item.name}
                      className="detail__inner"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.25 }}
                    >
                      <span className="detail__icon">
                        <ItemIcon size={26} aria-hidden="true" />
                      </span>
                      <div>
                        <h4>{item.name}</h4>
                        <p>{item.desc}</p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
