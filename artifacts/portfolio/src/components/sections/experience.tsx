import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "QA Tester",
    company: "Armada Delivery Solutions",
    type: "Remote",
    period: "Jan 2024 – Mar 2026",
    achievements: [
      "Owned end-to-end QA for Fleet Management SaaS platform serving 1,000+ merchants across Kuwait, Saudi Arabia, and Bahrain.",
      "Tested real-time order tracking system handling 3,000+ completed orders per day; caught critical routing defects before production.",
      "Built and maintained Playwright automation suites integrated with CI/CD, eliminating manual regression effort.",
      "Executed API testing with Postman across payment, order, and merchant endpoints.",
      "Conducting JMeter performance testing during peak promotional campaigns."
    ]
  },
  {
    role: "QA Tester",
    company: "Billcom Consulting",
    type: "On-site / Hybrid",
    period: "Jun 2022 – Sep 2023",
    achievements: [
      "Tested enterprise telecom platforms for Orange Tunisia and Ericsson.",
      "Built Robot Framework + Selenium automated regression suites, cutting regression cycle time significantly.",
      "Created structured test plans with full requirements traceability across rapidly changing specs.",
      "Validated backend data integrity using SQL queries."
    ]
  },
  {
    role: "QA Tester & Web Developer",
    company: "Tildah",
    type: "On-site / Hybrid",
    period: "Sep 2020 – Nov 2021",
    achievements: [
      "Built the entire QA function from scratch for an early-stage SaaS product.",
      "Designed test plans and case library with zero prior QA process in place.",
      "Wrote Jest unit tests with function mocking, introduced test coverage standards.",
      "Contributed to front-end feature development alongside testing."
    ]
  },
  {
    role: "Web Developer",
    company: "TakiAcademy",
    type: "On-site",
    period: "Sep 2019 – May 2020",
    achievements: [
      "Built features on Tunisia's leading e-learning platform using React.js in Agile/Scrum sprints.",
      "Exposure to code reviews and retrospectives sparked transition to dedicated QA career."
    ]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">03. Experience</h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </motion.div>

        <div className="relative space-y-12">
          {/* Timeline line */}
          <div className="absolute top-0 bottom-0 left-[15px] md:left-[19px] w-px bg-border" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-10 md:pl-16 group"
            >
              {/* Timeline dot */}
              <div className="absolute left-0 top-1.5 flex items-center justify-center w-8 h-8 rounded-full bg-background border border-border group-hover:border-primary transition-colors">
                <div className="w-2 h-2 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                <Briefcase size={14} className="text-muted-foreground group-hover:text-primary transition-colors absolute group-hover:opacity-0" />
              </div>

              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-4">
                <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                <span className="hidden md:block text-primary">@</span>
                <span className="text-primary font-mono">{exp.company}</span>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground font-mono mb-6">
                <span>{exp.period}</span>
                <span>//</span>
                <span>{exp.type}</span>
              </div>

              <ul className="space-y-3">
                {exp.achievements.map((achievement, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground leading-relaxed">
                    <span className="text-primary mt-1.5 shrink-0">▹</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}