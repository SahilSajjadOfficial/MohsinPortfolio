import { motion } from "framer-motion";
import { toolsData } from "../../data/toolsData";
import SectionHeading from "../ui/SectionHeading";
import { fadeUp, motionEase, revealViewport, stagger } from "../../lib/motion";

const toolCodes = ["DVR", "PR", "AE", "AU", "TVAI"];

export default function Tools() {
  return (
    <section id="tools" className="py-24 sm:py-32">
      <div className="rounded-[1.75rem] border border-white/10 bg-[#0d0d0b]/75 p-5 shadow-[0_30px_100px_rgba(0,0,0,0.3)] sm:p-8 lg:p-10">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <SectionHeading eyebrow="Post-production suite" title="A calibrated finishing pipeline." />
          <p className="max-w-sm text-xs leading-6 text-stone-500">A focused software stack selected for reliable handoffs, precise color, clean sound, and platform-ready delivery.</p>
        </div>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={revealViewport} className="divide-y divide-white/[0.08]">
          {toolsData.map((tool, index) => (
            <motion.article key={tool.id} variants={fadeUp} transition={{ duration: 0.5, ease: motionEase }} className="group grid gap-4 py-6 sm:grid-cols-[4rem_0.8fr_1fr] sm:items-center sm:gap-6">
              <span className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.03] font-mono text-[9px] text-stone-400 transition group-hover:border-amber-200/25 group-hover:text-amber-200">{toolCodes[index]}</span>
              <div><p className="font-mono text-[8px] uppercase tracking-[0.18em] text-stone-600">{tool.type}</p><h3 className="mt-1 text-base font-medium text-stone-100 sm:text-lg">{tool.name}</h3></div>
              <p className="text-xs leading-6 text-stone-500 sm:text-sm">{tool.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
