import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Button from "../ui/Button";
import { motionEase } from "../../lib/motion";

const navItems = [
  { name: "About", href: "#hero" },
  { name: "Metrics", href: "#stats" },
  { name: "Work", href: "#shoots" },
  { name: "Brands", href: "#brand-collabs" },
  { name: "Clients", href: "#client-work" },
  { name: "Social", href: "#social-work" },
  { name: "University", href: "#university-club" },
  { name: "Craft", href: "#skills" },
  { name: "Toolkit", href: "#tools" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sections = navItems.map(({ href }) => document.querySelector(href)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-30% 0px -60%", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: motionEase }}
      className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6"
    >
      <nav aria-label="Main navigation" className="mx-auto max-w-[76rem] rounded-2xl border border-white/10 bg-[#0a0a08]/85 shadow-2xl shadow-black/30 backdrop-blur-xl">
        <div className="flex h-16 items-center justify-between px-4 sm:px-5">
          <a href="#hero" className="flex items-center gap-3 rounded-lg" onClick={() => setMenuOpen(false)}>
            <span className="grid h-8 w-8 place-items-center rounded-full border border-amber-200/25 bg-amber-200/[0.06] font-mono text-[10px] font-bold text-amber-200">MM</span>
            <span className="hidden sm:block">
              <span className="block text-xs font-semibold tracking-wide text-stone-100">Muhammad Mohsin</span>
              <span className="block font-mono text-[8px] uppercase tracking-[0.2em] text-stone-500">DP · Editor · Colorist</span>
            </span>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const active = activeSection === item.href.slice(1);
              return (
                <a key={item.name} href={item.href} aria-current={active ? "location" : undefined} className={`relative rounded-full px-3 py-2 text-[11px] font-medium transition-colors ${active ? "text-stone-100" : "text-stone-500 hover:text-stone-200"}`}>
                  {active && <motion.span layoutId="active-nav" className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]" transition={{ duration: 0.3, ease: motionEase }} />}
                  {item.name}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Button href="#contact" variant="secondary" className="hidden bg-[#151410] shadow-lg shadow-black/25 sm:inline-flex">Start a project <span aria-hidden="true">↗</span></Button>
            <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-stone-200 transition hover:border-white/25 hover:bg-white/[0.05] lg:hidden" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen((open) => !open)}>
              <span className="relative h-4 w-5" aria-hidden="true">
                <span className={`absolute left-0 top-1 h-px w-5 bg-current transition-transform ${menuOpen ? "translate-y-1 rotate-45" : ""}`} />
                <span className={`absolute bottom-1 left-0 h-px w-5 bg-current transition-transform ${menuOpen ? "-translate-y-1 -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div id="mobile-navigation" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: motionEase }} className="overflow-hidden lg:hidden">
              <div className="grid gap-1 border-t border-white/10 p-3 sm:grid-cols-2">
                {navItems.map((item, index) => (
                  <a key={item.name} href={item.href} onClick={() => setMenuOpen(false)} className="flex items-center justify-between rounded-xl px-3 py-3 text-sm text-stone-300 transition hover:bg-white/[0.05] hover:text-white">
                    <span>{item.name}</span><span className="font-mono text-[10px] text-stone-600">0{index + 1}</span>
                  </a>
                ))}
                <Button href="#contact" variant="secondary" onClick={() => setMenuOpen(false)} className="mt-2 w-full bg-[#151410] shadow-lg shadow-black/25 sm:hidden">Start a project</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
