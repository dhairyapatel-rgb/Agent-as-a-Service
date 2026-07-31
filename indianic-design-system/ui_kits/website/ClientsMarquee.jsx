/* global React */
const { useEffect, useRef } = React;

const BRANDS = ['tata','oracle','vodafone','ndtv','kotak','rimac','unsw','yahoo','cambridge','smithfield','vfsglobal','sanchobbdo'];

function ClientsMarquee() {
  // Duplicate so the marquee can loop seamlessly
  const items = [...BRANDS, ...BRANDS];
  return (
    <section className="clients-marquee">
      <div className="clients-track">
        {items.map((b, i) => (
          <img key={`${b}-${i}`} src={`../../assets/brands/${b}.svg`} alt={b}/>
        ))}
      </div>
    </section>
  );
}

window.ClientsMarquee = ClientsMarquee;

// ──────────────────────────────────────────────────────────────

const STATS = [
  { n: "3,000+", l: "Satisfied Clients", s: "Across 92+ countries" },
  { n: "8,000+", l: "Projects Delivered", s: "100% delivery success" },
  { n: "500+", l: "Experts Under One Roof", s: "Engineers, strategists and business thinkers" },
  { n: "92+", l: "Countries Served", s: "Four continents, one partner" },
  { n: "27", l: "Years of Experience", s: "Since 1998 — and counting" },
  { n: "95%", l: "Client Retention", s: "Most clients stay, iterate, scale" },
];

function Stats() {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          observer.unobserve(e.target);
        }
      }),
      { threshold: 0.12 }
    );
    ref.current?.querySelectorAll('.stat-row').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" id="impact" ref={ref}>
      <div className="container">
        <div className="stats-grid">
          <div className="stats-left">
            <div className="kicker">— IMPACT</div>
            <h2 className="section-title" style={{ marginTop: 16 }}>
              Built for outcomes.<br/>
              <span className="serif-i" style={{ letterSpacing: '-.01em', fontWeight: 400 }}>Proven at scale.</span>
            </h2>
            <p>
              Businesses we partner with see an average <span style={{ color: 'var(--flame)' }}>90% revenue increase</span> in their first year with us.
            </p>
          </div>
          <div className="stats-right">
            {STATS.map((s) => (
              <div key={s.l} className="stat-row">
                <div>
                  <div className="n">{s.n}</div>
                  <div className="l">{s.l.toUpperCase()}</div>
                </div>
                <div className="s">{s.s}</div>
                <div className="line"/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

window.Stats = Stats;
