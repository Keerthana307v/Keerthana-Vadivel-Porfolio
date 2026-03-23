import { useState } from "react";
import { Linkedin, Mail } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const sectionRef = useScrollReveal();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:keerthanavadivel307@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message)}`;
    window.open(mailtoLink);
  };

  return (
    <section id="contact" className="section-padding section-glow" style={{ background: "#0B0B0F" }} ref={sectionRef}>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 reveal">
          <p className="text-sm font-semibold tracking-widest uppercase glow-text mb-3">Contact</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Let's <span className="glow-text">Connect</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-lg mx-auto">
            Have a question, proposal, or collaboration idea? Drop a message — I'd love to connect!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-5 reveal">
            {[
              { label: "Name", type: "text", key: "name" as const, placeholder: "Your name" },
              { label: "Email", type: "email", key: "email" as const, placeholder: "Your email" },
            ].map((field) => (
              <div key={field.key}>
                <label className="block text-sm font-medium text-white/70 mb-1.5">{field.label}</label>
                <input
                  type={field.type}
                  required
                  maxLength={field.type === "email" ? 255 : 100}
                  value={formData[field.key]}
                  onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                  className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none input-glow transition-all duration-300"
                  placeholder={field.placeholder}
                />
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium text-white/70 mb-1.5">Message</label>
              <textarea
                required
                maxLength={1000}
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none input-glow transition-all duration-300 resize-none"
                placeholder="Your message"
              />
            </div>
            <button type="submit" className="w-full hero-btn-primary justify-center">
              <span className="relative z-10">Send Message</span>
            </button>
          </form>

          <div className="flex flex-col justify-center space-y-8 reveal" style={{ transitionDelay: "0.2s" }}>
            <div>
              <h3 className="font-bold text-xl text-white mb-4">Connect Me</h3>
              <div className="flex gap-4">
                {[
                  { href: "https://www.linkedin.com/in/keerthana-v-28232719a", icon: Linkedin, label: "LinkedIn" },
                  { href: "mailto:keerthanavadivel307@gmail.com", icon: Mail, label: "Email" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.label === "LinkedIn" ? "_blank" : undefined}
                    rel={social.label === "LinkedIn" ? "noopener noreferrer" : undefined}
                    className="w-12 h-12 flex items-center justify-center rounded-full glass-card hover:border-purple-500/30 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon size={20} className="text-white/70" />
                  </a>
                ))}
              </div>
            </div>
            <div className="glass-card p-6">
              <p className="text-white/40 text-sm">
                Trusted by top clients and brands for delivering user-focused design solutions.
              </p>
              <div className="flex gap-4 mt-4 text-sm text-white/25">
                <span>Client A</span>
                <span>Client B</span>
                <span>Startup X</span>
                <span>Product Y</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
