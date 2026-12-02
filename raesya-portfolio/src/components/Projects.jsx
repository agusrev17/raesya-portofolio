import { useCallback, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../data/content";
import { Reveal, SectionHead, SplitText } from "./Motion";
import ProjectVisual from "./ProjectVisual";
import ProjectModal from "./ProjectModal";
import Tilt from "./Tilt";

function Badge({ status }) {
  return <span className={`badge badge--${status.toLowerCase().replace(/\s+/g, "-")}`}>{status}</span>;
}

function FeaturedProject({ project, index, flip, onOpen }) {
  return (
    <Reveal as="article" className={`feature ${flip ? "feature--flip" : ""}`} y={50}>
      <Tilt className="feature__tilt" max={5}>
        <button
          type="button"
          className="feature__visual"
          onClick={() => onOpen(project)}
          aria-label={`View details of ${project.name}`}
          data-cursor
        >
          <ProjectVisual id={project.id} image={project.image} alt={project.imageAlt} />
          <span className="feature__sheen" aria-hidden="true" />
          <span className="feature__hint" aria-hidden="true">
            View Details <ArrowUpRight size={16} />
          </span>
        </button>
      </Tilt>

      <div className="feature__info">
        <div className="feature__top">
          <span className="feature__index">{String(index + 1).padStart(2, "0")}</span>
          <Badge status={project.status} />
        </div>
        <p className="feature__cat">{project.category}</p>
        <h3 className="feature__name">{project.name}</h3>
        <p className="feature__text">{project.summary}</p>
        <ul className="tags" aria-label="Related technology">
          {project.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="feature__actions">
          <button type="button" className="btn btn--primary" onClick={() => onOpen(project)}>
            <span className="btn__label">View Details</span>
            <span className="btn__icon">
              <ArrowRight size={18} />
            </span>
          </button>
          {project.url && (
            <a className="u-link" href={project.url} target="_blank" rel="noopener noreferrer">
              Visit website <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}

function ScrollCard({ project, index, onOpen }) {
  return (
    <article className="scard">
      <button
        type="button"
        className="scard__visual"
        onClick={() => onOpen(project)}
        aria-label={`View details of ${project.name}`}
        data-cursor
      >
        <ProjectVisual id={project.id} image={project.image} alt={project.imageAlt} />
      </button>
      <div className="scard__info">
        <div className="scard__top">
          <span className="feature__index">{String(index + 3).padStart(2, "0")}</span>
          <Badge status={project.status} />
        </div>
        <p className="feature__cat">{project.category}</p>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <button type="button" className="u-link" onClick={() => onOpen(project)}>
          View Details <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const scroller = useRef(null);
  const close = useCallback(() => setSelected(null), []);

  const featured = PROJECTS.filter((p) => p.kind === "featured");
  const scrolling = PROJECTS.filter((p) => p.kind === "scroll");

  const nudge = (dir) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector(".scard");
    const step = (card ? card.getBoundingClientRect().width : 420) + 24;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHead index="03" label="Selected Projects" />
        <h2 id="projects-title" className="display projects__title">
          <SplitText text="Things I've built," />
          <br />
          <SplitText text="and things I'm building." delay={0.2} />
        </h2>
        <Reveal as="p" className="lead projects__lead" delay={0.1}>
          A mix of live work, projects in progress, and concepts. Each is labelled honestly so you always know where it
          stands.
        </Reveal>

        <div className="features">
          {featured.map((p, i) => (
            <FeaturedProject key={p.id} project={p} index={i} flip={i % 2 === 1} onOpen={setSelected} />
          ))}
        </div>
      </div>

      <div className="showcase">
        <div className="container showcase__head">
          <Reveal>
            <p className="eyebrow">In development &amp; concepts</p>
            <h3 className="showcase__title">Horizontal showcase</h3>
          </Reveal>
          <div className="showcase__ctrl">
            <button type="button" onClick={() => nudge(-1)} aria-label="Scroll projects left">
              <ArrowLeft size={20} />
            </button>
            <button type="button" onClick={() => nudge(1)} aria-label="Scroll projects right">
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
        <div className="showcase__track" ref={scroller} tabIndex={0} aria-label="More projects, scrollable">
          <div className="showcase__pad" aria-hidden="true" />
          {scrolling.map((p, i) => (
            <ScrollCard key={p.id} project={p} index={i} onOpen={setSelected} />
          ))}
          <div className="showcase__pad" aria-hidden="true" />
        </div>
        <p className="container showcase__note">
          Aletha Beauty uses a real screenshot. The other thumbnails are UI concept visuals built with CSS, not real
          screenshots.
        </p>
      </div>

      <AnimatePresence>{selected && <ProjectModal key={selected.id} project={selected} onClose={close} />}</AnimatePresence>
    </section>
  );
}
