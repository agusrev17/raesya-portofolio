const NAV_OFFSET = 72;

/** Smoothly scrolls to a section id. Retries briefly so it also works while lazy sections are still loading. */
export function scrollToId(id, tries = 0) {
  const el = document.getElementById(id);
  if (!el) {
    if (tries < 30) setTimeout(() => scrollToId(id, tries + 1), 100);
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = id === "home" ? 0 : el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  try {
    history.replaceState(null, "", id === "home" ? window.location.pathname : `#${id}`);
  } catch {
    /* ignore */
  }
}

export function scrollToTop() {
  scrollToId("home");
}
