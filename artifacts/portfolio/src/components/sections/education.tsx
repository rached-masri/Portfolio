import { motion } from "framer-motion";
import { GraduationCap, Languages } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">05. Education & Languages</h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="border border-border bg-card p-8 relative overflow-hidden group"
          >
            <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <GraduationCap size={120} />
            </div>
            
            <div className="relative z-10">
              <div className="text-primary mb-4">
                <GraduationCap size={32} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Bachelor's in Business Information Technology</h3>
              <div className="text-muted-foreground mb-4">Higher Institute of Management of Sousse</div>
              <div className="font-mono text-sm text-primary">2014 — 2018</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="border border-border bg-card p-8 relative overflow-hidden group"
          >
            <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Languages size={120} />
            </div>
            
            <div className="relative z-10">
              <div className="text-primary mb-4">
                <Languages size={32} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-6">Languages</h3>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-border/50 pb-2">
                  <span className="text-muted-foreground">English</span>
                  <span className="text-primary font-mono text-sm">Professional</span>
                </li>
                <li className="flex justify-between items-center border-b border-border/50 pb-2">
                  <span className="text-muted-foreground">French</span>
                  <span className="text-primary font-mono text-sm">Fluent</span>
                </li>
                <li className="flex justify-between items-center border-b border-border/50 pb-2">
                  <span className="text-muted-foreground">Arabic</span>
                  <span className="text-primary font-mono text-sm">Native</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}