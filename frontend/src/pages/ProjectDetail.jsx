import { useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { projects, profile } from "../data/mock";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) return <Navigate to="/" replace />;

  const idx = projects.findIndex((p) => p.id === id);
  const next = projects[(idx + 1) % projects.length];
  const cs = project.caseStudy;

  return (
    <div className="relative min-h-screen bg-[#050505] text-white overflow-x-hidden">
      <Navbar />

      <main>
        {/* HERO */}
        <section
          className="relative pt-32 pb-16 md:pt-40 md:pb-20"
          data-testid={`case-study-hero-${project.id}`}
        >
          <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />
          <div className="absolute inset-0 radial-fade pointer-events-none" />

          <div className="relative max-w-5xl mx-auto px-6 md:px-10">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0}
            >
              <Link
                to="/#projects"
                className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors duration-200"
                data-testid="case-study-back"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to all projects
              </Link>
            </motion.div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="mt-10 font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-400"
            >
              // Case Study {project.index} — {project.category}
            </motion.p>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="font-display mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter text-white leading-[1.02] text-balance"
              data-testid="case-study-title"
            >
              {project.title}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-6 font-serif italic text-xl sm:text-2xl text-neutral-300 max-w-3xl leading-snug"
            >
              {cs.tagline}
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-10 grid sm:grid-cols-3 gap-px bg-white/5 rounded-xl overflow-hidden border border-white/5"
            >
              <div className="bg-neutral-950 p-5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                  Role
                </p>
                <p className="mt-2 text-white font-medium text-sm">{cs.role}</p>
              </div>
              <div className="bg-neutral-950 p-5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                  Year
                </p>
                <p className="mt-2 text-white font-medium text-sm">{cs.year}</p>
              </div>
              <div className="bg-neutral-950 p-5 flex items-center justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                    Source
                  </p>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-white font-medium text-sm hover:text-cyan-400 transition-colors"
                    data-testid="case-study-github"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Hero image */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={5}
              className="mt-12 relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 bg-black"
            >
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover grayscale contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/70 via-black/10 to-transparent" />
              <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-widest text-cyan-400">
                {project.category}
              </span>
              <span className="absolute bottom-6 left-6 font-mono text-7xl sm:text-8xl font-bold text-white/12">
                {project.index}
              </span>
            </motion.div>
          </div>
        </section>

        {/* METRICS BAR */}
        <section
          className="relative py-12 border-y border-white/5 bg-neutral-950/40"
          data-testid="case-study-metrics"
        >
          <div className="max-w-5xl mx-auto px-6 md:px-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-400 mb-6">
              // Outcomes
            </p>
            <div className={`grid grid-cols-2 ${project.metrics.length >= 4 ? "md:grid-cols-4" : "md:grid-cols-3"} gap-px bg-white/5 rounded-xl overflow-hidden border border-white/5`}>
              {project.metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="bg-neutral-950 p-5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                    {m.label}
                  </p>
                  <p className="font-mono mt-2 text-3xl font-bold text-cyan-400 leading-tight">
                    {m.value}
                  </p>
                  <p className="font-mono text-[10px] text-neutral-600 mt-1">
                    {m.caption}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* PROBLEM */}
        <section className="relative py-20 md:py-24">
          <div className="max-w-5xl mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-400">
                // 01
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tighter text-white">
                The problem
              </h2>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-9 text-neutral-300 text-lg leading-relaxed"
              data-testid="case-study-problem"
            >
              {cs.problem}
            </motion.p>
          </div>
        </section>

        {/* ARCHITECTURE */}
        <section className="relative py-20 md:py-24 border-t border-white/5">
          <div className="max-w-5xl mx-auto px-6 md:px-10">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-400">
                  // 02
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tighter text-white">
                  Architecture
                </h2>
                <p className="mt-4 text-sm text-neutral-400 leading-relaxed">
                  The data flow from request to response — each node owns one
                  responsibility.
                </p>
              </div>

              <div className="lg:col-span-9">
                <div className="rounded-2xl border border-white/10 bg-neutral-950/60 p-6 sm:p-8">
                  <ol
                    className="space-y-3"
                    data-testid="case-study-architecture"
                  >
                    {cs.architecture.map((step, i) => (
                      <motion.li
                        key={step.node}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.5,
                          delay: i * 0.06,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="grid grid-cols-[40px_1fr] sm:grid-cols-[60px_220px_1fr] items-center gap-4"
                      >
                        <span className="font-mono text-xs text-neutral-500">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-white/10 bg-white/[0.03]">
                          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                          <span className="font-mono text-xs sm:text-sm text-white">
                            {step.node}
                          </span>
                        </div>
                        <span className="text-sm text-neutral-400">
                          {step.note}
                        </span>
                      </motion.li>
                    ))}
                  </ol>

                  {/* Flow arrows hint */}
                  <p className="mt-6 pt-5 border-t border-white/5 font-mono text-[10px] uppercase tracking-widest text-neutral-600">
                    flow ⟶ each step measured, observable, replaceable
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DECISIONS */}
        <section className="relative py-20 md:py-24 border-t border-white/5">
          <div className="max-w-5xl mx-auto px-6 md:px-10">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-400">
                  // 03
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tighter text-white">
                  Key decisions
                </h2>
                <p className="mt-4 text-sm text-neutral-400 leading-relaxed">
                  Engineering choices — and the tradeoffs behind them.
                </p>
              </div>

              <div className="lg:col-span-9 space-y-4">
                {cs.decisions.map((d, i) => (
                  <motion.div
                    key={d.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      delay: i * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group rounded-xl border border-white/10 bg-neutral-950/60 p-5 sm:p-6 hover:border-white/25 transition-colors duration-300"
                    data-testid={`case-study-decision-${i}`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-neutral-500">
                        D{i + 1}
                      </span>
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-white tracking-tight">
                        {d.title}
                      </h3>
                    </div>
                    <p className="mt-3 pl-8 text-neutral-300 text-sm sm:text-base leading-relaxed">
                      {d.body}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* RESULTS */}
        <section className="relative py-20 md:py-24 border-t border-white/5">
          <div className="max-w-5xl mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-400">
                // 04
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tighter text-white">
                Results
              </h2>
            </div>

            <ul
              className="lg:col-span-9 space-y-3"
              data-testid="case-study-results"
            >
              {cs.results.map((r, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="flex items-start gap-3 text-neutral-200 text-base sm:text-lg leading-relaxed"
                >
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                  {r}
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        {/* LESSONS + WHAT NEXT */}
        <section className="relative py-20 md:py-24 border-t border-white/5">
          <div className="max-w-5xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl border border-white/10 bg-neutral-950/60 p-6 sm:p-8"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-400">
                // What I learned
              </p>
              <p className="font-serif mt-4 text-xl sm:text-2xl italic text-neutral-200 leading-snug">
                {cs.lessons}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="rounded-2xl border border-white/10 bg-neutral-950/60 p-6 sm:p-8"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-400">
                // What&rsquo;s next
              </p>
              <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed">
                {cs.whatNext}
              </p>
            </motion.div>
          </div>
        </section>

        {/* STACK + NEXT PROJECT */}
        <section className="relative py-20 md:py-24 border-t border-white/5">
          <div className="max-w-5xl mx-auto px-6 md:px-10">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500 mr-2">
                Stack:
              </p>
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="font-mono text-xs px-2.5 py-1 rounded border border-white/10 bg-white/[0.03] text-neutral-300"
                >
                  {s}
                </span>
              ))}
            </div>

            <Link
              to={`/projects/${next.id}`}
              className="mt-14 group block rounded-2xl border border-white/10 bg-neutral-950/60 hover:border-white/25 transition-colors duration-300 p-6 sm:p-10"
              data-testid="case-study-next-link"
            >
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-400">
                    Next case study {next.index}
                  </p>
                  <h3 className="font-display mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-tight">
                    {next.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-white group-hover:text-cyan-400 transition-colors">
                  Read
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform duration-200" />
                </span>
              </div>
            </Link>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-8 border-t border-white/5">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors duration-200"
                data-testid="case-study-back-home"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to portfolio
              </Link>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 bg-white text-black hover:bg-neutral-200 transition-colors duration-200 px-5 py-2.5 rounded-full text-sm font-medium"
              >
                Get in touch
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
