import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, SITE } from "../data/content";
import { Reveal, SectionHead } from "./Motion";
import Button from "./Button";

export default function Studio() {
  const [hover, setHover] = useState(0);

  return (
    <section id="studio" className="section studio" aria-labelledby="studio-title">
      <div className="studio__marquee" aria-hidden="true">
        <div className="studio__marquee-track">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>
              {SERVICES.map((s) => (
                <em key={s.name}>{s.name}</em>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div className="container studio__grid">
        <div className="studio__intro">
          <SectionHead index="04" label="My Digital Studio" />
          <h2 id="studio-title" className="studio__big">
            <span className="outline">Raesya</span>
            <span>
              Studio<i aria-hidden="true">.</i>
            </span>
          </h2>
          <Reveal as="p" className="lead" delay={0.1}>
            RaesyaStudio is a digital development studio focused on websites, automation, bots, and AI-based
            solutions.
          </Reveal>

          <Reveal className="studio__cta" delay={0.15}>
            <p className="studio__cta-line">Have an Idea? Let&apos;s Build It Together.</p>
            <div className="studio__cta-btns">
              <Button href={SITE.website} icon={<ArrowUpRight size={18} />}>
                Visit RaesyaStudio
              </Button>
              <Button to="contact" variant="ghost">
                Start a project
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal className="studio__services" y={30}>
          <h3 className="sr-only">Services</h3>
          <ul className="services">
            {SERVICES.map((s, i) => {
              const Icon = s.icon;
              return (
                <li
                  key={s.name}
                  className={`service ${hover === i ? "is-active" : ""}`}
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  tabIndex={0}
                  data-cursor
                >
                  <span className="service__num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="service__name">{s.name}</span>
                  <span className="service__icon">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="service__text">{s.text}</span>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
