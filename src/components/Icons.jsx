/* Small custom brand glyphs (stroke style, matches lucide). */
const base = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
};

export function InstagramIcon(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function TikTokIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M14 3v11.2a3.7 3.7 0 1 1-3.7-3.7" />
      <path d="M14 3c.4 2.6 2.1 4.2 5 4.4" />
    </svg>
  );
}
