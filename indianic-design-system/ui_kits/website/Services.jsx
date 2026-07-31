/* global React */

const SERVICE_CARDS = [
  { t: "AI Web Application Development", d: "Scalable, intelligent web platforms that automate workflows and surface real-time insights.", s: ["React", "Next.js", "LangChain"] },
  { t: "AI Mobile App Development", d: "iOS, Android, and cross-platform apps that adapt to user behavior with on-device intelligence.", s: ["Swift", "Kotlin", "Flutter"] },
  { t: "AI Agents at Work", d: "Autonomous AI agents that act like digital teammates — handling tasks, analyzing data, and making decisions.", s: ["Agents", "RAG", "Tool-Use"] },
  { t: "Custom AI Development Services", d: "Bespoke machine learning models for predictive analytics, NLP, and computer vision tuned to your KPIs.", s: ["PyTorch", "TensorFlow", "MLOps"] },
];

function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            AI Web and Mobile <br/>
            <span className="serif-i" style={{ fontWeight: 400 }}>Development</span> Services.
          </h2>
          <p className="section-lede">
            We&apos;re an <span style={{ color: '#fff' }}>AI software development company</span> building intelligent web and mobile applications — combining AI agents, machine learning, and automation to help businesses scale faster.
          </p>
        </div>
        <div className="services-grid">
          {SERVICE_CARDS.map((s) => (
            <article key={s.t} className="service-card">
              <div className="inner">
                <h3>{s.t}</h3>
                <p className="desc">{s.d}</p>
                <div className="chips">
                  {s.s.map((t) => <span key={t} className="chip">{t}</span>)}
                </div>
              </div>
              <a href="#" className="view link-underline" onClick={(e) => e.preventDefault()}>View More <span>→</span></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

window.Services = Services;

// ─────────────────────────────────────────────────────────

const CASES = [
  { img: '../../assets/case-study-1.webp', tag: 'Automotive · AI', title: 'AI-powered fleet diagnostics for a global automaker' },
  { img: '../../assets/case-study-2.webp', tag: 'Real Estate · Web', title: 'A search platform shipped in 8 weeks, $1.2M moved' },
  { img: '../../assets/case-study-3.webp', tag: 'Healthcare · NLP', title: 'Clinical note summarisation for 14 hospitals' },
  { img: '../../assets/innovation.webp', tag: 'Logistics · Agents', title: 'An autonomous routing agent for last-mile delivery' },
];

function CaseStudies() {
  return (
    <section className="section" id="cases">
      <div className="container">
        <div className="kicker">— CASE STUDIES</div>
        <h2 className="section-title" style={{ marginTop: 16, marginBottom: 24 }}>
          AI in the Wild — <span className="serif-i" style={{ fontWeight: 400 }}>Real Outcomes.</span>
        </h2>
        <p className="section-lede" style={{ maxWidth: '36rem', marginBottom: 48 }}>
          From automated logistics to AI-native real estate platforms, explore how we ship production-grade solutions that move the metrics across 17 industries.
        </p>
        <div className="cs-grid">
          {CASES.map((c) => (
            <a className="cs-card" key={c.title} href="#" onClick={(e) => e.preventDefault()}>
              <div className="image-wrap">
                <img src={c.img} alt=""/>
              </div>
              <div className="meta">
                <div>
                  <div className="tag">{c.tag}</div>
                  <h3>{c.title}</h3>
                </div>
                <span className="arrow">→</span>
              </div>
            </a>
          ))}
        </div>
        <div style={{ marginTop: 48, textAlign: 'right' }}>
          <a className="link-underline font-display" style={{ fontSize: 18, color: '#fff' }} href="#" onClick={(e) => e.preventDefault()}>
            View all case studies →
          </a>
        </div>
      </div>
    </section>
  );
}

window.CaseStudies = CaseStudies;
