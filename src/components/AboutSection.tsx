import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <Terminal className="w-5 h-5 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">About Me</h2>
          </div>

          <div className="bg-card border border-border rounded-lg p-8 border-glow">
            <div className="font-mono text-sm text-muted-foreground mb-4">
              <span className="text-primary">$</span> cat about.txt
            </div>
            <p className="text-foreground leading-relaxed mb-4">
              I am a Computer Science undergraduate specializing in Cybersecurity at 
              Ramrao Adik Institute of Technology, with a focused interest in 
              Open Source Intelligence and Threat Intelligence. My work centers on 
              collecting, analyzing, and contextualizing publicly available data to 
              identify threat actors, infrastructure, and emerging attack patterns, 
              and converting intelligence into actionable insights for defensive security. 
              I actively explore the use of AI tools and prompt engineering to automate 
              intelligence gathering, enrichment, and reporting, strengthening intelligence 
              driven security operations.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Beyond my technical focus, I have strong experience in leadership and technical 
              education. As Technical Head of the IEEE Student Chapter, I led a team of 30 
              instructors and coordinated multiple workshops across diverse technical domains, 
              not limited to cybersecurity, making complex concepts accessible to a wide student 
              audience. Currently interning in Cybersecurity, I am continuing to deepen my expertise 
              in threat analysis, OSINT methodologies, and intelligence driven defense, with an emphasis 
              on practical, real world security applications.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
