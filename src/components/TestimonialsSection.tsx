import { useScrollReveal } from "@/hooks/useScrollReveal";

const testimonials = [
  { quote: "Keerthana delivered exceptional UI/UX work for our platform. Her attention to detail and user-first approach made a real difference.", name: "Venkataraman K.", role: "Product Manager", avatar: "VK" },
  { quote: "Working with Keerthana was seamless. She understood our vision quickly and translated it into clean, intuitive designs.", name: "Priya S.", role: "Startup Founder", avatar: "PS" },
  { quote: "Her prototyping skills in Figma are top-notch. She consistently delivers polished designs that are developer-friendly.", name: "Vikram M.", role: "Tech Lead", avatar: "VM" },
  { quote: "Incredible eye for design and a deep understanding of user needs. Highly recommend for any UX project.", name: "Ananya R.", role: "CEO, DigitalEdge", avatar: "AR" },
  { quote: "She transformed our outdated interface into something modern and intuitive. Users love the new experience.", name: "Rajesh D.", role: "Engineering Manager", avatar: "RD" },
];

const TestimonialsSection = () => {
  const sectionRef = useScrollReveal();
  const items = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="section-padding overflow-hidden" style={{ background: "#0B0B0F" }} ref={sectionRef}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="text-sm font-semibold tracking-widest uppercase glow-text mb-3">Testimonials</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            What Clients <span className="glow-text">Say</span>
          </h2>
        </div>
      </div>

      {/* Fade edges */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0B0B0F] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0B0B0F] to-transparent z-10 pointer-events-none" />

        <div className="auto-scroll flex gap-6" style={{ width: "max-content" }}>
          {items.map((t, i) => (
            <div
              key={`${t.name}-${i}`}
              className="w-[340px] md:w-[380px] shrink-0 glass-card p-8"
            >
              <div className="flex glow-text mb-4 text-lg">
                {[...Array(5)].map((_, si) => (
                  <span key={si}>★</span>
                ))}
              </div>
              <p className="text-white/40 leading-relaxed mb-6 italic text-sm min-h-[80px]">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 text-white/80 font-semibold text-sm flex items-center justify-center shrink-0 border border-white/[0.06]">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-medium text-white text-sm">{t.name}</p>
                  <p className="text-xs text-white/40">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
