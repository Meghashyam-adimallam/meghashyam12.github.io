import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { education } from "../data/mock";

export const Education = () => {
  return (
    <section
      id="education"
      className="relative py-24 md:py-32 border-t border-white/5"
      data-testid="education-section"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-400">
            // 06 — Education
          </p>
          <h2 className="font-display mt-4 text-4xl sm:text-5xl font-bold tracking-tighter text-white">
            Academic background.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-12 grid lg:grid-cols-12 gap-6 p-6 sm:p-10 rounded-2xl border border-white/10 bg-neutral-950/60"
          data-testid="education-card"
        >
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] text-cyan-400">
                <GraduationCap className="h-5 w-5" />
              </div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                Graduate School
              </p>
            </div>
            <h3 className="font-display mt-5 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              {education.school}
            </h3>
            <p className="mt-2 font-serif italic text-xl text-neutral-300">
              {education.degree}
            </p>
            <p className="mt-3 inline-flex items-center gap-2 text-sm text-neutral-500">
              <MapPin className="h-3.5 w-3.5" />
              {education.location} · {education.period}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {education.focus.map((f) => (
                <span
                  key={f}
                  className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.03] text-neutral-300"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-between gap-6">
            <div className="w-full lg:text-right">
              <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                GPA
              </p>
              <p className="font-display text-6xl font-bold text-white mt-2 leading-none">
                {education.gpa.split(" / ")[0]}
                <span className="text-cyan-400">.</span>
              </p>
              <p className="font-mono text-xs text-neutral-500 mt-1 lg:text-right">
                of {education.gpa.split(" / ")[1]}
              </p>
            </div>

            <div className="w-full lg:text-right">
              <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                status
              </p>
              <p className="mt-1 inline-flex items-center gap-2 text-sm text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse-soft" />
                In Progress · Class of 2026
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
