import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { certifications } from "../data/mock";

export const Certifications = () => {
  return (
    <section
      id="certifications"
      className="relative py-24 md:py-32 border-t border-white/5"
      data-testid="certifications-section"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-400">
            // 05 — Certifications
          </p>
          <h2 className="font-display mt-4 text-4xl sm:text-5xl font-bold tracking-tighter text-white">
            Credentials.
          </h2>
        </motion.div>

        <div className="mt-12 grid md:grid-cols-2 gap-4">
          {certifications.map((c, idx) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex items-start gap-4 p-5 rounded-xl border border-white/10 bg-neutral-950/60 hover:border-white/25 transition-colors duration-300"
              data-testid={`cert-card-${idx}`}
            >
              <div className="flex-shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] text-cyan-400">
                <Award className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-base font-semibold text-white leading-tight">
                  {c.name}
                </h3>
                <p className="mt-1 text-sm text-neutral-400">{c.issuer}</p>
              </div>
              <span className="font-mono text-xs text-neutral-500 flex-shrink-0">
                {c.year}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
