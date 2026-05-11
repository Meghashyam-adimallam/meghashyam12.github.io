import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Github, ArrowRight } from "lucide-react";
import { projects } from "../data/mock";

const ProjectCard = ({ project, index }) => {
  const reverse = index % 2 === 1;
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-950/60 hover:border-white/25 transition-colors duration-300"
      data-testid={`project-card-${project.id}`}
    >
      <div className={`grid lg:grid-cols-12 ${reverse ? "lg:[direction:rtl]" : ""}`}>
        {/* Image */}
        <div className="lg:col-span-5 relative overflow-hidden bg-black [direction:ltr]">
          <div className="aspect-[4/3] lg:aspect-auto lg:h-full relative">
            <img
              src={project.image}
              alt={project.title}
              className="absolute inset-0 h-full w-full object-cover grayscale contrast-110 group-hover:grayscale-0 group-hover:contrast-100 transition-[filter] duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/70 via-black/20 to-transparent" />
            <div className="absolute top-5 left-5 font-mono text-[10px] uppercase tracking-widest text-cyan-400">
              {project.category}
            </div>
            <div className="absolute bottom-5 left-5 font-mono text-5xl font-bold text-white/15">
              {project.index}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 [direction:ltr]">
          <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-tight">
            {project.title}
          </h3>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base leading-relaxed">
            {project.description}
          </p>

          {/* Highlights */}
          <ul className="mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-2">
            {project.highlights.map((h) => (
              <li
                key={h}
                className="flex items-center gap-2.5 text-sm text-neutral-300"
              >
                <span className="h-1 w-1 rounded-full bg-cyan-400 flex-shrink-0" />
                {h}
              </li>
            ))}
          </ul>

          {/* Metrics */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/5 rounded-lg overflow-hidden border border-white/5">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="bg-neutral-950 px-3 py-3"
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                  {m.label}
                </p>
                <p className="font-mono mt-1 text-lg font-semibold text-cyan-400 leading-tight">
                  {m.value}
                </p>
                <p className="font-mono text-[10px] text-neutral-600 mt-0.5">
                  {m.caption}
                </p>
              </div>
            ))}
          </div>

          {/* Stack + CTA */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="font-mono text-[11px] px-2 py-1 rounded border border-white/10 bg-white/[0.03] text-neutral-300"
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-5">
              <Link
                to={`/projects/${project.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-cyan-400 transition-colors duration-200"
                data-testid={`project-case-study-${project.id}`}
              >
                Read case study
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-400 hover:text-white transition-colors duration-200"
                data-testid={`project-github-${project.id}`}
              >
                <Github className="h-4 w-4" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export const Projects = () => {
  return (
    <section
      id="projects"
      className="relative py-24 md:py-32 border-t border-white/5"
      data-testid="projects-section"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-400">
              // 03 — Featured Projects
            </p>
            <h2 className="font-display mt-4 text-4xl sm:text-5xl font-bold tracking-tighter text-white">
              Engineering, measured.
            </h2>
          </div>
          <p className="max-w-md text-neutral-400 text-base leading-relaxed">
            Selected work across LLM inference systems, multi-agent RAG
            architectures, and applied research tooling.
          </p>
        </motion.div>

        <div className="mt-16 space-y-10">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};
