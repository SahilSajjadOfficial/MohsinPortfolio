import { motion } from "framer-motion";
import { shootsData } from "../../data/shootsData";

export default function Shoots() {
  return (
    <section id="shoots" className="py-20 relative">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14 text-left"
      >
        <span className="font-mono text-xs uppercase tracking-widest text-violet-400 font-semibold">
          Production Journey
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white mt-1">
          Event Coverage & Shoots
        </h2>
      </motion.div>

      {/* Timeline Wrapper */}
      <div className="relative">
        {shootsData.map((shoot, idx) => (
          <motion.div
            key={shoot.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="relative flex items-start gap-6 sm:gap-8 pb-12 last:pb-0"
          >
            {/* Continuous Vertical Beam Line */}
            {idx !== shootsData.length - 1 && (
              <div className="absolute left-[17px] top-10 bottom-0 w-[2px] bg-gradient-to-b from-violet-500/50 via-violet-500/20 to-transparent pointer-events-none" />
            )}

            {/* Glowing Concentric Node */}
            <div className="relative flex-shrink-0 flex items-center justify-center w-9 h-9 mt-1">
              {/* Outer Neon Glow */}
              <div className="absolute inset-0 rounded-full bg-violet-600/30 blur-md animate-pulse" />

              {/* Outer Ring */}
              <div className="absolute inset-0 rounded-full border-2 border-violet-500 bg-neutral-950 shadow-[0_0_15px_rgba(139,92,246,0.6)]" />

              {/* Inner Middle Ring */}
              <div className="w-5 h-5 rounded-full border border-violet-300 bg-violet-900/60" />

              {/* Center Dot */}
              <div className="absolute w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_8px_#67e8f9]" />
            </div>

            {/* Timeline Card */}
            <div className="flex-1 rounded-2xl border border-white/5 bg-neutral-900/40 p-6 sm:p-7 backdrop-blur-md transition-all duration-300 hover:border-violet-500/30 hover:bg-neutral-900/60 hover:shadow-[0_0_30px_-10px_rgba(139,92,246,0.15)]">
              {/* Card Header: Title + Date Badge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {shoot.title}
                </h3>
                <span className="self-start sm:self-auto inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-violet-300">
                  {shoot.year}
                </span>
              </div>

              {/* Sub-Header: Role & Client */}
              <div className="mt-1">
                <span className="text-sm font-medium text-sky-400">
                  {shoot.client}
                </span>
                <span className="text-xs text-neutral-500"> — {shoot.category}</span>
              </div>

              {/* Bullet Points */}
              <ul className="mt-5 space-y-2.5 text-xs sm:text-sm text-neutral-300">
                <li className="flex items-start gap-2.5 leading-relaxed">
                  <span className="text-violet-400 text-xs mt-0.5 select-none">▹</span>
                  <span>
                    Executed full on-set cinematography and multi-angle camera framing as <strong className="text-white font-medium">{shoot.role}</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 leading-relaxed">
                  <span className="text-violet-400 text-xs mt-0.5 select-none">▹</span>
                  <span>
                    Managed color grading pipeline and master exports: <span className="text-neutral-400">{shoot.deliverables}</span>.
                  </span>
                </li>
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}