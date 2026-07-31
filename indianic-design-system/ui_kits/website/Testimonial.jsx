/* global React */
const { useState } = React;

const QUOTES = [
  {
    quote: "They shipped our marketplace in eight weeks. We've moved $1.2M through it since, and the model still surprises us with what it catches.",
    name: "Kathleen Romero",
    role: "VP Product · Smithfield",
    img: "../../assets/client-kathleen.webp",
  },
  {
    quote: "The team works like a deeply-embedded extension of ours — they shape the brief as much as they ship the code.",
    name: "Kevin Patel",
    role: "Founder · Rimac Studio",
    img: "../../assets/client-kevin.webp",
  },
  {
    quote: "What used to take our analysts 3 days now takes 12 minutes. IndiaNIC's agents pick up the boring 80% so the team can think.",
    name: "Nick Andersen",
    role: "Director of Ops · NDTV Digital",
    img: "../../assets/client-nick.webp",
  },
];

function Testimonial() {
  const [idx, setIdx] = useState(0);
  const q = QUOTES[idx];
  return (
    <section className="section">
      <div className="container">
        <div className="kicker" style={{ textAlign: 'center', marginBottom: 16 }}>— WHAT CLIENTS SAY</div>
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 48, fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
          They came for software. <br/>
          <span className="serif-i" style={{ fontWeight: 400 }}>They stayed for the partnership.</span>
        </h2>
        <article className="testimonial">
          <div className="quote">&ldquo;{q.quote}&rdquo;</div>
          <div className="attr">
            <img src={q.img} alt={q.name}/>
            <div>
              <div className="name">{q.name}</div>
              <div className="role">{q.role}</div>
            </div>
          </div>
        </article>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 32 }}>
          {QUOTES.map((_, i) => (
            <button key={i}
              onClick={() => setIdx(i)}
              style={{
                width: i === idx ? 24 : 8,
                height: 8,
                borderRadius: 4,
                border: 0,
                background: i === idx ? 'var(--flame)' : 'rgba(255,255,255,0.2)',
                transition: 'all .3s ease',
                cursor: 'pointer',
              }}
              aria-label={`Quote ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

window.Testimonial = Testimonial;

// ─────────────────────────────────────────────────────────────

const FAQS = [
  { q: "How do you secure data while training AI models?", a: "We treat data with the same rigor as the production code that ships against it. Training data is scoped to a project-isolated VPC, encrypted at rest with KMS, and never leaves the environment you authorize. PII fields are redacted at ingest; we keep a versioned audit log of every transformation." },
  { q: "Can we start with a rapid POC before full engagement?", a: "Yes — most engagements begin with a 2–7 day Rapid POC where we ship a working prototype against your data and KPIs. You get a clickable demo and a written assessment before committing to a phase 2 build." },
  { q: "What's your team structure for a typical engagement?", a: "A dedicated team — typically a tech lead, 2–4 engineers, an ML specialist where the project calls for one, a designer, and a delivery manager. They work to your time zone and your cadence." },
  { q: "Do you sign IP & confidentiality agreements upfront?", a: "Always. Every engagement starts with a mutual NDA. IP assignment is in your favor by default — code, models, weights, and data belong to you the moment they're written." },
  { q: "How do you measure success on an AI project?", a: "We instrument the model and the surrounding product. Success is defined as the business metric the project was greenlit against — never just precision/recall. Our retention rate (95%) suggests we get this right more often than not." },
];

function FAQ() {
  const [open, setOpen] = useState(1); // second one open by default to show state
  return (
    <section className="section" id="faq">
      <div className="container">
        <div className="kicker">— FAQ</div>
        <h2 className="section-title" style={{ marginTop: 16, marginBottom: 48 }}>
          Questions we keep getting.<br/>
          <span className="serif-i" style={{ fontWeight: 400 }}>Honest answers.</span>
        </h2>
        <div className="faq-list">
          {FAQS.map((f, i) => (
            <React.Fragment key={f.q}>
              <div className={`faq-row ${open === i ? 'open' : ''}`} onClick={() => setOpen(open === i ? -1 : i)}>
                <div className="q">{f.q}</div>
                <span className="plus">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M5 12h14"/>
                  </svg>
                </span>
              </div>
              {open === i && <div className="faq-answer">{f.a}</div>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

window.FAQ = FAQ;
