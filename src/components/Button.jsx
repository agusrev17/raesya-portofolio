import Magnetic from "./Magnetic";
import { scrollToId } from "../utils/scroll";

/**
 * Pill button with magnetic effect.
 *  - `to="projects"`  → smooth-scrolls to a section
 *  - `href="https://…"` → external link (opens in new tab)
 *  - `onClick` (no href/to) → <button>
 */
export default function Button({
  to,
  href,
  onClick,
  variant = "primary",
  icon,
  children,
  className = "",
  magnetic = true,
  type = "button",
  ...rest
}) {
  const cls = `btn btn--${variant} ${className}`;
  const inner = (
    <>
      <span className="btn__label">{children}</span>
      {icon ? <span className="btn__icon">{icon}</span> : null}
    </>
  );

  let el;
  if (to) {
    el = (
      <a
        href={`#${to}`}
        className={cls}
        onClick={(e) => {
          e.preventDefault();
          scrollToId(to);
          onClick?.(e);
        }}
        {...rest}
      >
        {inner}
      </a>
    );
  } else if (href) {
    const external = /^https?:/.test(href);
    el = (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        onClick={onClick}
        {...rest}
      >
        {inner}
      </a>
    );
  } else {
    el = (
      <button type={type} className={cls} onClick={onClick} {...rest}>
        {inner}
      </button>
    );
  }

  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}
