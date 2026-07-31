/* global React */
const { useState, useEffect, useRef } = React;

const WORDS = ["web apps.", "mobile apps.", "AI agents.", "enterprise platforms."];
const LONGEST = WORDS.reduce((a, b) => (b.length > a.length ? b : a), "");

function Typewriter() {
  const [text, setText] = useState("");
  const idxRef = useRef(0);
  const charRef = useRef(0);
  const dirRef = useRef(1);

  useEffect(() => {
    let timer;
    function step() {
      const word = WORDS[idxRef.current];
      charRef.current += dirRef.current;
      setText(word.slice(0, charRef.current));
      if (charRef.current > word.length) {
        dirRef.current = -1;
        timer = setTimeout(step, 1400);
        return;
      }
      if (charRef.current < 0) {
        dirRef.current = 1;
        idxRef.current = (idxRef.current + 1) % WORDS.length;
        timer = setTimeout(step, 200);
        return;
      }
      timer = setTimeout(step, dirRef.current > 0 ? 75 : 40);
    }
    step();
    return () => clearTimeout(timer);
  }, []);

  return (
    <span className="hero-typewriter">
      <span className="ghost">{LONGEST}</span>
      <span className="live">{text}<span className="caret"/></span>
    </span>
  );
}

function HeroParticles() {
  return (
    <div className="particles">
      {window.UI.FLAME_PARTICLES.map((p, i) => (
        <span key={i} style={{
          left: `${p.left}%`,
          top: `${p.top}%`,
          animationDelay: `${p.delay}s`,
          animationDuration: `${p.duration}s`,
        }}/>
      ))}
    </div>
  );
}

function Hero() {
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.querySelectorAll('.reveal, .line-reveal').forEach((el) => {
      setTimeout(() => el.classList.add('in'), 50);
    });
  }, []);

  return (
    <section ref={ref} id="hero" className="hero noise">
      <div className="mesh"/>
      <div className="glow"/>
      <HeroParticles/>
      <div className="container hero-inner">
        <div className="hero-eyebrow reveal">
          <span className="bar"/>
          <span>EST. 1998 · 500+ EXPERTS · 4 CONTINENTS</span>
        </div>
        <h1 className="hero-title">
          <span className="line-reveal"><span>Ideas into</span></span>
          <span className="line-reveal"><span className="shimmer-accent">AI-powered</span></span>
          <span className="line-reveal"><span>businesses.</span></span>
        </h1>
        <p className="hero-lede reveal">
          The software partner to <em>3,000+ enterprises</em> across <em>92+ countries</em> and every industry — since 1998. Today we ship <Typewriter/>
        </p>
        <div className="hero-cta reveal">
          <button className="btn-flame">Get a Free AI Consultation <span>→</span></button>
          <a className="link-underline" href="#" onClick={(e) => e.preventDefault()}>View our work</a>
        </div>
        <div className="scroll-hint">
          <span>SCROLL TO EXPLORE</span>
          <svg width="14" height="18" viewBox="0 0 24 28" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2v22m0 0l-6-6m6 6l6-6"/>
          </svg>
        </div>
      </div>
    </section>
  );
}

window.Hero = Hero;
