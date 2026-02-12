import { motion } from "framer-motion";
import { experiences, aboutMe } from "../data/experience";

export default function Experience() {
  return (
    <section id="experience" className="py-32 relative bg-background border-t border-surface transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >
          <span className="block text-muted text-xs font-semibold tracking-widest uppercase mb-4">
            03 / Journey
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-primary tracking-tight mb-6">
            Experience
          </h2>
          <p className="text-xl text-muted max-w-2xl font-light">
             {aboutMe.headline}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-16">
          {/* About / Stats column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-12"
          >
            <div>
              <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-6">
                About
              </h3>
              <p className="text-sm text-muted leading-relaxed whitespace-pre-line">
                {aboutMe.bio}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-border">
              {aboutMe.stats.map((stat, i) => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Timeline column */}
          <div className="lg:col-span-2 space-y-16">
             {experiences.map((exp, i) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-20px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group"
                >
                  <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 mb-4">
                    <h3 className="text-xl font-bold text-primary group-hover:text-primary/70 transition-colors">
                      {exp.role}
                    </h3>
                    <span className="text-sm text-muted">
                      {exp.company}
                    </span>
                    <span className="md:ml-auto text-xs font-mono text-muted">
                      {exp.period}
                    </span>
                  </div>
                  
                  <p className="text-sm text-muted leading-relaxed mb-6 max-w-2xl">
                    {exp.description}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-surface text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
