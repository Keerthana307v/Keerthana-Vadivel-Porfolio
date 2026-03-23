import { useScrollReveal } from "@/hooks/useScrollReveal";

const skills = [
  {
    name: "Figma",
    desc: "UI/UX Design & Prototyping",
    glowColor: "rgba(162, 89, 255, 0.4)",
    logo: (
      <svg width="48" height="48" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
        <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
        <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
        <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
        <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
      </svg>
    ),
  },
  {
    name: "FigJam",
    desc: "Collaborative Ideation",
    glowColor: "rgba(120, 200, 80, 0.4)",
    logo: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="48" rx="12" fill="#9747FF"/>
        <path d="M24 14L28.944 19.5H19.056L24 14Z" fill="#FFC700"/>
        <circle cx="24" cy="28" r="7" fill="#0ACF83"/>
        <circle cx="33" cy="20" r="4" fill="#FF7262"/>
        <circle cx="15" cy="20" r="4" fill="#1ABCFE"/>
      </svg>
    ),
  },
  {
    name: "Wix Studio",
    desc: "Website Design & Dev",
    glowColor: "rgba(0, 132, 255, 0.4)",
    logo: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 14L10.5 34L17 18L23.5 34L30 14" stroke="#FBCE2C" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M32 14V34" stroke="#FBCE2C" strokeWidth="3.5" strokeLinecap="round"/>
        <path d="M36 14L41 24L46 14" stroke="#FBCE2C" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M36 34L41 24L46 34" stroke="#FBCE2C" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: "Canva",
    desc: "Visual Content Creation",
    glowColor: "rgba(0, 196, 204, 0.4)",
    logo: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="20" fill="#7D2AE8"/>
        <circle cx="24" cy="24" r="12" fill="#00C4CC"/>
        <circle cx="24" cy="24" r="5" fill="white"/>
      </svg>
    ),
  },
  {
    name: "Lovable",
    desc: "AI-Powered App Building",
    glowColor: "rgba(180, 80, 255, 0.4)",
    logo: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="lovable-grad" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#9b87f5"/>
            <stop offset="1" stopColor="#D946EF"/>
          </linearGradient>
        </defs>
        <path d="M24 42S6 30 6 18a10 10 0 0118-6 10 10 0 0118 6c0 12-18 24-18 24z" fill="url(#lovable-grad)"/>
      </svg>
    ),
  },
  {
    name: "Visily",
    desc: "Wireframing & Mockups",
    glowColor: "rgba(100, 130, 255, 0.4)",
    logo: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="8" width="40" height="32" rx="4" fill="#4F46E5"/>
        <path d="M14 28L20 20L26 26L34 16" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="14" cy="28" r="2" fill="white"/>
        <circle cx="34" cy="16" r="2" fill="white"/>
      </svg>
    ),
  },
  {
    name: "Gemini AI Studio",
    desc: "AI-Assisted Design",
    glowColor: "rgba(160, 100, 255, 0.4)",
    logo: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gemini-grad" x1="10" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4285F4"/>
            <stop offset="0.5" stopColor="#9B72CB"/>
            <stop offset="1" stopColor="#D96570"/>
          </linearGradient>
        </defs>
        <path d="M24 4C24 4 30 16 36 24C30 32 24 44 24 44C24 44 18 32 12 24C18 16 24 4 24 4Z" fill="url(#gemini-grad)"/>
      </svg>
    ),
  },
  {
    name: "Responsive UI",
    desc: "Mobile-First Design",
    glowColor: "rgba(139, 92, 246, 0.4)",
    logo: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="8" width="28" height="20" rx="2" stroke="#818CF8" strokeWidth="2.5" fill="none"/>
        <rect x="34" y="12" width="12" height="24" rx="2" stroke="#C084FC" strokeWidth="2.5" fill="none"/>
        <line x1="16" y1="28" x2="16" y2="36" stroke="#818CF8" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="10" y1="36" x2="22" y2="36" stroke="#818CF8" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="40" cy="32" r="1.5" fill="#C084FC"/>
      </svg>
    ),
  },
];

const SkillsSection = () => {
  const sectionRef = useScrollReveal();

  return (
    <section id="skills" className="section-padding section-glow" style={{ background: "#0B0B0F" }} ref={sectionRef}>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 reveal">
          <p className="text-sm font-semibold tracking-widest uppercase glow-text mb-3">Skills</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            My <span className="glow-text">Skill Set</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, i) => (
            <div
              key={skill.name}
              className="reveal skill-card glass-card p-6 text-center cursor-default group"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div
                className="flex items-center justify-center mb-4 mx-auto w-16 h-16 rounded-xl bg-white/[0.04] transition-all duration-300 group-hover:scale-110"
                style={{
                  // @ts-ignore
                  '--glow': skill.glowColor,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 0 24px ${skill.glowColor}`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                }}
              >
                {skill.logo}
              </div>
              <h3 className="font-bold text-white mb-1">{skill.name}</h3>
              <p className="text-xs text-white/40">{skill.desc}</p>
            </div>
          ))}
        </div>

        <div className="reveal" style={{ transitionDelay: "0.5s" }}>
          <p className="text-center text-white/40 mt-12 max-w-2xl mx-auto">
            I blend creative thinking with strategic design to craft experiences that both delight users and solve real problems.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
