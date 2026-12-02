import { SITE } from "../data/content";
import { Reveal } from "./Motion";
import { scrollToTop } from "../utils/scroll";

export default function Footer() {
  return (
    <footer className="footer" aria-label="Footer">
      <div className="container">
        <Reveal className="footer__top">
          <p className="footer__quote">&ldquo;Building ideas into reality.&rdquo;</p>
          <button type="button" className="u-link" onClick={scrollToTop}>
            Back to top ↑
          </button>
        </Reveal>

        <div className="footer__name" aria-hidden="true">
          AGUS REVANSYAH
        </div>

        <div className="footer__bottom">
          <div>
            <strong>AGUS REVANSYAH</strong>
            <p>Nganjuk, Indonesia.</p>
          </div>
          <ul className="footer__links" aria-label="Social links">
            <li>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="u-link">
                Instagram
              </a>
            </li>
            <li>
              <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer" className="u-link">
                TikTok
              </a>
            </li>
            <li>
              <a href={SITE.website} target="_blank" rel="noopener noreferrer" className="u-link">
                RaesyaStudio
              </a>
            </li>
          </ul>
          <p className="footer__copy">Copyright © 2026 Agus Revansyah.</p>
        </div>
      </div>
    </footer>
  );
}
