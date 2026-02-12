import { motion } from "framer-motion";
import { experiences, aboutMe } from "../data/experience";

export default function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32 relative">
      {/* Background accent */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-neon-cyan/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-neon-purple text-sm font-semibold tracking-wider uppercase">
            Journey
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-4">
            Experience &{" "}
            <span className="gradient-text">Background</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            {aboutMe.headline}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* About / Stats column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="glass rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-gray-200 mb-4">
                About Me
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed whitespace-pre-line">
                {aboutMe.bio}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {aboutMe.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="glass rounded-2xl p-4 text-center"
                >
                  <div className="text-2xl font-bold gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Timeline column */}
          <div className="lg:col-span-3 relative">
            {/* Timeline line */}
            <div className="absolute left-4 lg:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-neon-cyan/50 via-neon-magenta/30 to-transparent" />

            <div className="space-y-8">
              {experiences.map((exp, i) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative pl-12 lg:pl-16 group"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-2.5 lg:left-4.5 top-1.5 w-3 h-3 rounded-full border-2 border-neon-cyan bg-gray-950 group-hover:bg-neon-cyan group-hover:shadow-neon-cyan transition-all duration-300 z-10" />

                  <div className="glass rounded-2xl p-6 hover:border-white/20 transition-all duration-300">
                    {/* Period badge */}
                    <span className="inline-block text-xs text-neon-cyan bg-neon-cyan/10 px-3 py-1 rounded-full mb-3">
                      {exp.period}
                    </span>

                    <h3 className="text-lg font-bold text-gray-100">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-gray-400 mb-3">
                      {exp.company}
                    </p>
                    <p className="text-sm text-gray-500 leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] px-2.5 py-0.5 rounded-full bg-gray-800/80 text-gray-400 border border-gray-700/50"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
