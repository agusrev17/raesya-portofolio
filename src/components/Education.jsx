import { EDUCATION, EXPERIENCE } from "../data/content";
import { Reveal, SectionHead, SplitText } from "./Motion";

function Row({ item, i }) {
  return (
    <Reveal as="li" className="edu-row" delay={i * 0.07} y={20} data-cursor>
      <span className="edu-row__period">{item.period}</span>
      <span className="edu-row__title">{item.title}</span>
      <span className="edu-row__note">{item.note}</span>
    </Reveal>
  );
}

export default function Education() {
  return (
    <section id="education" className="section education" aria-labelledby="education-title">
      <div className="container education__grid">
        <div className="education__head">
          <SectionHead index="06" label="Education & Background" />
          <h2 id="education-title" className="display education__title">
            <SplitText text="Where I learned." />
          </h2>
        </div>

        <div className="education__lists">
          <h3 className="edu-label">Education</h3>
          <ul className="edu-list">
            {EDUCATION.map((e, i) => (
              <Row key={e.title} item={e} i={i} />
            ))}
          </ul>

          <h3 className="edu-label">Experience</h3>
          <ul className="edu-list">
            {EXPERIENCE.map((e, i) => (
              <Row key={e.title} item={e} i={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
