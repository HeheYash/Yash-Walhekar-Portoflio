import { motion } from "framer-motion";
import { Shield, Cloud, Code, Cpu, Globe, Wrench } from "lucide-react";

const categories = [
  {
    title: "Security Tools",
    icon: Shield,
    skills: ["Wireshark", "Nmap", "Burp Suite", "John The Ripper", "Hydra"],
  },
  {
    title: "Programming",
    icon: Code,
    skills: ["C/C++", "Java", "HTML", "CSS"],
  },
  {
    title: "AI & Automation",
    icon: Cpu,
    skills: ["Prompt Engineering", "ChatGPT", "Gemini", "Claude", "N8N", "Gemini API"],
  },
  {
    title: "Systems & OS",
    icon: Wrench,
    skills: ["Linux", "OS Fundamentals"],
  },
  {
    title: "General Cybersecurity",
    icon: Cloud,
    skills: ["Network Security", "Traffic Monitoring", "Firewall Configuration", "Vulnerability Assessment"],
  },
  {
    title: "Soft Skills",
    icon: Globe,
    skills: ["Leadership", "Communication", "Problem Solving", "Time Management"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-12">
            <span className="text-primary font-mono text-sm">&lt;/&gt;</span>
            <h2 className="text-2xl font-bold text-foreground">Skills & Expertise</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card border border-border rounded-lg p-6 card-hover"
              >
                <div className="flex items-center gap-3 mb-4">
                  <cat.icon className="w-5 h-5 text-primary" />
                  <h3 className="font-mono text-sm font-semibold text-foreground">{cat.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-mono rounded-md border border-border"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
