import { motion } from "framer-motion";
import { shootsData } from "../../data/shootsData";
import SectionHeading from "../ui/SectionHeading";
import { fadeUp, motionEase, revealViewport, stagger } from "../../lib/motion";

export default function Shoots() {
  return (
    <section id="shoots" className="my-24 rounded-[1.75rem] border border-white/10 bg-[#0d0d0b]/95 px-5 py-16 shadow-[0_30px_100px_rgba(0,0,0,0.38)] sm:my-32 sm:px-8 sm:py-20 lg:px-10">
      <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow="Selected work · 2024—25" title="Stories built frame by frame." description="A field log spanning commercial launches, live performance, fashion, and high-pressure event production." />
          <div className="mt-10 hidden items-center gap-3 text-xs text-stone-500 lg:flex"><span className="h-2 w-2 rounded-full bg-[#8bd9d4] shadow-[0_0_12px_rgba(139,217,212,0.55)]" /><span>Production archive online</span></div>
        </div>

        <motion.ol variants={stagger} initial="hidden" whileInView="visible" viewport={revealViewport} className="border-t border-white/10">
          {shootsData.map((shoot, index) => (
            <motion.li key={shoot.id} variants={fadeUp} transition={{ duration: 0.6, ease: motionEase }} className="group relative border-b border-white/10 py-7 sm:py-9">
              <div className="grid gap-4 sm:grid-cols-[3.5rem_1fr_auto] sm:items-start sm:gap-6">
                <span className="font-mono text-[10px] tracking-[0.2em] text-stone-600">0{index + 1}</span>
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="text-xl font-medium tracking-tight text-stone-100 transition-colors group-hover:text-amber-100 sm:text-2xl">{shoot.title}</h3>
                    <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[8px] uppercase tracking-wider text-stone-500">{shoot.category}</span>
                  </div>
                  <p className="mt-2 text-sm text-[#8bd9d4]">{shoot.client}</p>
                  <div className="mt-5 grid gap-4 text-xs leading-6 text-stone-400 md:grid-cols-2">
                    <p><span className="mb-1 block font-mono text-[8px] uppercase tracking-[0.18em] text-stone-600">Role</span>{shoot.role}</p>
                    <p><span className="mb-1 block font-mono text-[8px] uppercase tracking-[0.18em] text-stone-600">Deliverables</span>{shoot.deliverables}</p>
                  </div>
                </div>
                <span className="font-mono text-xs text-amber-200/70">{shoot.year}</span>
              </div>
              <span className="absolute bottom-[-1px] left-0 h-px w-0 bg-amber-200/60 transition-[width] duration-500 group-hover:w-full" aria-hidden="true" />
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
