import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import Background from "./components/Background";
import Cursor from "./components/Cursor";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import Hero from "./components/Hero";
import NotFound from "./components/NotFound";

// Below-the-fold sections are code-split and lazy loaded.
const loaders = {
  About: () => import("./components/About"),
  Skills: () => import("./components/Skills"),
  Projects: () => import("./components/Projects"),
  Studio: () => import("./components/Studio"),
  Journey: () => import("./components/Journey"),
  Education: () => import("./components/Education"),
  Content: () => import("./components/Content"),
  Contact: () => import("./components/Contact"),
  Footer: () => import("./components/Footer"),
};
const About = lazy(loaders.About);
const Skills = lazy(loaders.Skills);
const Projects = lazy(loaders.Projects);
const Studio = lazy(loaders.Studio);
const Journey = lazy(loaders.Journey);
const Education = lazy(loaders.Education);
const Content = lazy(loaders.Content);
const Contact = lazy(loaders.Contact);
const Footer = lazy(loaders.Footer);

const KNOWN_PATHS = ["/", "/index.html"];

export default function App() {
  const reduce = useReducedMotion();
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const isNotFound = !KNOWN_PATHS.includes(path);

  const [loaded, setLoaded] = useState(isNotFound);
  const onDone = useCallback(() => setLoaded(true), []);

  // Lock scroll while the loader is visible.
  useEffect(() => {
    document.body.style.overflow = loaded ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loaded]);

  // Warm up lazy chunks once the browser is idle so navigation never waits.
  useEffect(() => {
    if (isNotFound) return;
    const warm = () => Object.values(loaders).forEach((load) => load());
    const id =
      "requestIdleCallback" in window ? window.requestIdleCallback(warm, { timeout: 2500 }) : setTimeout(warm, 1200);
    return () => ("cancelIdleCallback" in window ? window.cancelIdleCallback(id) : clearTimeout(id));
  }, [isNotFound]);

  // Jump to a hash target (e.g. /#contact) once sections exist.
  useEffect(() => {
    if (!loaded || !window.location.hash) return;
    const id = window.location.hash.slice(1);
    const t = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView();
    }, 500);
    return () => clearTimeout(t);
  }, [loaded]);

  if (isNotFound) {
    return (
      <div className="app">
        <Background />
        <NotFound />
      </div>
    );
  }

  return (
    <div className="app">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Background />
      <Cursor />
      <AnimatePresence>{!loaded && <Loader key="loader" onDone={onDone} />}</AnimatePresence>

      {loaded && (
        <>
          <ScrollProgress />
          <Navbar />
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <main id="main">
              <Hero />
              <Suspense fallback={null}>
                <About />
                <Skills />
                <Projects />
                <Studio />
                <Journey />
                <Education />
                <Content />
                <Contact />
              </Suspense>
            </main>
            <Suspense fallback={null}>
              <Footer />
            </Suspense>
          </motion.div>
          <BackToTop />
        </>
      )}
    </div>
  );
}
