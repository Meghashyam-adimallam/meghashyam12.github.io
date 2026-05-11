import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { experiences } from "../data/mock";

export const Experience = () => {
  return (
    <section
      id="experience"
      className="relative py-24 md:py-32 border-t border-white/5"
      data-testid="experience-section"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-400">
            // 02 — Experience
          </p>
          <h2 className="font-display mt-4 text-4xl sm:text-5xl font-bold tracking-tighter text-white">
            Where I&rsquo;ve built things.
          </h2>
          <p className="mt-4 max-w-2xl text-neutral-400 text-base sm:text-lg leading-relaxed">
            Three roles, three production AI/ML stacks — research to deployment.
          </p>
        </motion.div>

        <div className="mt-16 relative">
          {/* Vertical timeline line */}
          <div className="absolute left-3 md:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-cyan-400/40 via-white/10 to-transparent" />

          <ol className="space-y-12 md:space-y-16">
            {experiences.map((exp, idx) => (
              <motion.li
                key={`${exp.company}-${idx}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative pl-12 md:pl-16"
                data-testid={`experience-card-${idx}`}
              >
                {/* Dot */}
                <span className="absolute left-0 md:left-1 top-1.5 flex items-center justify-center h-7 w-7 rounded-full border border-white/15 bg-neutral-950">
                  <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse-soft" />
                </span>

                <div className="grid md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-3">
                    <p className="font-mono text-xs text-neutral-500 uppercase tracking-widest">
                      {exp.period}
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-neutral-500">
                      <MapPin className="h-3 w-3" />
                      {exp.location}
                    </p>
                  </div>

                  <div className="md:col-span-9">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-cyan-400 font-mono text-sm">
                      {exp.company}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {exp.bullets.map((b, i) => (
                        <li
                          key={i}
                          className="relative pl-5 text-neutral-300 text-sm sm:text-base leading-relaxed"
                        >
                          <span className="absolute left-0 top-2.5 h-px w-3 bg-neutral-700" />
                          {b}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {exp.stack.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.03] text-neutral-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
