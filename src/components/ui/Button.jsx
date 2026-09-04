import { motion } from "framer-motion";

export default function Button({ children, href, variant = "primary", className = "", ...props }) {
  const base = "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors focus-visible:outline-2 disabled:cursor-not-allowed disabled:opacity-50";
  const styles = variant === "primary"
    ? "bg-[#f3efe5] text-[#080807] hover:bg-[#e7b56a]"
    : variant === "stone"
      ? "bg-stone-500 text-white hover:bg-stone-600"
      : "border border-white/15 bg-white/[0.035] text-stone-200 hover:border-white/30 hover:bg-white/[0.07]";

  const motionProps = {
    whileHover: { y: -2 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.18 },
  };

  return href ? (
    <motion.a href={href} className={`${base} ${styles} ${className}`} {...motionProps} {...props}>{children}</motion.a>
  ) : (
    <motion.button className={`${base} ${styles} ${className}`} {...motionProps} {...props}>{children}</motion.button>
  );
}
