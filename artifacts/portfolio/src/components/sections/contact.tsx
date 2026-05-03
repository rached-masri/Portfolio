import { motion } from "framer-motion";
import { Mail, ArrowRight, Github, Linkedin } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 relative bg-card/30 border-t border-border">
      <div className="container mx-auto px-6 md:px-12 max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-primary font-mono text-sm mb-4">06. What's Next?</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Get In Touch</h2>
          <p className="text-muted-foreground text-lg mb-12 max-w-xl mx-auto leading-relaxed">
            I am currently open to new opportunities. Whether you have a question or just want to say hi,
            my inbox is always open. Let's discuss how my QA automation expertise can benefit your team.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
            <a
              href="mailto:masri.rached@gmail.com"
              className="px-8 py-4 bg-primary text-primary-foreground font-semibold flex items-center gap-2 hover:bg-primary/90 transition-colors"
            >
              <Mail size={18} />
              Say Hello
            </a>

            <a
              href="#"
              className="px-8 py-4 border border-primary text-primary font-semibold flex items-center gap-2 hover:bg-primary/10 transition-colors"
            >
              Download CV
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="flex items-center justify-center gap-8">
            <a
              href="https://github.com/rached-masri"
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors p-2"
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com/in/rachedelmasri"
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors p-2"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:masri.rached@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors p-2"
              aria-label="Email"
            >
              <Mail size={24} />
            </a>
          </div>
        </motion.div>
      </div>

      <footer className="absolute bottom-0 w-full text-center py-6 text-sm font-mono text-muted-foreground">
        <p>Built with precision by Rached Masri</p>
      </footer>
    </section>
  );
}
