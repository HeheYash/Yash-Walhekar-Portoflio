import { motion } from "framer-motion";
import { Download, Mail, ChevronDown } from "lucide-react";
import profileImg from "@/assets/profile.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Scanline overlay */}
      <div className="absolute inset-0 scanline pointer-events-none" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(185 100% 50%) 1px, transparent 1px), linear-gradient(90deg, hsl(185 100% 50%) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 pt-24">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1 text-center lg:text-left"
        >
          <p className="text-primary font-mono text-sm tracking-widest mb-3 uppercase">
            // Secured. Delivered. Verified.
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-4">
            Yash <span className="text-primary text-glow">Walhekar</span>
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground font-mono mb-6">
            Cybersecurity Engineer
          </p>
          <p className="text-muted-foreground max-w-lg mb-8 leading-relaxed">
            Building resilient digital defenses. Aspiring security professional with hands-on
            experience in vulnerability assessment, incident response, and AI-driven automation.
          </p>
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <a
              href="/Yash_Walhekar_Resume.pdf"
              download
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md font-mono text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <Download className="w-4 h-4" />
              View Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-primary/40 text-primary px-6 py-3 rounded-md font-mono text-sm font-semibold hover:bg-primary/10 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* Profile image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex-shrink-0"
        >
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-br from-primary/40 to-cyber-blue/30 rounded-full blur-lg opacity-60 animate-pulse-glow" />
            <img
              src={profileImg}
              alt="Yash Walhekar"
              className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full object-cover border-2 border-primary/30"
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors"
      >
        <ChevronDown className="w-6 h-6 animate-bounce" />
      </motion.a>
    </section>
  );
};

export default HeroSection;
