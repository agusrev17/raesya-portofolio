/**
 * CSS-built UI mockups used as project thumbnails (no stock photos).
 * These are illustrative concept visuals, not real screenshots — replace with real
 * screenshots whenever you have them (see README).
 */
function Dots() {
  return (
    <div className="pv__bar" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
}

function Raesya() {
  return (
    <div className="pv pv--raesya" aria-hidden="true">
      <Dots />
      <div className="pv__body">
        <div className="pv__logo">
          <span>&lt;</span>
          <b>R</b>
          <span>&gt;</span>
        </div>
        <div className="pv__title">RaesyaStudio.id</div>
        <div className="pv__sub">Belajar • Berkarya • Berinovasi</div>
        <div className="pv__tags">
          <em>AI &amp; AI Agent</em>
          <em>Programming</em>
          <em>Website</em>
          <em>Automation</em>
        </div>
        <div className="pv__grid3">
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="pv__orb" />
    </div>
  );
}

function Aletha() {
  const rows = [
    ["10:00", "Nail art", "Therapist 1", "In service"],
    ["11:30", "Manicure", "Therapist 2", "Next"],
    ["13:00", "Pedicure", "Therapist 1", "Booked"],
    ["14:30", "Nail art", "Therapist 3", "Booked"],
  ];
  return (
    <div className="pv pv--aletha" aria-hidden="true">
      <Dots />
      <div className="pv__body">
        <div className="pv__row pv__row--head">
          <b>Today&apos;s queue</b>
          <em>Reservations</em>
        </div>
        {rows.map((r, i) => (
          <div className={`pv__slot ${i === 0 ? "is-live" : ""}`} key={r[0]}>
            <time>{r[0]}</time>
            <span>
              {r[1]}
              <small>{r[2]}</small>
            </span>
            <i>{r[3]}</i>
          </div>
        ))}
        <div className="pv__bubble">
          <b>Telegram</b> New booking assigned
        </div>
      </div>
    </div>
  );
}

function Cinemora() {
  return (
    <div className="pv pv--cinemora" aria-hidden="true">
      <div className="pv__chat-head">
        <span className="pv__avatar">C</span>
        <div>
          <b>Cinemora Bot</b>
          <small>bot · online</small>
        </div>
        <em>Balance</em>
      </div>
      <div className="pv__chat">
        <div className="msg msg--me">/image neon city at night</div>
        <div className="msg msg--bot">
          Generating your image…
          <span className="prog">
            <i />
          </span>
          <small>Balance deducted</small>
        </div>
        <div className="msg msg--me">/video slow pan over the skyline</div>
        <div className="pv__actions">
          <span>Top up</span>
          <span>Image</span>
          <span>Video</span>
        </div>
      </div>
    </div>
  );
}

function Gajah() {
  return (
    <div className="pv pv--gajah" aria-hidden="true">
      <div className="pv__phone">
        <div className="pv__notch" />
        <div className="pv__app-title">
          Gajah Tani
          <small>Semua kebutuhan petani dalam satu aplikasi</small>
        </div>
        <div className="pv__tiles">
          <span>Weather</span>
          <span>Crop info</span>
          <span>Needs</span>
          <span>Community</span>
        </div>
        <div className="msg msg--bot">Ask the AI assistant about your field…</div>
      </div>
      <div className="pv__leaf pv__leaf--a" />
      <div className="pv__leaf pv__leaf--b" />
    </div>
  );
}

function VanManager() {
  return (
    <div className="pv pv--van" aria-hidden="true">
      <Dots />
      <div className="pv__body">
        <div className="pv__cpu">
          <small>CPU</small>
          <div className="bars">
            {Array.from({ length: 14 }).map((_, i) => (
              <i key={i} style={{ "--h": `${30 + ((i * 37) % 60)}%`, "--d": `${i * 0.12}s` }} />
            ))}
          </div>
        </div>
        <div className="pv__ports">
          {[
            [":3000", "web-app", "running"],
            [":8080", "api", "running"],
            [":5432", "database", "running"],
            [":9000", "worker", "idle"],
          ].map((r) => (
            <div key={r[0]} className={r[2] === "idle" ? "is-idle" : ""}>
              <code>{r[0]}</code>
              <span>{r[1]}</span>
              <i>{r[2]}</i>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const MAP = { raesya: Raesya, aletha: Aletha, cinemora: Cinemora, gajah: Gajah, vanmanager: VanManager };

/** Real screenshot inside a browser frame; on hover it slowly "scrolls" down the page. */
function Shot({ image, alt }) {
  return (
    <div className="pv pv--shot">
      <Dots />
      <div className="pv__shot">
        <img src={image} alt={alt || ""} loading="lazy" decoding="async" draggable="false" />
      </div>
    </div>
  );
}

export default function ProjectVisual({ id, image, alt }) {
  if (image) return <Shot image={image} alt={alt} />;
  const V = MAP[id];
  return V ? <V /> : null;
}
