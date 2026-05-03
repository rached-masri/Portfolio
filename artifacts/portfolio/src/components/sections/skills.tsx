import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Testing (Manual & Automated)",
    skills: ["Manual Testing", "Test Planning", "Test Case Design", "Regression Testing", "Functional Testing", "Smoke Testing", "Sanity Testing", "Stress Testing", "Cross-browser Testing", "API Testing", "Mobile Testing", "Performance Testing"],
  },
  {
    title: "Automation Tools",
    skills: ["Playwright", "Selenium", "Appium", "Robot Framework", "Postman", "JMeter", "K6", "Jest", "JIRA", "Zephyr", "Git"],
  },
  {
    title: "Programming Languages",
    skills: ["JavaScript", "Java", "SQL", "MongoDB"],
  },
  {
    title: "Methodologies",
    skills: ["Agile", "Scrum", "SDLC", "Defect Lifecycle", "CI/CD Integration"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 bg-card/30 border-y border-border relative">
      <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent" />
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">02. Technical Arsenal</h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3 className="text-xl font-mono text-primary mb-6 flex items-center gap-2">
                <span className="text-muted-foreground text-sm">##</span> {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className="px-4 py-2 rounded border border-border bg-background text-sm text-foreground hover:border-primary hover:text-primary transition-colors cursor-default"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}