import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Cybersecurity Intern",
    company: "Elevate Labs",
    period: "October 2025 – November 2025",
    points: [
      "Conducted network security activities including configuring firewalls and monitoring traffic.",
      "Performed vulnerability assessments to identify and mitigate security risks.",
      "Handled incident response tasks to address and resolve security breaches promptly.",
      "Implemented and maintained security protocols to safeguard organizational assets.",
      "Worked on cybersecurity projects towards the end of the internship.",
    ],
  },
  {
    role: "Technical Head",
    company: "IEEE Student Chapter, RAIT",
    period: "August 2025 – Present",
    points: [
      "Lead and manage a team of 30 instructors — the largest team in the chapter's history.",
      "Oversee hands-on workshops covering cybersecurity, AI, and diverse technologies.",
      "Spearhead project-based learning initiatives for complex concept mastery.",
      "Research and introduce new technologies to expand workshop offerings.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-12">
            <Briefcase className="w-5 h-5 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Experience</h2>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />

            <div className="space-y-12">
              {experiences.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.15 }}
                  className="relative pl-12"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full bg-primary border-2 border-background" />

                  <div className="bg-card border border-border rounded-lg p-6 card-hover">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                      <h3 className="font-mono text-lg font-semibold text-foreground">
                        {exp.role}
                      </h3>
                      <span className="text-xs font-mono text-primary mt-1 sm:mt-0">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground font-mono mb-4">{exp.company}</p>
                    <ul className="space-y-2">
                      {exp.points.map((point, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="text-primary mt-1 text-xs">▸</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
