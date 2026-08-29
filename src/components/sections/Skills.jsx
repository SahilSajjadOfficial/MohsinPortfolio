import { motion } from "framer-motion";
import { skillsData } from "../../data/skillsData";

export default function Skills() {
  return (
    <section id="skills" className="py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-500">Capabilities</span>
        <h2 className="text-3xl font-extrabold uppercase text-white">Production Proficiencies</h2>
      </motion.div>

      <div className="mt-8 grid md:grid-cols-3 gap-4">
        {skillsData.map((group, index) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-white/5 bg-neutral-900/40 p-6 backdrop-blur-sm"
          >
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-300 border-b border-white/10 pb-3">
              {group.category}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {group.skills.map((skill) => (
                <li key={skill} className="flex items-center gap-2 text-xs text-neutral-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-neutral-500" />
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}