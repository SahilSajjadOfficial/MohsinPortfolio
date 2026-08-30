import { motion } from "framer-motion";
import { skillsData } from "../../data/skillsData";
import SectionHeading from "../ui/SectionHeading";
import { fadeUp, motionEase, revealViewport, stagger } from "../../lib/motion";

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32">
      <SectionHeading eyebrow="The craft" title="Technical fluency. Human instinct." description="From first light to final export, every phase is approached as part of one visual language." align="center" />
      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={revealViewport} className="mt-14 grid gap-4 md:grid-cols-3">
        {skillsData.map((group, index) => (
          <motion.article key={group.category} variants={fadeUp} transition={{ duration: 0.6, ease: motionEase }} whileHover={{ y: -5 }} className="surface relative overflow-hidden rounded-[1.5rem] p-6 sm:p-7">
            <div className="absolute right-5 top-4 display-type text-5xl text-white/[0.035]">0{index + 1}</div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-amber-200/20 bg-amber-200/[0.05] font-mono text-[10px] text-amber-200">0{index + 1}</div>
            <h3 className="mt-8 text-lg font-medium text-stone-100">{group.category}</h3>
            <ul className="mt-5 space-y-0 divide-y divide-white/[0.07]">
              {group.skills.map((skill) => <li key={skill} className="flex items-center gap-3 py-3 text-xs leading-5 text-stone-400"><span className="h-px w-3 bg-stone-600" />{skill}</li>)}
            </ul>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
