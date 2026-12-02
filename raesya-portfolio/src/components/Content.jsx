import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { CONTENT_TOPICS, SITE } from "../data/content";
import { Reveal, SectionHead, SplitText } from "./Motion";
import Button from "./Button";
import { InstagramIcon, TikTokIcon } from "./Icons";

export default function Content() {
  const reduce = useReducedMotion();

  return (
    <section id="content" className="section content" aria-labelledby="content-title">
      <div className="container content__grid">
        <div className="content__main">
          <SectionHead index="07" label="Content & Education" />
          <h2 id="content-title" className="content__big">
            <SplitText text="Learn." />
            <SplitText text="Build." delay={0.12} className="outline" />
            <SplitText text="Share." delay={0.24} />
          </h2>
          <Reveal as="p" className="lead" delay={0.1}>
            I share what I learn about technology on social media — practical, beginner-friendly, and built around real
            projects. I&apos;m also developing Python and AI classes with a hands-on, practice-first approach.
          </Reveal>

          <Reveal className="content__cta" delay={0.15}>
            <Button href={SITE.tiktok} icon={<TikTokIcon size={18} />}>
              TikTok @Raesyastudio.id
            </Button>
            <Button href={SITE.instagram} variant="ghost" icon={<InstagramIcon size={18} />}>
              Instagram @Agusrev17
            </Button>
          </Reveal>
        </div>

        <div className="content__side">
          <div className="badge-spin" aria-hidden="true">
            <svg viewBox="0 0 200 200">
              <defs>
                <path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <text>
                <textPath href="#circ">LEARN • BUILD • SHARE • LEARN • BUILD • SHARE •</textPath>
              </text>
            </svg>
            <ArrowUpRight size={30} />
          </div>

          <h3 className="edu-label">What I talk about</h3>
          <ul className="topics">
            {CONTENT_TOPICS.map((t, i) => (
              <motion.li
                key={t}
                className="topic"
                initial={reduce ? false : { opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                data-cursor
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                {t}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
