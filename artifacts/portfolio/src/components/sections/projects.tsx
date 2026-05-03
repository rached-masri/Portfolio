import { motion } from "framer-motion";
import { FolderGit2, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Fleet QA Automation Suite",
    description: "Playwright-based end-to-end test suite for a multi-tenant SaaS platform. Automated 300+ test cases, integrated with CI/CD pipelines, and reduced regression cycle from 2 days to 4 hours.",
    tech: ["Playwright", "TypeScript", "CI/CD", "SaaS"],
  },
  {
    title: "Telecom Regression Framework",
    description: "Robot Framework + Selenium suite for Orange Tunisia telecom platform. Successfully replaced 100% manual regression with an automated pipeline across 3 distinct product lines.",
    tech: ["Robot Framework", "Selenium", "Python", "Telecom"],
  },
  {
    title: "Performance Benchmarking System",
    description: "JMeter-based load testing setup designed for peak promotional traffic. Simulated 10x normal load and identified 3 critical system bottlenecks before production go-live.",
    tech: ["JMeter", "Performance Testing", "Benchmarking", "Load Simulation"],
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-card/30 border-y border-border relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">04. Highlighted Projects</h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background border border-border p-8 rounded-sm hover:-translate-y-2 hover:border-primary/50 transition-all duration-300 group relative flex flex-col"
            >
              <div className="flex justify-between items-center mb-8 text-primary">
                <FolderGit2 size={40} className="stroke-[1.5]" />
                <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a href="#" className="hover:text-foreground transition-colors"><Github size={20} /></a>
                  <a href="#" className="hover:text-foreground transition-colors"><ExternalLink size={20} /></a>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed flex-1 text-sm mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3 mt-auto">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-xs font-mono text-primary/80">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}