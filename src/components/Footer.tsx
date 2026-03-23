import { useScrollReveal } from "@/hooks/useScrollReveal";

const Footer = () => {
  const sectionRef = useScrollReveal();

  return (
    <footer className="px-6 py-8 relative" style={{ background: "#0B0B0F" }} ref={sectionRef}>
      <div className="gradient-divider mb-8" />
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 reveal">
        <p className="text-lg font-bold text-white">
          Keerthana<span className="glow-text">.</span>
        </p>
        <p className="text-sm text-white/30">
          © {new Date().getFullYear()} Keerthana Vadivel. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
