import { useEffect, useState } from "react";

const ALL_SECTIONS = ["home", "about", "skills", "projects", "studio", "journey", "education", "content", "contact"];
// Sections that are not in the navbar highlight their closest nav item.
const ALIAS = { studio: "projects", education: "journey", content: "journey" };

export default function useActiveSection() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    let ticking = false;
    const compute = () => {
      ticking = false;
      const line = window.innerHeight * 0.4;
      let current = "home";
      for (const id of ALL_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(ALIAS[current] || current);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(compute);
      }
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return active;
}
