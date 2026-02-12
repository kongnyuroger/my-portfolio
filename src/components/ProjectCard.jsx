import { motion } from "framer-motion";
import { HiExternalLink } from "react-icons/hi";
import { SiGithub } from "react-icons/si";

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative glass rounded-2xl p-6 hover:border-neon-cyan/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-neon-cyan/5 flex flex-col"
    >
      {/* Gradient hover glow */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-neon-cyan/5 to-neon-magenta/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Top accent line */}
      <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-neon-cyan/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10 flex flex-col flex-1">
        {/* Title */}
        <h3 className="text-xl font-bold text-gray-100 mb-3 group-hover:text-neon-cyan transition-colors duration-300">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-400 leading-relaxed mb-5 flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full bg-gray-800/80 text-gray-300 border border-gray-700/50"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-auto">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20 hover:bg-neon-cyan/20 hover:shadow-neon-cyan transition-all duration-300"
          >
            <HiExternalLink size={16} />
            Live Demo
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg bg-gray-800/60 text-gray-300 border border-gray-700/50 hover:border-gray-500 hover:text-white transition-all duration-300"
          >
            <SiGithub size={16} />
            GitHub
          </a>
        </div>
      </div>
    </motion.div>
  );
}
