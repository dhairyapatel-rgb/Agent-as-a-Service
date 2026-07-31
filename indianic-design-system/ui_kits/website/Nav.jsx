/* global React */

const { useState, useEffect } = React;

const ABOUT_ITEMS = [
  { name: "Team", desc: "Ready to go an extra mile to deliver great software solutions." },
  { name: "How We Work", desc: "Get to know how you can work with us." },
  { name: "Contact", desc: "Discuss your idea with our technology experts." },
  { name: "Careers", desc: "Explore current openings and join the team." },
];

const FOCUS_ITEMS = [
  { name: "Enterprise Applications", desc: "Robust, scalable enterprise systems." },
  { name: "Artificial Intelligence", desc: "AI-led innovation and automation." },
  { name: "Digital Commerce", desc: "High-performing commerce experiences." },
  { name: "Technology Integration", desc: "Cohesive IT across your stack." },
  { name: "Business Automation", desc: "Streamline operations with custom automation." },
  { name: "BI & Analytics", desc: "Advanced BI with analytics-first development." },
];

const SERVICE_ITEMS = [
  { name: "Web Development", desc: "Modern, dynamic web applications." },
  { name: "Mobile Apps", desc: "High-performing iOS, Android, cross-platform." },
  { name: "AI / ML", desc: "AI-led solutions, deeply domain-tuned." },
  { name: "UI/UX Consultancy", desc: "Intuitive, user-centric design." },
  { name: "DevOps", desc: "CI/CD, infrastructure, observability." },
  { name: "QA", desc: "Automated and manual quality engineering." },
];

const AI_ITEMS = [
  "Custom AI Services", "NLP Solutions", "Computer Vision",
  "Generative AI", "Data Science & Analytics", "AI Tech Stack",
  "AI Agents", "AI Operations", "Machine Learning",
];

const INDUSTRY_ITEMS = [
  "Healthcare","Legal","Logistics","Finance","Education","Social Media",
  "Media & OTT","Insurance","Travel","Retail","Manufacturing","Construction",
];

const { IconUsers, IconWorkflow, IconPhone, IconBriefcase } = window.UI;

function IconTile({ children }) { return <span className="icon-tile">{children}</span>; }

function MenuItem({ name, desc, IconC }) {
  return (
    <a className="menu-item" onClick={(e) => e.preventDefault()} href="#">
      <IconTile><IconC size={20}/></IconTile>
      <div>
        <div className="ttl">{name}</div>
        {desc && <div className="dsc">{desc}</div>}
      </div>
    </a>
  );
}

function FeatureCard({ kicker, title, body, tone = "flame" }) {
  return (
    <a className={`feature-card tone-${tone}`} onClick={(e) => e.preventDefault()} href="#">
      <div className="feat-art" style={{
        background: tone === 'flame' ? 'radial-gradient(140% 100% at 80% 20%, rgba(255,107,26,0.32), transparent 60%)' :
                    tone === 'violet' ? 'radial-gradient(140% 100% at 80% 20%, rgba(124,58,237,0.32), transparent 60%)' :
                    'radial-gradient(140% 100% at 80% 20%, rgba(45,212,191,0.28), transparent 60%)'
      }} />
      <div className="feat-scrim"/>
      <div className="feat-content">
        {kicker && <div className="feat-kicker">{kicker}</div>}
        <div className="feat-title">{title}</div>
        {body && <div className="feat-body">{body}</div>}
      </div>
    </a>
  );
}

function MegaAbout() {
  return (
    <div className="mega" style={{ width: 720 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
          <MenuItem name="Team" desc="Ready to go an extra mile to deliver great software solutions." IconC={IconUsers}/>
          <MenuItem name="How We Work" desc="Get to know how you can work with us." IconC={IconWorkflow}/>
          <MenuItem name="Contact" desc="Discuss your idea with our technology experts." IconC={IconPhone}/>
          <MenuItem name="Careers" desc="Explore current openings and join the team." IconC={IconBriefcase}/>
        </div>
        <FeatureCard kicker="Insights" title="About IndiaNIC" body="Stories that drive smarter innovation since 1998." tone="violet"/>
      </div>
    </div>
  );
}

function MegaFocus() {
  return (
    <div className="mega" style={{ width: 840 }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'stretch' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, flex: 1 }}>
          {FOCUS_ITEMS.map((it) => <MenuItem key={it.name} {...it} IconC={IconWorkflow}/>)}
        </div>
        <div style={{ flexShrink: 0, width: 230 }}>
          <FeatureCard kicker="27 YEARS OF" title="Consistency" body="Delivering excellence across the globe." tone="teal"/>
        </div>
      </div>
    </div>
  );
}

function MegaServices() {
  return (
    <div className="mega" style={{ width: 840 }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'stretch' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, flex: 1 }}>
          {SERVICE_ITEMS.map((it) => <MenuItem key={it.name} {...it} IconC={IconWorkflow}/>)}
        </div>
        <div style={{ flexShrink: 0, width: 230 }}>
          <FeatureCard kicker="SHIP FASTER" title="Rapid POC" body="Validate your idea with a working prototype in weeks." tone="flame"/>
        </div>
      </div>
    </div>
  );
}

function MegaAI() {
  return (
    <div className="mega" style={{ width: 900 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4 }}>
          {AI_ITEMS.map((name) => (
            <a key={name} className="menu-item" onClick={(e) => e.preventDefault()} href="#">
              <IconTile><IconWorkflow size={16}/></IconTile>
              <div className="ttl" style={{ fontSize: 13.5 }}>{name}</div>
            </a>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <FeatureCard kicker="GENAI" title="What are Agents?" body="Automate with AI-native agents." tone="violet"/>
          <FeatureCard kicker="FOUNDATIONS" title="About AI Models" body="Production-grade model ops." tone="teal"/>
        </div>
      </div>
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [pill, setPill] = useState(false);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setPill(y > 200);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const items = [
    { id: 'about', label: 'About', mega: <MegaAbout/> },
    { id: 'focus', label: 'Focus', mega: <MegaFocus/> },
    { id: 'ai', label: 'AI', mega: <MegaAI/>, dot: true },
    { id: 'industries', label: 'Industries' },
    { id: 'services', label: 'Services', mega: <MegaServices/> },
    { id: 'methodology', label: 'Methodology' },
    { id: 'work', label: 'Work' },
    { id: 'blog', label: 'Blog' },
  ];

  return (
    <>
      <div className="mega-backdrop" data-open={hovered !== null}/>
      <nav className="topnav-root" data-scrolled={scrolled} data-pill={pill}>
        <div className="topnav-inner">
          <a className="topnav-logo" href="#">
            <span className="logo-full">
              <img src="../../assets/logo-on-dark.svg" alt="IndiaNIC"/>
            </span>
            <span className="logo-symbol">
              <img src="../../assets/symbol-on-dark.svg" alt="IndiaNIC"/>
            </span>
          </a>

          <div className="nav-items">
            {items.map((it) => (
              <div key={it.id} className="nav-item"
                onMouseEnter={() => setHovered(it.id)}
                onMouseLeave={() => setHovered(null)}>
                <a className="nav-root" onClick={(e) => e.preventDefault()} href="#">
                  {it.label}{it.dot && <span className="nav-ai-dot"/>}
                </a>
                {it.mega}
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <a className="btn-flame sm" onClick={(e) => e.preventDefault()} href="#">
              Contact <span style={{ fontSize: 11 }}>↗</span>
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}

window.Nav = Nav;
