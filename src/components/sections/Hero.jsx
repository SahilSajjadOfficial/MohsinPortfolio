import { motion } from "framer-motion";
import profileImg from "../../assets/images/profile.jpg";

export default function Hero() {
  return (
    <section id="hero" className="relative pt-32 pb-16 overflow-hidden">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Column Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7 space-y-6 text-left"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md text-[11px] font-mono tracking-widest text-neutral-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            DIRECTOR OF PHOTOGRAPHY & COLORIST
          </div>

          <h1 className="text-5xl sm:text-7xl font-black uppercase tracking-tight text-white leading-[1.05]">
            Crafting <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-200 via-neutral-400 to-neutral-700">
              Moving Visuals.
            </span>
          </h1>

          <p className="max-w-xl text-neutral-400 text-sm sm:text-base leading-relaxed">
            Framing high-energy commercial campaigns, music visuals, and live event productions. Specialized in high-dynamic-range color grading and intentional pacing.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="#shoots"
              className="rounded-full bg-white px-7 py-3 text-xs font-bold uppercase tracking-widest text-black shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            >
              Documented Work ↓
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              className="rounded-full border border-white/10 bg-white/[0.04] px-7 py-3 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-sm hover:border-white/20"
            >
              Initiate Booking
            </motion.a>
          </div>
        </motion.div>

        {/* Right Column: Viewfinder Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 bg-neutral-900 shadow-2xl group">
            {/* Viewfinder Target Brackets */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-white/50 z-10 pointer-events-none" />
            <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-white/50 z-10 pointer-events-none" />
            <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-white/50 z-10 pointer-events-none" />
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-white/50 z-10 pointer-events-none" />

            <img
              src={profileImg}
              alt="Mohsin"
              className="w-full h-full object-cover grayscale contrast-125 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-transparent to-transparent pointer-events-none" />

            <div className="absolute bottom-4 inset-x-4 z-10 flex justify-between items-center text-[10px] font-mono text-neutral-300 bg-neutral-900/60 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10">
              <span className="flex items-center gap-1.5 text-rose-400">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-ping" />
                REC 4K
              </span>
              <span>23.98 FPS · S-LOG3</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}