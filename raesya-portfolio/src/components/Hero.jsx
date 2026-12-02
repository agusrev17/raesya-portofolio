import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowDown, ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { SITE, ROLES } from "../data/content";
import { EASE, Letters } from "./Motion";
import Button from "./Button";
import Magnetic from "./Magnetic";
import { InstagramIcon, TikTokIcon } from "./Icons";
import useMediaQuery, { FINE_POINTER } from "../hooks/useMediaQuery";

function RoleRotator() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % ROLES.length), 2300);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <p className="roles">
      <span className="roles__prefix">I&apos;m a</span>
      <span className="sr-only">{ROLES.join(", ")}</span>
      <span className="roles__stage" aria-hidden="true">
        <AnimatePresence mode="wait">
          <motion.span
            key={ROLES[i]}
            className="roles__word"
            initial={reduce ? false : { y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            {ROLES[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  );
}

/**
 * 3D portrait: the whole stack tilts toward the pointer on desktop (parallax between depth layers),
 * and sways gently by itself on touch devices / when idle. Reduced motion → static.
 */
function Portrait() {
  const reduce = useReducedMotion();
  const fine = useMediaQuery(FINE_POINTER);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 90, damping: 16, mass: 0.6 };
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-16, 16]), spring);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [11, -11]), spring);
  const interactive = fine && !reduce;
  const sway = !fine && !reduce;
  const ref = useRef(null);

  useEffect(() => {
    if (!interactive) return;
    const onMove = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    const onLeave = () => {
      mx.set(0);
      my.set(0);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [interactive, mx, my]);

  return (
    <motion.div
      className="portrait-wrap"
      initial={reduce ? false : { opacity: 0, scale: 0.92, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.3, delay: 0.35, ease: EASE }}
    >
      <motion.div
        ref={ref}
        className="portrait"
        style={{ transformPerspective: 1100, ...(interactive ? { rotateX: rotX, rotateY: rotY } : {}) }}
        animate={sway ? { rotateY: [-8, 8, -8], rotateX: [2, -3, 2] } : undefined}
        transition={sway ? { duration: 11, repeat: Infinity, ease: "easeInOut" } : undefined}
      >
        <div className="portrait__halo" />
        <svg className="portrait__rings" viewBox="0 0 400 400" aria-hidden="true">
          <circle className="ring ring--a" cx="200" cy="200" r="186" />
          <circle className="ring ring--b" cx="200" cy="200" r="150" />
          <circle className="ring ring--c" cx="200" cy="200" r="118" />
        </svg>

        <div className="portrait__frame">
          <picture>
            <source media="(max-width: 640px)" srcSet="/images/revan-hero-sm.jpg" />
            <img
              src="/images/revan-hero.jpg"
              width="1000"
              height="1000"
              alt="Portrait of Agus Revansyah wearing a black hooded jacket"
              fetchPriority="high"
              decoding="async"
              draggable="false"
            />
          </picture>
          <span className="portrait__scan" aria-hidden="true" />
        </div>

        <span className="chip chip--a" aria-hidden="true">
          <i /> Python
        </span>
        <span className="chip chip--b" aria-hidden="true">
          <i /> AI Agent
        </span>
        <span className="chip chip--c" aria-hidden="true">
          <i /> Telegram Bot
        </span>
        <span className="chip chip--d" aria-hidden="true">
          <i /> React
        </span>

        <span className="geo geo--square" aria-hidden="true" />
        <span className="geo geo--cross" aria-hidden="true" />
        <span className="geo geo--tri" aria-hidden="true" />

        <div className="portrait__tag" aria-hidden="true">
          <span>AR</span>
          <b>Nganjuk, ID</b>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -90]);
  const yArt = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 70]);
  const fade = useTransform(scrollY, [0, 520], [1, reduce ? 1 : 0.15]);

  const fadeUp = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero__light" aria-hidden="true" />
      <div className="hero__word" aria-hidden="true">
        BUILD
      </div>

      <div className="hero__inner">
        <motion.div className="hero__copy" style={{ y: yText, opacity: fade }}>
          <motion.div className="hero__meta" {...fadeUp(0.2)}>
            <span className="status">
              <i className="pulse" aria-hidden="true" />
              Available for Projects
            </span>
            <span className="loc">
              <MapPin size={14} aria-hidden="true" /> Indonesia
            </span>
          </motion.div>

          <motion.p className="hero__eyebrow" {...fadeUp(0.3)}>
            Creative Developer &amp; AI Enthusiast
          </motion.p>

          <h1 className="hero__title">
            <span className="hero__line">
              <Letters text="AGUS" delay={0.35} />
            </span>
            <span className="hero__line hero__line--outline">
              <Letters text="REVANSYAH" delay={0.55} stagger={0.04} />
            </span>
          </h1>

          <motion.div {...fadeUp(1.0)}>
            <RoleRotator />
          </motion.div>

          <motion.blockquote className="hero__quote" {...fadeUp(1.1)}>
            &ldquo;Turning Ideas Into Digital Experiences.&rdquo;
          </motion.blockquote>

          <motion.p className="hero__desc" {...fadeUp(1.2)}>
            I build websites, intelligent automation, bots, and digital experiences that solve real-world problems.
          </motion.p>

          <motion.div className="hero__cta" {...fadeUp(1.3)}>
            <Button to="projects" icon={<ArrowDown size={18} />}>
              Explore My Work
            </Button>
            <Button to="contact" variant="ghost" icon={<ArrowUpRight size={18} />}>
              Let&apos;s Talk
            </Button>
          </motion.div>

          <motion.ul className="hero__socials" aria-label="Social links" {...fadeUp(1.45)}>
            <li>
              <Magnetic strength={0.5}>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram @Agusrev17">
                  <InstagramIcon />
                </a>
              </Magnetic>
            </li>
            <li>
              <Magnetic strength={0.5}>
                <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok @Raesyastudio.id">
                  <TikTokIcon />
                </a>
              </Magnetic>
            </li>
            <li>
              <Magnetic strength={0.5}>
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <MessageCircle size={20} aria-hidden="true" />
                </a>
              </Magnetic>
            </li>
            <li className="hero__handle">@Agusrev17 · @Raesyastudio.id</li>
          </motion.ul>
        </motion.div>

        <motion.div className="hero__art" style={{ y: yArt }}>
          <Portrait />
        </motion.div>
      </div>

      <div className="hero__ticker" aria-hidden="true">
        <div className="hero__ticker-track">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>
              {Array.from({ length: 4 }).map((__, j) => (
                <em key={j}>
                  Building Digital Experiences, One Idea at a Time. <b>✦</b>
                </em>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
