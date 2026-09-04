import { motion } from "framer-motion";
import { fadeUp, revealTransition, revealViewport } from "../../lib/motion";

export default function SectionHeading({ eyebrow, title, description, align = "left", headingId }) {
  const centered = align === "center";

  return (
    <motion.header
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      transition={revealTransition}
      className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={headingId} className="display-type mt-4 text-balance text-4xl leading-[1.02] text-stone-100 sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-sm leading-7 text-stone-400 sm:text-base">{description}</p>
      )}
    </motion.header>
  );
}
