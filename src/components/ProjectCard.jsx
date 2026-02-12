import { motion } from "framer-motion";
import { HiExternalLink } from "react-icons/hi";
import { SiGithub } from "react-icons/si";

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group flex flex-col h-full"
    >
      <div className="flex flex-col flex-1 border-t border-border pt-8 group-hover:border-primary transition-colors duration-500">
        {/* Title */}
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-bold text-primary group-hover:text-primary/70 transition-colors duration-300">
            {project.title}
          </h3>
          <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
             <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-primary transition-colors"
              aria-label="Live Demo"
            >
              <HiExternalLink size={20} />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-primary transition-colors"
              aria-label="GitHub Repo"
            >
              <SiGithub size={19} />
            </a>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted leading-relaxed mb-6 flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-surface text-muted font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
