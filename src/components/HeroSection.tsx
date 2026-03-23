import { useEffect, useState, useRef } from "react";
import { ArrowRight, Sparkles, Layers, Palette, MonitorSmartphone } from "lucide-react";

const HEADLINE = "Designing Experiences That Feel Effortless";
const TYPING_SPEED = 60;
const DELETE_SPEED = 30;
const PAUSE_BEFORE_DELETE = 2000;
const PAUSE_BEFORE_TYPE = 500;

const floatingCards = [
  {
    icon: Sparkles,
    label: "UX Research",
    x: "left-[5%]",
    y: "top-[18%]",
    delay: 0,
    size: "w-36",
  },
  {
    icon: Layers,
    label: "Design Systems",
    x: "right-[6%]",
    y: "top-[22%]",
    delay: 1.2,
    size: "w-40",
  },
  {
    icon: Palette,
    label: "Visual Design",
    x: "left-[8%]",
    y: "bottom-[18%]",
    delay: 2.4,
    size: "w-38",
  },
  {
    icon: MonitorSmartphone,
    label: "Prototyping",
    x: "right-[5%]",
    y: "bottom-[22%]",
    delay: 0.8,
    size: "w-36",
  },
];

const HeroSection = () => {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [showCursor, setShowCursor] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);

  // Typing effect
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText.length < HEADLINE.length) {
      timeout = setTimeout(() => {
        setDisplayText(HEADLINE.slice(0, displayText.length + 1));
      }, TYPING_SPEED);
    } else if (!isDeleting && displayText.length === HEADLINE.length) {
      timeout = setTimeout(() => setIsDeleting(true), PAUSE_BEFORE_DELETE);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayText(HEADLINE.slice(0, displayText.length - 1));
      }, DELETE_SPEED);
    } else if (isDeleting && displayText.length === 0) {
      timeout = setTimeout(() => setIsDeleting(false), PAUSE_BEFORE_TYPE);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting]);

  // Cursor blink
  useEffect(() => {
    const interval = setInterval(() => setShowCursor((p) => !p), 530);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "#0B0B0F" }}
    >
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none z-[1]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      {/* Gradient glow orbs */}
      <div className="hero-glow-orb hero-glow-orb-1" />
      <div className="hero-glow-orb hero-glow-orb-2" />
      <div className="hero-glow-orb hero-glow-orb-3" />

      {/* Floating glassmorphism cards */}
      {floatingCards.map((card, i) => (
        <div
          key={card.label}
          className={`absolute ${card.x} ${card.y} ${card.size} hidden lg:flex hero-float-card`}
          style={{
            animationDelay: `${card.delay}s`,
            animationDuration: `${6 + i * 0.8}s`,
          }}
        >
          <div className="hero-glass-card group">
            <card.icon className="w-5 h-5 text-purple-400 group-hover:text-pink-400 transition-colors duration-300" />
            <span className="text-xs font-medium text-white/80 group-hover:text-white transition-colors duration-300">
              {card.label}
            </span>
          </div>
        </div>
      ))}

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto hero-content-enter">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-sm mb-8 hero-badge-enter">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs font-medium text-white/60 tracking-wide uppercase">
            Available for projects
          </span>
        </div>

        {/* Headline with typing effect */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-sans font-bold leading-[1.1] tracking-tight text-white mb-6 min-h-[2.4em] md:min-h-[2em]">
          {displayText}
          <span
            className={`inline-block w-[3px] h-[0.85em] ml-1 align-middle rounded-full bg-purple-400 transition-opacity duration-100 ${
              showCursor ? "opacity-100" : "opacity-0"
            }`}
          />
        </h1>

        {/* Subheading */}
        <p className="text-base sm:text-lg md:text-xl text-white/50 font-light max-w-2xl mx-auto mb-10 leading-relaxed hero-sub-enter">
          UI/UX Designer crafting clean, intuitive, and impactful digital
          products
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap justify-center gap-4 hero-cta-enter">
          <a
            href="#projects"
            className="hero-btn-primary group"
          >
            <span className="relative z-10 flex items-center gap-2">
              View My Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </a>
          <a
            href="mailto:keerthanavadivel307@gmail.com"
            className="hero-btn-secondary"
          >
            Hire Me
          </a>
        </div>

        {/* Stats row */}
        <div className="flex justify-center gap-8 sm:gap-12 mt-16 hero-stats-enter">
          {[
            { value: "40+", label: "Projects" },
            { value: "3+", label: "Years Exp" },
            { value: "100%", label: "Passion" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-bold text-white">
                {stat.value}
              </p>
              <p className="text-xs text-white/40 mt-1 uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hero-scroll-indicator">
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2">
          <div className="w-1 h-2.5 rounded-full bg-white/40 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
