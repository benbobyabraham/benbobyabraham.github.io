import {
  RESUME_URL,
  contact,
  profile,
  work,
  record,
  education,
  honors,
  TIMELINE_START,
  TIMELINE_YEARS,
} from './data.js';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function toDecimal([year, month]) {
  return year + (month - 1) / 12;
}

function nowTuple() {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1];
}

function fmt(tuple) {
  return tuple ? `${MONTHS[tuple[1] - 1]} ${tuple[0]}` : 'Present';
}

function barStyle(start, end) {
  const s = toDecimal(start);
  const e = toDecimal(end ?? nowTuple()) + 1 / 12;
  const left = ((s - TIMELINE_START) / TIMELINE_YEARS) * 100;
  const width = Math.max(((e - s) / TIMELINE_YEARS) * 100, 1.5);
  return { left: `${left}%`, width: `${Math.min(width, 100 - left)}%` };
}

function Section({ id, num, label, children }) {
  return (
    <section id={id} className="section">
      <div className="section-head">
        <div className="section-num">{num}</div>
        <h2 className="eyebrow">{label}</h2>
      </div>
      <div className="section-body">{children}</div>
    </section>
  );
}

function CredentialList({ items }) {
  return (
    <ul className="cred-list">
      {items.map((c) => (
        <li key={c.title}>
          <span>
            <b>{c.title}</b>
            <br />
            <span className="muted">{c.sub}</span>
          </span>
          <span className="muted">{c.year}</span>
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  const years = Array.from({ length: TIMELINE_YEARS }, (_, i) => String(TIMELINE_START + i).slice(2));

  return (
    <div className="page">
      <header className="topbar">
        <a href="#top" className="wordmark">BEN BOBY</a>
        <nav>
          <a href="#work">Work</a>
          <a href="#record">Record</a>
          <a href="#credentials">Credentials</a>
          <a href={RESUME_URL} className="accent" target="_blank" rel="noopener">Résumé ↓</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="eyebrow hero-label">PROFILE</div>
          <div>
            <h1>
              Software Engineer,
              <br />
              AI Systems
            </h1>
            <p className="lede">
              Builds multi-agent platforms, streaming data pipelines and edge inference runtimes for
              production environments.
            </p>
          </div>
          <dl className="facts">
            {profile.map((p) => (
              <div key={p.label}>
                <dt>{p.label}</dt>
                <dd>{p.value}</dd>
              </div>
            ))}
            <div>
              <dt>Contact</dt>
              <dd>
                <a href={contact.email}>Email</a> · <a href={contact.github} target="_blank" rel="noopener">GitHub</a> ·{' '}
                <a href={contact.linkedin} target="_blank" rel="noopener">LinkedIn</a>
              </dd>
            </div>
          </dl>
        </section>

        <Section id="work" num="01" label="SELECTED WORK">
          <div className="cases">
            {work.map((w, i) => (
              <article className="case" key={w.title}>
                <div className="case-meta">
                  <span>{w.meta}</span>
                  <span>Case {String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{w.title}</h3>
                <p>
                  {w.body} <b>{w.highlight}</b>
                </p>
                <div className="case-stack">{w.stack}</div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="record" num="02" label="RECORD">
          <div className="record" role="table" aria-label="Employment record">
            <div className="record-row record-header" role="row">
              <span role="columnheader">ORGANIZATION</span>
              <span role="columnheader">ROLE</span>
              <div className="years" role="columnheader" aria-label="Timeline 2018 to 2026">
                {years.map((y) => (
                  <span key={y}>{y}</span>
                ))}
              </div>
            </div>
            {record.map((r) => (
              <div className="record-row" role="row" key={r.org}>
                <span className="org" role="cell">{r.org}</span>
                <span role="cell">
                  {r.role}
                  <span className="dates">{fmt(r.start)} – {fmt(r.end)}</span>
                </span>
                <div className="track" role="cell" aria-label={`${fmt(r.start)} to ${fmt(r.end)}`}>
                  <div className="bar" style={barStyle(r.start, r.end)} />
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="credentials" num="03" label="CREDENTIALS">
          <div className="creds">
            <CredentialList items={education} />
            <CredentialList items={honors} />
          </div>
        </Section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Ben Boby · San Francisco, CA</span>
        <span>
          <a href={contact.email}>Email</a> · <a href={contact.github} target="_blank" rel="noopener">GitHub</a> ·{' '}
          <a href={contact.linkedin} target="_blank" rel="noopener">LinkedIn</a> ·{' '}
          <a href={RESUME_URL} target="_blank" rel="noopener">Résumé</a>
        </span>
      </footer>
    </div>
  );
}
