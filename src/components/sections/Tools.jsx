import { motion } from "framer-motion";
import { toolsData } from "../../data/toolsData";

export default function Tools() {
  return (
    <section id="tools" className="py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-500">Software Suite</span>
        <h2 className="text-3xl font-extrabold uppercase text-white">Post-Production Tools</h2>
      </motion.div>

      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {toolsData.map((tool, index) => (
          <motion.div
            key={tool.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            whileHover={{ y: -5, borderColor: "rgba(255,255,255,0.25)" }}
            className="rounded-2xl border border-white/5 bg-neutral-900/40 p-6 backdrop-blur-sm transition-colors"
          >
            <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">{tool.type}</span>
            <h3 className="mt-1 text-lg font-bold text-white">{tool.name}</h3>
            <p className="mt-2 text-xs text-neutral-400 leading-relaxed">{tool.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}