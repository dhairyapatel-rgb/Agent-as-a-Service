/* global React */

const COMPANY = ["About Us", "Careers", "How to Engage", "Testimonials", "FAQs", "Blog", "Policies & IPP", "Sitemap"];

const SERVICES = [
  {
    cat: "APP DEVELOPMENT",
    links: ["Web Development", "Mobile App Dev", "UI/UX Design"],
  },
  {
    cat: "ENTERPRISE & SCALE",
    links: ["Enterprise Apps", "Digital Commerce", "IoT Solutions"],
  },
  {
    cat: "CLOUD & QUALITY",
    links: ["DevOps & Cloud", "QA & Testing", "Digital Marketing"],
  },
];

const AI_SOLUTIONS = [
  {
    cat: "CORE AI",
    links: ["AI Agents", "Generative AI", "NLP Solutions", "Computer Vision", "Machine Learning", "Data Science"],
  },
  {
    cat: "STRATEGY & OPS",
    links: ["Custom AI Services", "AI Tech Stack", "AI Operations", "Business Transformation", "AI Overview", "Model Expertise"],
  },
];

const SOCIALS = [
  { label: "LinkedIn", file: "linkedin" },
  { label: "Instagram", file: "instagram" },
  { label: "YouTube", file: "youtube" },
  { label: "X", file: "x" },
  { label: "Facebook", file: "facebook" },
  { label: "Dribbble", file: "dribble" },
  { label: "Medium", file: "medium" },
  { label: "Blog", file: "blog" },
];

function Footer() {
  return (
    <footer className="site-footer" id="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="../../assets/logo-on-dark.svg" alt="IndiaNIC"/>
            <p>Transforming businesses with AI-powered solutions. Since 1998.</p>
            <ul className="socials">
              {SOCIALS.map((s) => (
                <li key={s.label}><a href="#" aria-label={s.label} onClick={(e) => e.preventDefault()}>
                  <img src={`../../assets/social/${s.file}.svg`} alt=""/>
                </a></li>
              ))}
            </ul>
            <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, maxWidth: 340 }}>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>GET FREE ESTIMATION</div>
                <a className="link-underline" style={{ color: 'rgba(255,255,255,0.8)' }} href="mailto:hello@indianic.com">hello@indianic.com</a>
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'rgba(255,255,255,0.4)', marginBottom: 4 }}>APPLY FOR JOB</div>
                <a className="link-underline" style={{ color: 'rgba(255,255,255,0.8)' }} href="mailto:hr@indianic.com">hr@indianic.com</a>
              </div>
            </div>
          </div>

          <div className="footer-col">
            <h4>COMPANY</h4>
            <ul>
              {COMPANY.map((l) => <li key={l}><a href="#" onClick={(e) => e.preventDefault()}>{l}</a></li>)}
            </ul>
          </div>

          <div className="footer-col">
            <h4>SERVICES</h4>
            {SERVICES.map((g) => (
              <div key={g.cat}>
                <h5>{g.cat}</h5>
                <ul>
                  {g.links.map((l) => <li key={l}><a href="#" onClick={(e) => e.preventDefault()}>{l}</a></li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="footer-col">
            <h4>AI SOLUTIONS</h4>
            {AI_SOLUTIONS.map((g) => (
              <div key={g.cat}>
                <h5>{g.cat}</h5>
                <ul>
                  {g.links.map((l) => <li key={l}><a href="#" onClick={(e) => e.preventDefault()}>{l}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-meta">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
            <span>© 2026 INDIANIC INFOTECH LIMITED · ALL RIGHTS RESERVED</span>
            <span style={{ color: 'rgba(255,255,255,0.25)' }}>·</span>
            <a href="#" onClick={(e) => e.preventDefault()} style={{ color: 'inherit' }}>TERMS &amp; POLICIES</a>
          </div>
          <div>DMCA</div>
        </div>
      </div>
    </footer>
  );
}

window.Footer = Footer;
