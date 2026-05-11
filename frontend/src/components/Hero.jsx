import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import { profile, tickerWords } from "../data/mock";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export const Hero = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28"
      data-testid="hero-section"
    >
      {/* Background grid + radial fade */}
      <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />
      <div className="absolute inset-0 radial-fade pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* LEFT */}
        <div className="lg:col-span-7">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur"
            data-testid="hero-status-badge"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-60 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-300">
              Available for AI/ML Engineering Roles
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-display mt-8 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter text-white leading-[0.95] text-balance"
            data-testid="hero-name"
          >
            {profile.name}
            <span className="text-cyan-400">.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-5 font-serif text-2xl sm:text-3xl text-neutral-200 italic"
            data-testid="hero-title"
          >
            {profile.title}
            <span className="not-italic font-mono text-base text-neutral-500"> // </span>
            <span className="font-display not-italic text-xl sm:text-2xl text-neutral-400 font-medium">
              {profile.subtitle}
            </span>
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-6 max-w-2xl text-base sm:text-lg text-neutral-400 leading-relaxed"
            data-testid="hero-intro"
          >
            {profile.hero.intro}
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-3 max-w-2xl font-mono text-xs sm:text-sm text-neutral-500 leading-relaxed"
          >
            {profile.hero.stack}
          </motion.p>

          {/* Meta row */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={5}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-neutral-400"
          >
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-cyan-400" />
              {profile.location}
            </span>
            <span className="font-mono text-xs text-neutral-500">
              MS Data Science · UAB · GPA 4.0
            </span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={6}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 bg-white text-black hover:bg-neutral-200 transition-colors duration-200 px-5 py-3 rounded-full text-sm font-medium"
              data-testid="hero-view-projects-btn"
            >
              View Projects
              <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform duration-200" />
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-cyan-400 hover:text-cyan-400 text-white transition-colors duration-200 px-5 py-3 rounded-full text-sm font-medium"
              data-testid="hero-resume-btn"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center justify-center h-11 w-11 border border-white/10 hover:border-white/30 rounded-full text-neutral-300 hover:text-white transition-colors duration-200"
              data-testid="hero-linkedin-btn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center justify-center h-11 w-11 border border-white/10 hover:border-white/30 rounded-full text-neutral-300 hover:text-white transition-colors duration-200"
              data-testid="hero-github-btn"
            >
              <Github className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        {/* RIGHT — Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative"
        >
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto">
            {/* Cyan glow behind */}
            <div className="absolute -inset-8 bg-cyan-500/[0.06] blur-3xl rounded-full" />
            {/* Frame */}
            <div className="relative h-full w-full rounded-2xl overflow-hidden border border-white/10 bg-neutral-950">
              <img
                src={profile.photoUrl}
                alt={profile.name}
                className="h-full w-full object-cover grayscale contrast-110 brightness-90"
                data-testid="hero-profile-photo"
              />
              {/* Vignette + grid overlay */}
              <div className="absolute inset-0 grid-bg opacity-20 mix-blend-screen pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              {/* Corner brackets */}
              <span className="absolute top-3 left-3 h-3 w-3 border-t border-l border-cyan-400/70" />
              <span className="absolute top-3 right-3 h-3 w-3 border-t border-r border-cyan-400/70" />
              <span className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-cyan-400/70" />
              <span className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-cyan-400/70" />

              {/* Info card */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between px-3 py-2 rounded-lg bg-black/60 backdrop-blur border border-white/10">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-cyan-400">
                    Engineer.profile
                  </p>
                  <p className="font-display text-sm text-white font-semibold">
                    Meghashyam A.
                  </p>
                </div>
                <div className="text-right font-mono text-[10px] text-neutral-400">
                  <p>v3.0 · AI/ML</p>
                  <p className="text-neutral-500">since 2022</p>
                </div>
              </div>
            </div>

            {/* Floating metric chip */}
            <div className="absolute -left-4 top-12 hidden sm:flex flex-col gap-1 px-3 py-2 rounded-md bg-neutral-950/90 border border-white/10 backdrop-blur shadow-xl">
              <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                inference / s
              </span>
              <span className="font-mono text-xl font-semibold text-cyan-400">
                3×
              </span>
            </div>
            <div className="absolute -right-4 bottom-20 hidden sm:flex flex-col gap-1 px-3 py-2 rounded-md bg-neutral-950/90 border border-white/10 backdrop-blur shadow-xl">
              <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                p50 latency
              </span>
              <span className="font-mono text-xl font-semibold text-cyan-400">
                −74%
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Marquee ticker */}
      <div className="relative mt-20 md:mt-28 border-y border-white/5 bg-black/40 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap py-3">
          {[...tickerWords, ...tickerWords].map((w, i) => (
            <span
              key={i}
              className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-500 mx-8 inline-flex items-center gap-8"
            >
              {w}
              <span className="text-cyan-400/40">●</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
