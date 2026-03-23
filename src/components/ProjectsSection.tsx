import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useRef, useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import projectChatbot from "@/assets/project-chatbot.png";
import projectPet from "@/assets/project-pet-card.png";
import projectCallAnalyzer from "@/assets/project-call-analyzer-new.png";
import projectHrms from "@/assets/project-hrms.jpg";
import projectConstruction from "@/assets/project-fanmosey-new.png";
import projectSustainability from "@/assets/project-sustainability.jpg";

const projects = [
  {
    id: "ai-chatbot",
    title: "Blockchain Technologies Website",
    tag: "UI/UX · Product Design",
    image: projectChatbot,
    externalLink: "https://blockchaintechs.io/",
  },
  {
    id: "pet-vaccination",
    title: "VetConnect Mobile Application",
    tag: "Mobile UX · Visual Design",
    image: projectPet,
  },
  {
    id: "call-analyzer",
    title: "Sunrise Technologies Website",
    tag: "UI Design · Responsive Layout",
    image: projectCallAnalyzer,
    externalLink: "https://www.sunrisetechs.com/",
  },
  {
    id: "hrms-dashboard",
    title: "Mindtrade Mobile App & Dashboard",
    tag: "UX Strategy · Interaction Design",
    image: projectHrms,
  },
  {
    id: "construction-website",
    title: "Fanmosey Product Design",
    tag: "Product Design · Hi-Fi Wireframes",
    image: projectConstruction,
  },
  {
    id: "sustainability-web",
    title: "Sustainability Services Web",
    tag: "User Flow · UI/UX Design",
    image: projectSustainability,
  },
];

const CARD_WIDTH = 340;
const GAP = 24;

const ProjectCard = ({ project }: { project: typeof projects[0] }) => {
  const linkProps = project.externalLink
    ? { to: project.externalLink, target: "_blank" as const, rel: "noopener noreferrer" }
    : { to: `/case-study/${project.id}` };

  return (
    <Link
      {...linkProps}
      className="group block flex-shrink-0 rounded-2xl overflow-hidden border border-white/[0.06] bg-white/[0.03] backdrop-blur-md transition-all duration-400 ease-out will-change-transform hover:scale-[1.05] hover:border-[hsl(270_60%_60%/0.3)] hover:shadow-[0_0_40px_hsl(270_60%_60%/0.1),0_16px_48px_rgba(0,0,0,0.35)]"
      style={{ width: CARD_WIDTH }}
    >
      <div className="relative overflow-hidden aspect-[16/10]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F] via-[#0B0B0F]/50 to-transparent opacity-30 group-hover:opacity-80 transition-opacity duration-500" />
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out">
          <h3 className="text-sm font-bold text-white leading-snug">{project.title}</h3>
          <div className="flex items-center gap-1 mt-1.5">
            <span className="text-xs font-medium glow-text">
              {project.externalLink ? "Visit Website" : "View Case Study"}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[hsl(var(--primary))] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-[14px] font-bold text-white/90 leading-snug mb-1.5 group-hover:text-white transition-colors">
          {project.title}
        </h3>
        <span className="text-[11px] text-white/40 font-medium tracking-wide">{project.tag}</span>
      </div>
    </Link>
  );
};

const ProjectsSection = () => {
  const sectionRef = useScrollReveal();
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const isMobile = useIsMobile();

  // Duplicate items for seamless loop
  const items = [...projects, ...projects];
  const totalWidth = projects.length * (CARD_WIDTH + GAP);

  // Respect prefers-reduced-motion
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const shouldAnimate = !isMobile && !reducedMotion;

  return (
    <section id="projects" className="section-padding section-glow" style={{ background: "#0B0B0F" }} ref={sectionRef}>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-12 reveal">
          <p className="text-sm font-semibold tracking-widest uppercase glow-text mb-3">Latest Projects</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Projects & <span className="glow-text">Designs</span>
          </h2>
        </div>
      </div>

      {/* Scrolling track */}
      <div
        className="relative reveal"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-24 z-10 pointer-events-none bg-gradient-to-r from-[#0B0B0F] to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-24 z-10 pointer-events-none bg-gradient-to-l from-[#0B0B0F] to-transparent" />

        <div
          className={isMobile ? "overflow-x-auto scrollbar-hide" : "overflow-hidden"}
        >
          <div
            ref={trackRef}
            className="flex"
            style={{
              gap: GAP,
              paddingLeft: 24,
              paddingRight: 24,
              width: shouldAnimate ? totalWidth * 2 + GAP : undefined,
              animation: shouldAnimate
                ? `projects-scroll 25s linear infinite`
                : undefined,
              animationPlayState: paused ? "paused" : "running",
            }}
          >
            {(shouldAnimate ? items : projects).map((project, i) => (
              <ProjectCard key={`${project.id}-${i}`} project={project} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes projects-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-${totalWidth}px); }
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
};

export default ProjectsSection;
