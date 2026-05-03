import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">01. About Me</h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6 text-muted-foreground text-lg leading-relaxed"
          >
            <p>
              I started my journey as a web developer, building features and writing code. But I soon discovered my true superpower: <strong className="text-foreground font-medium">breaking things systematically</strong>.
            </p>
            <p>
              Transitioning to QA wasn't a step back—it was a step up into a specialized domain where I could leverage my developer background. I don't just click buttons; I write automation that actually works, dive deep into the codebase, and speak both languages (Dev and QA) fluently.
            </p>
            <p>
              Currently based in Sousse, Tunisia, I work remotely for companies in the Gulf region, ensuring that high-traffic SaaS platforms and telecom networks deploy with confidence.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square max-w-md mx-auto relative group">
              <div className="absolute inset-0 bg-primary/20 translate-x-4 translate-y-4 rounded-sm transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2" />
              <div className="absolute inset-0 bg-card border border-border rounded-sm p-8 flex flex-col">
                <div className="flex items-center gap-2 mb-6 text-primary">
                  <Terminal size={20} />
                  <span className="font-mono text-sm">rached_masri_profile.sh</span>
                </div>
                <div className="font-mono text-sm space-y-4 text-muted-foreground flex-1">
                  <div><span className="text-primary">&gt;</span> location</div>
                  <div className="pl-4 text-foreground">Sousse, Tunisia (Remote)</div>
                  
                  <div><span className="text-primary">&gt;</span> current_focus</div>
                  <div className="pl-4 text-foreground">Playwright, CI/CD Integration, Performance Benchmarking</div>
                  
                  <div><span className="text-primary">&gt;</span> mantra</div>
                  <div className="pl-4 text-foreground">"Quality is not an act, it is a habit."</div>
                  
                  <div className="mt-auto animate-pulse flex items-center">
                    <span className="text-primary">&gt;</span> <div className="w-2 h-4 bg-primary ml-2" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}