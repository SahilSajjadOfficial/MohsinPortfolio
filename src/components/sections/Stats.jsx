import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { statsData } from "../../data/statsData";
import { fadeUp, motionEase, stagger } from "../../lib/motion";

function Counter({ targetValue, active }) {
  const numericTarget = Number.parseInt(targetValue.replace(/\D/g, ""), 10) || 0;
  const suffix = targetValue.replace(/[0-9]/g, "");
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    if (reducedMotion) return undefined;
    let frame;
    const startedAt = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - startedAt) / 1200, 1);
      setCount(Math.floor(numericTarget * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, numericTarget, reducedMotion]);

  return <>{reducedMotion ? numericTarget : count}{suffix}</>;
}

export default function Stats() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <section ref={sectionRef} id="stats" aria-label="Production statistics" className="border-y border-white/10 py-5">
      <motion.div variants={stagger} initial="hidden" animate={isInView ? "visible" : "hidden"} className="grid grid-cols-2 lg:grid-cols-4">
        {statsData.map((item, index) => (
          <motion.article key={item.id} variants={fadeUp} transition={{ duration: 0.55, ease: motionEase }} className={`px-3 py-7 sm:px-6 ${index % 2 !== 0 ? "border-l border-white/10" : ""} ${index > 1 ? "border-t border-white/10 lg:border-t-0" : ""} ${index === 2 ? "lg:border-l" : ""}`}>
            <p className="display-type text-4xl text-stone-100 sm:text-5xl lg:text-6xl"><Counter targetValue={item.value} active={isInView} /></p>
            <h2 className="mt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-200/80">{item.label}</h2>
            <p className="mt-2 max-w-[13rem] text-xs leading-5 text-stone-500">{item.description}</p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
