import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { NAV } from "../data/content";
import useActiveSection from "../hooks/useActiveSection";
import { scrollToId } from "../utils/scroll";
import Magnetic from "./Magnetic";

export default function Navbar() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const firstLink = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll + Escape + focus handling while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => firstLink.current?.focus(), 200);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open]);

  // Close the menu if the viewport grows to desktop.
  useEffect(() => {
    const onResize = () => window.innerWidth >= 900 && setOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    // let the menu unlock body scroll first
    setTimeout(() => scrollToId(id), open ? 60 : 0);
  };

  return (
    <>
      <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
        <div className="nav__inner">
          <a href="#home" className="nav__logo" onClick={go("home")} aria-label="Agus Revansyah — home">
            AR<span>.</span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={go(item.id)}
                className={`nav__link ${active === item.id ? "is-active" : ""}`}
                aria-current={active === item.id ? "true" : undefined}
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="nav__right">
            <span className="nav__status">
              <i className="pulse" aria-hidden="true" /> Available
            </span>
            <Magnetic className="nav__cta-wrap">
              <a href="#contact" onClick={go("contact")} className="nav__cta">
                Let&apos;s Talk
              </a>
            </Magnetic>
            <button
              ref={toggleRef}
              type="button"
              className="nav__toggle"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 36px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 36px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 36px)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="mobile-menu__list">
              {NAV.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={`#${item.id}`}
                    ref={i === 0 ? firstLink : null}
                    onClick={go(item.id)}
                    className={active === item.id ? "is-active" : ""}
                  >
                    <small>{String(i + 1).padStart(2, "0")}</small>
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <p className="mobile-menu__foot">Nganjuk, Indonesia · Available for projects</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
