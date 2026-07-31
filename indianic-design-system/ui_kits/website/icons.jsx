/* global React */

// Tiny lucide-style icons inline (stroke 1.6)
const Icon = ({ d, ...p }) => (
  <svg width={p.size || 22} height={p.size || 22} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
    {d}
  </svg>
);
const IconUsers = (p) => <Icon {...p} d={<><circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/><circle cx="17" cy="7" r="3"/></>} />;
const IconWorkflow = (p) => <Icon {...p} d={<><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/><path d="M11 7h6a2 2 0 0 1 2 2v4"/></>} />;
const IconPhone = (p) => <Icon {...p} d={<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>} />;
const IconBriefcase = (p) => <Icon {...p} d={<><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></>} />;
const IconArrow = (p) => <Icon {...p} size={14} d={<path d="M5 12h14M13 5l7 7-7 7"/>} />;

const FLAME_PARTICLES = Array.from({ length: 18 }).map((_, i) => ({
  left: (i * 37) % 100,
  top: ((i * 53) + 13) % 100,
  delay: (i * 0.4) % 4,
  duration: 6 + ((i * 1.3) % 5),
}));

window.UI = {
  Icon, IconUsers, IconWorkflow, IconPhone, IconBriefcase, IconArrow,
  FLAME_PARTICLES,
};
