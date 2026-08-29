import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { statsData } from "../../data/statsData";

function Counter({ targetValue }) {
  const numericTarget = parseInt(targetValue.replace(/\D/g, ""), 10) || 0;
  const suffix = targetValue.replace(/[0-9]/g, "");
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1600;
    const stepTime = 16;
    const totalSteps = duration / stepTime;
    const stepIncrement = numericTarget / totalSteps;

    const timer = setInterval(() => {
      start += stepIncrement;
      if (start >= numericTarget) {
        setCount(numericTarget);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [numericTarget]);

  return <span>{count}{suffix}</span>;
}

export default function Stats() {
  return (
    <section id="stats" className="py-16">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statsData.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -6, borderColor: "rgba(255,255,255,0.25)" }}
            className="rounded-2xl border border-white/5 bg-neutral-900/40 p-6 backdrop-blur-sm transition-colors"
          >
            <div className="font-mono text-4xl sm:text-5xl font-black text-white">
              <Counter targetValue={item.value} />
            </div>
            <h3 className="mt-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-200">
              {item.label}
            </h3>
            <p className="mt-1 text-xs text-neutral-400 font-light leading-relaxed">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}