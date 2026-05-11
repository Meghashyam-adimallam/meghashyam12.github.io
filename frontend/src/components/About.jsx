import { motion } from "framer-motion";
import { profile } from "../data/mock";

const SectionHeader = ({ eyebrow, title, subtitle }) => (
  <div className="max-w-3xl">
    <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-400">
      {eyebrow}
    </p>
    <h2 className="font-display mt-4 text-4xl sm:text-5xl font-bold tracking-tighter text-white text-balance">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-4 text-neutral-400 text-base sm:text-lg leading-relaxed max-w-2xl">
        {subtitle}
      </p>
    )}
  </div>
);

export const About = () => {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32 border-t border-white/5"
      data-testid="about-section"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeader
            eyebrow="// 01 — About"
            title="Production AI, end to end."
            subtitle="What I do, how I think, and what I optimize for."
          />
        </motion.div>

        <div className="mt-16 grid lg:grid-cols-12 gap-10">
          {/* Left — paragraphs */}
          <div className="lg:col-span-8 space-y-6 text-neutral-300 text-base sm:text-lg leading-relaxed">
            {profile.about.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                data-testid={`about-paragraph-${i}`}
              >
                {para}
              </motion.p>
            ))}
          </div>

          {/* Right — focus card */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-4"
          >
            <div className="sticky top-24 rounded-xl border border-white/10 bg-neutral-950/60 p-6 backdrop-blur">
              <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                Currently optimizing for
              </p>
              <ul className="mt-5 space-y-3">
                {[
                  ["Latency", "p50 inference under load"],
                  ["Throughput", "tokens/sec on commodity GPUs"],
                  ["Faithfulness", "RAG grounding & NLI verification"],
                  ["Cost", "$/1K requests in production"],
                ].map(([k, v]) => (
                  <li
                    key={k}
                    className="flex items-start justify-between gap-4 py-2 border-b border-white/5 last:border-b-0"
                  >
                    <span className="font-display text-sm text-white font-medium">
                      {k}
                    </span>
                    <span className="text-right text-xs text-neutral-500 max-w-[55%]">
                      {v}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 grid grid-cols-2 gap-3 pt-4 border-t border-white/5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                    Years
                  </p>
                  <p className="font-display text-2xl text-white font-bold mt-1">
                    3+
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                    Projects shipped
                  </p>
                  <p className="font-display text-2xl text-white font-bold mt-1">
                    10+
                  </p>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};
