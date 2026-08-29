import { motion } from "framer-motion";

const navItems = [
  { name: "About", href: "#hero" },
  { name: "Metrics", href: "#stats" },
  { name: "Work Log", href: "#shoots" },
  { name: "Skills", href: "#skills" },
  { name: "Stack", href: "#tools" },
];

export default function Navbar() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 inset-x-0 z-50 flex justify-center px-4"
    >
      <nav className="flex items-center gap-1 sm:gap-2 rounded-full border border-white/10 bg-neutral-950/70 px-4 py-2 backdrop-blur-xl shadow-2xl shadow-black/60">
        <a
          href="#hero"
          className="mr-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-white"
        >
          <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
          Mohsin
        </a>

        <div className="hidden sm:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => scrollTo(item.href)}
              className="rounded-full px-3 py-1.5 text-xs text-neutral-400 transition hover:text-white hover:bg-white/5"
            >
              {item.name}
            </button>
          ))}
        </div>

        <button
          onClick={() => scrollTo("#contact")}
          className="ml-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-neutral-200"
        >
          Book
        </button>
      </nav>
    </motion.header>
  );
}