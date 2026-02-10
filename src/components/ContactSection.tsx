import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Instagram } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-card/30">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Get In Touch
          </h2>

          <p className="text-muted-foreground mb-10 max-w-md mx-auto">
            Interested in working together or have a security challenge? Let's connect.
          </p>

          {/* CONTACT CARDS */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <a
              href="mailto:yash18xd@gmail.com"
              className="flex items-center gap-3 bg-card border border-border rounded-lg px-6 py-4 card-hover"
            >
              <Mail className="w-5 h-5 text-primary" />
              <div className="text-left">
                <p className="text-xs text-muted-foreground font-mono">Email</p>
                <p className="text-sm text-foreground">yash18xd@gmail.com</p>
              </div>
            </a>

            <a
              href="https://github.com/HeheYash"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-card border border-border rounded-lg px-6 py-4 card-hover"
            >
              <Github className="w-5 h-5 text-primary" />
              <div className="text-left">
                <p className="text-xs text-muted-foreground font-mono">GitHub</p>
                <p className="text-sm text-foreground">Yash Walhekar</p>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/yash-walhekar-4aa57a347/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-card border border-border rounded-lg px-6 py-4 card-hover"
            >
              <Linkedin className="w-5 h-5 text-primary" />
              <div className="text-left">
                <p className="text-xs text-muted-foreground font-mono">LinkedIn</p>
                <p className="text-sm text-foreground">Yash Walhekar</p>
              </div>
            </a>

            <a
              href="https://www.instagram.com/isthisyouyash/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-card border border-border rounded-lg px-6 py-4 card-hover"
            >
              <Instagram className="w-5 h-5 text-primary" />
              <div className="text-left">
                <p className="text-xs text-muted-foreground font-mono">Instagram</p>
                <p className="text-sm text-foreground">Yash Walhekar</p>
              </div>
            </a>
          </div>

          {/* TERMINAL LINE */}
          <p className="text-xs text-muted-foreground font-mono">
            <span className="text-primary">$</span> echo "Let's build something secure."
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
