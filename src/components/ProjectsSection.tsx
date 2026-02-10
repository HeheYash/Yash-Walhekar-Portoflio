import { motion } from "framer-motion";
import { Lock, Eye, Zap, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Password Guardian",
    icon: Lock,
    period: "June 2025",
    description:
      "Client-side password-strength evaluator that analyses length, character variety, and resistance to common attack patterns.",
    impact:
      "Processes data locally for privacy — instant feedback, breach checks, and best-practice suggestions without storing or transmitting sensitive info.",
    link: "https://passwordguardianbyyash.netlify.app/",
  },
  {
    title: "Stegano Guard",
    icon: Eye,
    period: "August 2025",
    description:
      "Web-based steganography tool using LSB techniques to hide and extract secret messages within PNG/BMP images.",
    impact:
      "Supports optional AES encryption, images up to 16 MB/8 MP, and message input via text or file upload for robust digital privacy.",
    link: "https://stegnoguardbyyash.netlify.app/",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-12">
            <span className="text-primary font-mono text-sm">~/</span>
            <h2 className="text-2xl font-bold text-foreground">Projects</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((proj, i) => (
              <motion.div
                key={proj.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.12 }}
                className="bg-card border border-border rounded-lg p-6 card-hover flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <proj.icon className="w-5 h-5 text-primary" />
                    <h3 className="font-mono text-base font-semibold text-foreground">
                      {proj.title}
                    </h3>
                  </div>
                  {proj.link && (
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
                <span className="text-xs font-mono text-primary/70 mb-3">{proj.period}</span>
                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                  {proj.description}
                </p>
                <p className="text-sm text-foreground/70 leading-relaxed mt-auto">
                  <span className="text-primary font-mono text-xs">→ </span>
                  {proj.impact}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
