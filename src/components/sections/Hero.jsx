import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import profileImg from "../../assets/images/profile.jpg";
import Button from "../ui/Button";
import { fadeUp, motionEase, stagger } from "../../lib/motion";

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <section ref={sectionRef} id="hero" className="relative min-h-[760px] pb-24 pt-32 sm:pt-36 lg:flex lg:min-h-screen lg:items-center lg:py-32">
      <div className="grid w-full items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <motion.div variants={stagger} initial="hidden" animate="visible" className="relative z-10">
          <motion.div variants={fadeUp} transition={{ duration: 0.6, ease: motionEase }} className="flex items-center gap-3">
            <span className="h-px w-10 bg-stone-500" />
            <span className="eyebrow">Available for select productions · 2026</span>
          </motion.div>

          <motion.h1 variants={fadeUp} transition={{ duration: 0.75, ease: motionEase }} className="display-type mt-7 max-w-4xl text-[clamp(4.3rem,11vw,9.6rem)] leading-[0.78] text-stone-100">
            Light.
            <span className="ml-[0.18em] block italic text-stone-500">Motion.</span>
            <span className="block">Feeling.</span>
          </motion.h1>

          <motion.div variants={fadeUp} transition={{ duration: 0.65, ease: motionEase }} className="mt-9 grid max-w-2xl gap-6 border-t border-white/10 pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
            <p className="max-w-lg text-sm leading-7 text-stone-400 sm:text-base">
              Muhammad Mohsin is a director of photography and colorist shaping commercial films, live performances, and culture-led stories with purposeful images.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="#shoots" variant="stone"> View Selected work <span aria-hidden="true">↓</span></Button>
              <Button href="#contact" variant="secondary">Book a shoot</Button>
            </div>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, clipPath: "inset(12% 0 0 0 round 28px)" }} animate={{ opacity: 1, clipPath: "inset(0% 0 0 0 round 28px)" }} transition={{ duration: 1, delay: 0.15, ease: motionEase }} className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="absolute -inset-5 -z-10 rounded-[2.2rem] bg-amber-300/[0.05] blur-2xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-white/12 bg-stone-900 shadow-[0_35px_100px_rgba(0,0,0,0.48)]">
            <motion.img style={{ y: imageY }} src={profileImg} alt="Muhammad Mohsin, director of photography and colorist" width="1600" height="1512" fetchPriority="high" className="h-[108%] w-full object-cover object-[52%_38%] saturate-[0.78] contrast-[1.06]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-amber-100/[0.04]" />
            <div className="absolute inset-4 rounded-[1.2rem] border border-white/20" aria-hidden="true">
              <span className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25" />
              <span className="absolute left-1/2 top-1/2 h-px w-12 -translate-x-1/2 bg-white/20" />
              <span className="absolute left-1/2 top-1/2 h-12 w-px -translate-y-1/2 bg-white/20" />
            </div>
            <div className="absolute inset-x-7 bottom-7 flex items-end justify-between gap-4">
              <div><p className="font-mono text-[9px] uppercase tracking-[0.22em] text-stone-400">Current frame</p><p className="mt-1 text-sm font-medium text-stone-100">Peshawar · Islamabad · Worldwide</p></div>
              <div className="rounded-full border border-red-300/25 bg-black/35 px-3 py-1.5 font-mono text-[9px] tracking-widest text-red-200 backdrop-blur"><span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-red-400" />REC 4K</div>
            </div>
          </div>
          <div className="absolute -bottom-7 -left-3 rounded-xl border border-white/10 bg-[#0d0d0b]/90 px-4 py-3 backdrop-blur-xl sm:-left-8">
            <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-stone-500">Capture profile</p><p className="mt-1 text-xs text-stone-300">23.98 FPS · S-LOG3 · 10-BIT</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
