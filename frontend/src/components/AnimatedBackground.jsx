import { motion } from "framer-motion";

/**
 * AnimatedBackground - colorful blurred blobs + grid + noise
 * Renders behind page content. Pointer-events none.
 */
export const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Base color */}
      <div className="absolute inset-0 bg-[#07061A]" />

      {/* Aurora wash */}
      <div className="absolute inset-0 bg-aurora opacity-90" />

      {/* Blobs */}
      <motion.div
        aria-hidden
        className="absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full bg-violet-600/30 blur-[120px] animate-blob-1"
      />
      <motion.div
        aria-hidden
        className="absolute top-32 -right-24 h-[460px] w-[460px] rounded-full bg-cyan-400/25 blur-[110px] animate-blob-2"
      />
      <motion.div
        aria-hidden
        className="absolute top-[55%] left-[35%] h-[480px] w-[480px] rounded-full bg-pink-500/20 blur-[120px] animate-blob-3"
      />
      <motion.div
        aria-hidden
        className="absolute -bottom-24 right-1/4 h-[420px] w-[420px] rounded-full bg-indigo-500/25 blur-[110px] animate-blob-1"
      />
      <motion.div
        aria-hidden
        className="absolute top-[120%] left-1/2 h-[420px] w-[420px] rounded-full bg-fuchsia-500/20 blur-[120px] animate-blob-2"
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-soft opacity-60" />

      {/* Soft top gradient for nav contrast */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#07061A]/80 to-transparent" />

      {/* Noise */}
      <div className="absolute inset-0 noise" />
    </div>
  );
};
