import { ExternalLink } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const AboutSection = () => {
  const sectionRef = useScrollReveal();

  return (
    <section id="about" className="section-padding section-glow" style={{ background: "#0B0B0F" }} ref={sectionRef}>
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        {/* Image */}
        <div className="reveal">
          <div className="relative group">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-purple-500/20 via-blue-500/10 to-pink-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <img
              alt="Portrait of Keerthana, UI/UX Designer"
              className="relative rounded-2xl w-full max-w-md object-cover aspect-[3/4] border border-white/[0.06]"
              src="/lovable-uploads/67903c12-3c4d-4b8a-90d7-44c0a94b0a03.png"
            />
          </div>
        </div>

        {/* Text */}
        <div>
          <div className="reveal">
            <p className="text-sm font-semibold tracking-widest uppercase glow-text mb-3">About Me</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Crafting Digital
              <br />
              <span className="glow-text">Experiences</span>
            </h2>
          </div>

          <div className="reveal" style={{ transitionDelay: "0.1s" }}>
            <p className="text-white/50 leading-relaxed mb-6">
              I'm a passionate UI/UX Designer with 3+ years of experience crafting intuitive, user-friendly, and visually refined digital experiences. I specialize in solving complex design challenges through{" "}
              <span className="text-white/80 font-medium">user research</span>,{" "}
              <span className="text-white/80 font-medium">thoughtful layouts</span>, and{" "}
              <span className="text-white/80 font-medium">scalable design systems</span>.
            </p>
          </div>

          <div className="space-y-6 mb-8">
            {[
              {
                title: "UX/UI Designer – Full Time",
                company: "Owl AI Pvt Ltd",
                desc: "Designed AI-driven web and mobile experiences with a focus on usability and clarity. Worked on user flows, research, and interface design to simplify complex AI interactions.",
              },
              {
                title: "UI/UX Designer – Full Time",
                company: "Sunrise Technologies (Oct 2025 - Present)",
                desc: "Gained hands-on experience in wireframing, user flows, and visual design.",
              },
              {
                title: "UI/UX Designer – Full Time",
                company: "AP&A Systems (Nov 2023 - Oct 2025)",
                desc: "Worked on real-world projects involving web and mobile applications.",
              },
            ].map((job, i) => (
              <div key={job.title} className="reveal glass-card p-5" style={{ transitionDelay: `${0.2 + i * 0.1}s` }}>
                <h3 className="font-bold text-white mb-1">{job.title}</h3>
                <p className="text-sm glow-text font-medium mb-1">{job.company}</p>
                <p className="text-sm text-white/40">{job.desc}</p>
              </div>
            ))}
          </div>

          <div className="reveal" style={{ transitionDelay: "0.4s" }}>
            <ul className="space-y-2 mb-8">
              {[
                "Experience in real-time client projects",
                "Strong understanding of UX principles & UI consistency",
                "Skilled in design tools and modern workflows",
                "Good collaboration with developers and product teams",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-white/50">
                  <span className="glow-text mt-0.5">✦</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal" style={{ transitionDelay: "0.5s" }}>
            <a
              href="https://www.behance.net/keerthavadivel"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn-primary inline-flex items-center gap-2"
            >
              <ExternalLink className="h-4 w-4" />
              <span className="relative z-10">Download Resume</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
