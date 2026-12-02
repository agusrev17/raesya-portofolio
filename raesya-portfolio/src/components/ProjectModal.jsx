import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import ProjectVisual from "./ProjectVisual";

const FOCUSABLE = "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])";

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const nodes = dialogRef.current.querySelectorAll(FOCUSABLE);
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className="modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={dialogRef}
        className="modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pm-title"
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <button ref={closeRef} type="button" className="modal__close" onClick={onClose} aria-label="Close details">
          <X size={20} />
        </button>

        <div className="modal__visual">
          <ProjectVisual id={project.id} image={project.image} alt={project.imageAlt} />
        </div>

        <div className="modal__content">
          <div className="modal__meta">
            <span className={`badge badge--${project.status.toLowerCase().replace(/\s+/g, "-")}`}>{project.status}</span>
            <span>{project.category}</span>
          </div>
          <h3 id="pm-title">{project.name}</h3>
          <p className="modal__summary">{project.summary}</p>

          <h4>{project.status === "Concept" ? "Planned scope" : "Scope & features"}</h4>
          <ul className="modal__list">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          {project.tags?.length ? (
            <ul className="modal__tags" aria-label="Related technology">
              {project.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          ) : null}

          {project.url ? (
            <a className="btn btn--primary modal__visit" href={project.url} target="_blank" rel="noopener noreferrer">
              <span className="btn__label">Visit website</span>
              <span className="btn__icon">
                <ArrowUpRight size={18} />
              </span>
            </a>
          ) : (
            <p className="modal__note">No public link yet — this project is still taking shape.</p>
          )}
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}
