import { motion } from "framer-motion";
import { skills } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="py-32 relative bg-background border-t border-surface transition-colors duration-300">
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
            02 / Expertise
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-primary tracking-tight">
            Technical Skills
          </h2>
        </motion.div>

        {/* Skills grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-px bg-border border border-border">
          {skills.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.4, delay: i * 0.02 }}
                className="group bg-background p-8 flex flex-col items-center justify-center gap-4 hover:bg-surface transition-colors duration-300"
              >
                <div className="text-muted group-hover:text-primary transition-colors duration-300">
                  <Icon size={28} />
                </div>
                <span className="text-xs font-medium text-muted group-hover:text-primary transition-colors">
                  {skill.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
