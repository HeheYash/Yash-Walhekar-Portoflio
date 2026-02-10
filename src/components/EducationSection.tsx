import { motion } from "framer-motion";
import { GraduationCap, Globe } from "lucide-react";

const EducationSection = () => {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-12">
            <GraduationCap className="w-5 h-5 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Education</h2>
          </div>

          <div className="bg-card border border-border rounded-lg p-8 card-hover mb-8">
            <h3 className="font-mono text-lg font-semibold text-foreground mb-2">
              B.Tech in Computer Science & Engineering (Cybersecurity)
            </h3>
            <p className="text-muted-foreground text-sm mb-1">
              Ramrao Adik Institute of Technology — Nerul, Maharashtra
            </p>
            <span className="text-xs font-mono text-primary">Expected June 2027</span>
          </div>

          <div className="bg-card border border-border rounded-lg p-8 card-hover">
            <div className="flex items-center gap-3 mb-4">
              <Globe className="w-5 h-5 text-primary" />
              <h3 className="font-mono text-base font-semibold text-foreground">Languages</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {["English (Fluent)", "Hindi (Native)", "Marathi (Native)"].map((lang) => (
                <span
                  key={lang}
                  className="px-4 py-2 bg-secondary text-secondary-foreground text-sm font-mono rounded-md border border-border"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;
