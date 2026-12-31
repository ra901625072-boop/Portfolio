import { ArrowDownRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { HeroNameWave } from './HeroNameWave';
import { ScrambleText } from './ScrambleText';

interface HeroProps {
  onNavigate: (id: string) => void;
}

const SUB_LEAD_WORDS =
  'Full-stack engineer, AI systems builder, and Unity/C# game developer. Co-founder of Zoodlego and creator of Any Code.'.split(
    ' '
  );

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section
      id="home"
      className="hero"
      data-shape="hero"
      aria-label="Introduction"
    >
      <div className="container hero-inner">
        <div className="hero-center">
          <div className="availability-pill glass-pill">
            <span className="status-badge">
              <span className="status-pulse" aria-hidden="true" />
              Open
            </span>
            <span>{PROFILE.availability}</span>
          </div>

          <HeroNameWave firstName="Akshaysinh" lastName="Rajput" />

          <p className="hero-sub">
            {SUB_LEAD_WORDS.map((word, idx) => {
              const isBold = idx < 9;
              return (
                <span className="hero-sub-mask" key={`${word}-${idx}`}>
                  <span className={isBold ? 'hero-sub-word is-strong' : 'hero-sub-word'}>
                    {word}
                    {idx < SUB_LEAD_WORDS.length - 1 ? '\u00A0' : ''}
                  </span>
                </span>
              );
            })}
          </p>

          <div className="hero-ctas hero-ctas-beat">
            <a
              href="#work"
              className="btn btn-primary magnetic"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('work');
              }}
            >
              <span className="mag-inner">
                <ScrambleText text="Explore work" />
                <ArrowDownRight size={17} strokeWidth={2} aria-hidden="true" />
              </span>
            </a>
            <a
              href="#contact"
              className="btn btn-secondary glass-pill magnetic"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
            >
              <span className="mag-inner">
                <ScrambleText text="Get in touch" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
