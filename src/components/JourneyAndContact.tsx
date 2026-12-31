import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  Loader2,
  Send,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE } from '../data/portfolio';
import { ScrambleText } from './ScrambleText';

interface JourneyAndContactProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
  onNavigate: (id: string) => void;
}

const INQUIRY_SCOPES = [
  'Full-Stack App',
  'AI System / Agent',
  'Unity Game',
  'Android App',
  'Full-Time Role',
];

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

interface SubmittedSnapshot {
  firstName: string;
  email: string;
  scope: string;
}

export function JourneyAndContact({
  onCopyEmail,
  emailCopied,
  onNavigate,
}: JourneyAndContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState(INQUIRY_SCOPES[0]);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedSnapshot | null>(null);

  const formStartedAtRef = useRef<number>(Date.now());
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const footerBigRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const tlEl = timelineRef.current;
    const footerBig = footerBigRef.current;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const triggers: ScrollTrigger[] = [];
    const tweens: gsap.core.Tween[] = [];

    if (tlEl) {
      const spine = tlEl.querySelector<HTMLElement>('.tl-line i');
      if (spine) {
        tweens.push(
          gsap.to(spine, {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: tlEl,
              start: 'top 62%',
              end: 'bottom 62%',
              scrub: 0.6,
            },
          })
        );
      }

      const items = Array.from(tlEl.querySelectorAll<HTMLElement>('.tl-item'));
      items.forEach((item) => {
        if (prefersReduced) {
          item.classList.add('is-on');
          return;
        }
        triggers.push(
          ScrollTrigger.create({
            trigger: item,
            start: 'top 68%',
            onEnter: () => item.classList.add('is-on'),
            onLeaveBack: () => item.classList.remove('is-on'),
          })
        );
        if (item.getBoundingClientRect().top < window.innerHeight * 0.72) {
          item.classList.add('is-on');
        }
      });
    }

    if (footerBig && !prefersReduced) {
      const footerEl = footerBig.closest('.site-footer');
      tweens.push(
        gsap.fromTo(
          footerBig,
          { yPercent: 28, opacity: 0.4 },
          {
            yPercent: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: footerEl ?? footerBig,
              start: 'top bottom',
              end: 'bottom bottom+=12',
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          }
        )
      );
    }

    return () => {
      triggers.forEach((st) => st.kill());
      tweens.forEach((t) => {
        t.scrollTrigger?.kill();
        t.kill();
      });
    };
  }, []);

  useEffect(() => {
    if (submitState === 'success') {
      successHeadingRef.current?.focus({ preventScroll: true });
    }
  }, [submitState]);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Portfolio] ${scope} — ${name.trim() || 'New Inquiry'}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${scope}\n\n${message.trim()}`
    );
    return `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitState === 'submitting') return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your name (at least 2 characters).');
      setSubmitState('error');
      return;
    }

    if (trimmedMessage.length < 5) {
      setErrorMessage('Please write a short message (at least 5 characters).');
      setSubmitState('error');
      return;
    }

    setSubmitState('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          scope,
          message: trimmedMessage,
          website,
          startedAt: formStartedAtRef.current,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || data?.ok === false) {
        setErrorMessage(
          data?.error || 'Could not send your message right now. Please try again or email me directly.'
        );
        setSubmitState('error');
        return;
      }

      const firstName = trimmedName.split(/\s+/)[0] || trimmedName;
      setSubmitted({ firstName, email: trimmedEmail, scope });
      setName('');
      setEmail('');
      setScope(INQUIRY_SCOPES[0]);
      setMessage('');
      setWebsite('');
      formStartedAtRef.current = Date.now();
      setSubmitState('success');
    } catch {
      setErrorMessage('Network error while sending your message. Please try again or email me directly.');
      setSubmitState('error');
    }
  };

  const handleResetForm = () => {
    setSubmitted(null);
    setErrorMessage('');
    formStartedAtRef.current = Date.now();
    setSubmitState('idle');
  };

  const isSubmitting = submitState === 'submitting';

  return (
    <>
      <section
        id="experience"
        className="section section-border"
        data-shape="experience"
        aria-labelledby="journey-heading"
      >
        <div className="container">
          <div className="section-head reveal-block">
            <div className="chapter-meta">
              <span className="chapter-num">05</span>
              <span className="meta-pill glass-pill">Journey</span>
            </div>
            <div className="section-head-row">
              <h2 id="journey-heading" className="section-title">
                Experience
              </h2>
              <p className="section-sub">
                From open-source R&amp;D and a web internship to co-founding Zoodlego.
              </p>
            </div>
          </div>

          <div className="journey-layout">
            <div ref={timelineRef} className="timeline">
              <div className="tl-line" aria-hidden="true">
                <i id="timeline-fill" />
              </div>

              {EXPERIENCE.map((item) => (
                <article className="tl-item glass-card" key={`${item.role}-${item.company}`}>
                  <div className="tl-meta">
                    <span>{item.period}</span>
                    <span>{item.location}</span>
                  </div>
                  <h3>{item.role}</h3>
                  <div className="tl-company">
                    {item.company} · {item.employmentType}
                  </div>
                  <p className="tl-desc">{item.description}</p>
                  <ul className="tl-bullets">
                    {item.achievements.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="side-panels">
              <div className="panel-card glass-card reveal-block">
                <h3>Education</h3>
                <div className="edu-list">
                  {EDUCATION.map((ed) => (
                    <div className="edu-item hairline-row" key={ed.abbreviation}>
                      <div className="hairline-inner">
                        <div className="edu-top">
                          <strong>{ed.degree}</strong>
                          <span>{ed.period}</span>
                        </div>
                        <div className="edu-inst">{ed.institution}</div>
                        <div className="edu-score">{ed.score}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="panel-card glass-card reveal-block">
                <h3>Certifications</h3>
                <div className="cert-list">
                  {CERTIFICATIONS.map((c) => (
                    <div className="cert-item hairline-row" key={c.id}>
                      <div className="hairline-inner">
                        <div className="edu-top">
                          <strong>{c.title}</strong>
                          <span>{c.date ?? c.category}</span>
                        </div>
                        <div className="edu-inst">{c.issuer}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="panel-card resume-card glass-card reveal-block" data-tilt="soft">
                <h3>Resume</h3>

                <div className="resume-body">
                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resume-preview-frame"
                    data-cursor="Open"
                  >
                    <span className="sr-only">Open resume PDF in a new tab: Akshaysinh Rajput Resume</span>
                    <img
                      src="/assets/images/resume-preview.webp"
                      alt="Akshaysinh Rajput resume preview"
                      width={1199}
                      height={1696}
                      loading="lazy"
                      decoding="async"
                      className="resume-preview-img"
                    />
                  </a>

                  <div className="resume-actions">
                    <a
                      href={PROFILE.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm magnetic"
                      data-magnetic="subtle"
                    >
                      <span className="mag-inner">
                        <FileText size={14} strokeWidth={2} aria-hidden="true" />
                        <ScrambleText text="View" />
                        <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                      </span>
                    </a>
                    <a
                      href={PROFILE.resumeUrl}
                      download="Akshaysinh-Rajput-Resume.pdf"
                      className="btn btn-secondary btn-sm glass-pill magnetic"
                      data-magnetic="subtle"
                    >
                      <span className="mag-inner">
                        <Download size={14} strokeWidth={2} aria-hidden="true" />
                        <ScrambleText text="Download" />
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="section section-border"
        data-shape="contact"
        aria-labelledby="contact-heading"
      >
        <div className="container">
          <div className="contact-grid">
            <div className="reveal-block">
              <div className="chapter-meta" style={{ marginBottom: 16 }}>
                <span className="chapter-num">06</span>
                <span className="meta-pill glass-pill">Contact</span>
              </div>

              <h2 id="contact-heading" className="contact-headline">
                Let’s build something worth shipping.
              </h2>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', margin: '22px 0 28px' }}>
                <button
                  type="button"
                  className="email-copy-btn glass-pill"
                  data-cursor="Copy"
                  onClick={onCopyEmail}
                >
                  {emailCopied ? (
                    <Check
                      size={17}
                      strokeWidth={2.2}
                      style={{ color: 'var(--accent-ai)' }}
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy size={17} strokeWidth={1.8} aria-hidden="true" />
                  )}
                  <span>
                    {PROFILE.contact.email}
                    <span className="sr-only"> — copy email address</span>
                  </span>
                </button>

                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm glass-pill magnetic"
                  data-magnetic="subtle"
                >
                  <span className="mag-inner">
                    <FileText size={15} strokeWidth={1.9} aria-hidden="true" />
                    Resume PDF
                  </span>
                </a>
              </div>

              <div className="social-links">
                {PROFILE.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-card glass-card"
                    data-cursor="Open"
                  >
                    <div>
                      <strong>
                        <ScrambleText text={s.label} />
                      </strong>
                      <span>{s.handle}</span>
                    </div>
                    <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div
              className="composer-card glass-card reveal-block"
              data-cursor={submitState === 'success' ? undefined : 'Write'}
              data-tilt="soft"
            >
              {submitState === 'success' && submitted ? (
                <div className="composer-success" role="status" aria-live="polite">
                  <div className="composer-success-icon" aria-hidden="true">
                    <CheckCircle2 size={30} strokeWidth={1.9} />
                  </div>
                  <h3 ref={successHeadingRef} tabIndex={-1}>
                    Thank you for contacting me, {submitted.firstName}!
                  </h3>
                  <p className="composer-success-text">
                    Your note about <strong>{submitted.scope}</strong> has been sent. I’ll connect
                    with you shortly at <strong>{submitted.email}</strong>.
                  </p>
                  <p className="composer-note">Usually replies within 24 hours.</p>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm glass-pill magnetic"
                    data-magnetic="subtle"
                    onClick={handleResetForm}
                  >
                    <span className="mag-inner">Send another message</span>
                  </button>
                </div>
              ) : (
                <form
                  className="composer-form"
                  onSubmit={(e) => void handleSubmitInquiry(e)}
                  aria-label="Send an email inquiry"
                >
                  <h3>Send a note</h3>

                  <div className="composer-honeypot" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      minLength={2}
                      maxLength={100}
                      disabled={isSubmitting}
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={254}
                      disabled={isSubmitting}
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="field">
                    <span id="scope-label" className="field-label-span">
                      Topic
                    </span>
                    <div className="chip-group" role="group" aria-labelledby="scope-label">
                      {INQUIRY_SCOPES.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          disabled={isSubmitting}
                          className={`chip-radio${scope === opt ? ' is-active' : ''}`}
                          aria-pressed={scope === opt}
                          onClick={() => setScope(opt)}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      minLength={5}
                      maxLength={4000}
                      disabled={isSubmitting}
                      placeholder="Tell me about the project or role..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary magnetic"
                    style={{ width: '100%' }}
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                  >
                    <span className="mag-inner">
                      {isSubmitting ? (
                        <>
                          <Loader2
                            size={16}
                            strokeWidth={2}
                            className="composer-spinner"
                            aria-hidden="true"
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send size={15} strokeWidth={2} aria-hidden="true" />
                        </>
                      )}
                    </span>
                  </button>

                  {submitState === 'error' && errorMessage && (
                    <div className="composer-error" role="alert">
                      <p>{errorMessage}</p>
                      <a href={buildMailtoHref()} className="composer-fallback-link">
                        Open in email app instead
                        <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <svg
            ref={footerBigRef}
            viewBox="0 0 1200 175"
            className="footer-watermark-svg footer-big"
            aria-hidden="true"
            role="presentation"
          >
            <text
              x="600"
              y="148"
              textAnchor="middle"
              fontSize="168"
              textLength="1160"
              lengthAdjust="spacingAndGlyphs"
            >
              AKSHAYSINH
            </text>
          </svg>

          <div className="footer-bar">
            <span>© 2026 {PROFILE.displayName}</span>
            <div className="footer-links">
              <a href={PROFILE.mapsUrl} target="_blank" rel="noopener noreferrer">
                <ScrambleText text={PROFILE.locationShort} />
              </a>
              <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer">
                <ScrambleText text="Resume" />
              </a>
              <a href="/llms.txt" target="_blank" rel="noopener noreferrer">
                <ScrambleText text="llms.txt" />
              </a>
            </div>
            <button
              type="button"
              className="footer-top-btn"
              onClick={() => onNavigate('home')}
            >
              <ScrambleText text="Back to top" />
              <ArrowUp size={14} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
