import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  { num: "01", title: "User Experience (UX) Design", desc: "Crafting intuitive, user-first flows that make interactions feel natural and delightful." },
  { num: "02", title: "User Interface (UI) Design", desc: "Clean, modern visuals that leave a lasting impression — optimized for web and mobile." },
  { num: "03", title: "Website Design Using Wix Studio", desc: "Custom, responsive websites built on Wix Studio with attention to UX fundamentals." },
  { num: "04", title: "Prototyping & UX Testing", desc: "Figma and Canva prototypes to validate ideas and shape final design decisions." },
  { num: "05", title: "AI-Assisted Design + Tools", desc: "Leveraging Gemini AI Studio for smarter ideation and rapid UX iteration." },
];

const ServicesSection = () => {
  const sectionRef = useScrollReveal();

  return (
    <section id="services" className="section-padding section-glow" style={{ background: "#0B0B0F" }} ref={sectionRef}>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12 reveal">
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase glow-text mb-3">My Services</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              What I <span className="glow-text">Offer</span>
            </h2>
          </div>
          <a
            href="#contact"
            className="mt-6 md:mt-0 hero-btn-primary text-sm"
          >
            <span className="relative z-10">Start a Project</span>
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="reveal rounded-2xl overflow-hidden relative group">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-purple-500/20 via-blue-500/10 to-pink-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <img
              alt="Designer workspace"
              className="relative w-full h-auto object-cover rounded-2xl border border-white/[0.06]"
              src="/lovable-uploads/0ac4a0ee-12b2-45b3-b78a-51a130e090ad.jpg"
            />
          </div>

          <div className="space-y-4">
            {services.map((service, i) => (
              <div
                key={service.num}
                className="reveal glass-card p-5 flex gap-4 group cursor-default"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <span className="glow-text font-bold text-sm mt-1 shrink-0">{service.num}</span>
                <div>
                  <h3 className="font-bold text-white mb-1 group-hover:text-white/90 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-white/40 leading-relaxed">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
