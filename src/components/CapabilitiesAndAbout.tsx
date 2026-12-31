import { MapPin } from 'lucide-react';
import { PROFILE, SERVICES, SKILL_GROUPS } from '../data/portfolio';

export function CapabilitiesAndAbout() {
  return (
    <>
      <section
        id="capabilities"
        className="section section-border"
        data-shape="capabilities"
        aria-labelledby="capabilities-heading"
      >
        <div className="container">
          <div className="section-head reveal-block">
            <div className="chapter-meta">
              <span className="chapter-num">03</span>
              <span className="meta-pill glass-pill">Stack</span>
            </div>
            <div className="section-head-row">
              <h2 id="capabilities-heading" className="section-title">
                What I Build
              </h2>
              <p className="section-sub">
                24 verified technologies grouped by engineering layer.
              </p>
            </div>
          </div>

          <div className="services-grid">
            {SERVICES.map((svc) => (
              <article
                className="service-card glass-card reveal-block"
                data-accent={svc.accentKey}
                data-tilt="soft"
                key={svc.index}
              >
                <span className="service-idx">{svc.index}</span>
                <h3>{svc.title}</h3>
                <p>{svc.tagline}</p>
                <ul className="service-list">
                  {svc.features.map((f) => (
                    <li key={f}>— {f}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="skills-grid">
            {SKILL_GROUPS.map((group) => (
              <div className="skill-group glass-card reveal-block" key={group.label}>
                <div className="skill-group-head">
                  <h3>{group.label}</h3>
                </div>
                <div className="skill-items">
                  {group.items.map((item) => (
                    <div className="skill-chip" key={item.name}>
                      <strong>{item.name}</strong>
                      <span>{item.note}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="section section-border"
        data-shape="about"
        aria-labelledby="about-heading"
      >
        <div className="container">
          <div className="about-grid">
            <div className="portrait-frame glass-card reveal-block" data-tilt="portrait">
              <img
                src={PROFILE.portraitWebp}
                alt="Portrait of Akshaysinh Kanaksinh Rajput"
                loading="lazy"
                decoding="async"
                width={800}
                height={800}
              />
              <div className="portrait-badge glass-pill">
                <MapPin
                  size={12}
                  strokeWidth={2}
                  style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }}
                  aria-hidden="true"
                />
                {PROFILE.locationShort}
              </div>
            </div>

            <div className="about-copy">
              <div className="chapter-meta reveal-block">
                <span className="chapter-num">04</span>
                <span className="meta-pill glass-pill">About</span>
              </div>

              <h2 id="about-heading" className="about-lead" data-scrub-lead>
                {'Building across three layers most developers treat as separate worlds: full-stack systems, autonomous AI, and interactive game loops.'
                  .split(' ')
                  .map((word, idx, arr) => (
                    <span className="scrub-word" key={`${word}-${idx}`}>
                      {word}
                      {idx < arr.length - 1 ? ' ' : ''}
                    </span>
                  ))}
              </h2>

              <p className="about-prose reveal-block">{PROFILE.bio}</p>

              <div className="about-facts reveal-block">
                <div className="fact-item">
                  <span className="fact-label">Postgraduate</span>
                  <span className="fact-val">MCA · Gokul Global University</span>
                </div>
                <div className="fact-item">
                  <span className="fact-label">Undergraduate</span>
                  <span className="fact-val">BCA · HNGU (7.8 CGPA)</span>
                </div>
                <div className="fact-item">
                  <span className="fact-label">Studio Role</span>
                  <span className="fact-val">Co-Founder · Zoodlego</span>
                </div>
                <div className="fact-item">
                  <span className="fact-label">Languages</span>
                  <span className="fact-val">Gujarati · Hindi · English</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
