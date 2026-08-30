import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Button from "../ui/Button";
import SectionHeading from "../ui/SectionHeading";
import { fadeUp, motionEase, revealViewport } from "../../lib/motion";

const projectTypes = ["Commercial / Brand", "Event / Festival", "Fashion / Editorial", "Color Grading & Post"];
const budgetTiers = ["<$1,000", "$1,000 – $3,000", "$3,000 – $7,000", "$7,000+"];

function Field({ label, name, type = "text", placeholder, required = false }) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-[9px] uppercase tracking-[0.17em] text-stone-500">{label}{required && <span className="ml-1 text-amber-200" aria-hidden="true">*</span>}</span>
      <input className="field-control" name={name} type={type} placeholder={placeholder} required={required} aria-required={required} />
    </label>
  );
}

function ChoiceGroup({ legend, name, options, value, onChange, columns = "sm:grid-cols-2" }) {
  return (
    <fieldset>
      <legend className="mb-3 font-mono text-[9px] uppercase tracking-[0.17em] text-stone-500">{legend}</legend>
      <div className={`grid grid-cols-2 gap-2 ${columns}`}>
        {options.map((option) => (
          <label key={option} className={`cursor-pointer rounded-xl border px-3 py-2.5 text-center text-[11px] leading-4 transition ${value === option ? "border-amber-200/45 bg-amber-200/[0.08] text-amber-100" : "border-white/10 bg-white/[0.02] text-stone-500 hover:border-white/20 hover:text-stone-300"}`}>
            <input type="radio" name={name} value={option} checked={value === option} onChange={() => onChange(option)} className="sr-only" />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Contact() {
  const [selectedType, setSelectedType] = useState(projectTypes[0]);
  const [selectedBudget, setSelectedBudget] = useState(budgetTiers[1]);
  const [status, setStatus] = useState("idle");
  const resetTimer = useRef(null);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", "fd6a78da-590b-43b1-8017-2ccd55cfa8ba");
    formData.append("subject", `New Booking Inquiry from ${formData.get("name")}`);

    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error("Submission failed");
      setStatus("success");
      form.reset();
      setSelectedType(projectTypes[0]);
      setSelectedBudget(budgetTiers[1]);
      resetTimer.current = setTimeout(() => setStatus("idle"), 6000);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-28 sm:py-36">
      <SectionHeading eyebrow="Production dispatch" title="Have a story in mind? Let’s frame it." description="Share the essentials. You’ll receive a direct response about scope, availability, and the right production approach." align="center" />

      <div className="mt-14 grid overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0d0d0b]/80 shadow-[0_35px_120px_rgba(0,0,0,0.38)] lg:grid-cols-[0.7fr_1.3fr]">
        <motion.aside variants={fadeUp} initial="hidden" whileInView="visible" viewport={revealViewport} transition={{ duration: 0.65, ease: motionEase }} className="relative overflow-hidden border-b border-white/10 p-7 sm:p-9 lg:border-b-0 lg:border-r">
          <div className="absolute -left-20 top-12 h-60 w-60 rounded-full bg-amber-300/[0.08] blur-3xl" aria-hidden="true" />
          <div className="relative flex h-full flex-col">
            <div className="flex items-center justify-between"><span className="eyebrow">Direct line</span><span className="font-mono text-[8px] tracking-widest text-[#8bd9d4]">● ONLINE</span></div>
            <h3 className="display-type mt-10 text-4xl leading-none text-stone-100">Clear ideas.<br /><span className="italic text-stone-500">Fast replies.</span></h3>
            <p className="mt-5 max-w-xs text-xs leading-6 text-stone-500">Most inquiries receive a response within 12 hours. Dates are confirmed after scope and crew requirements are aligned.</p>

            <dl className="mt-12 space-y-6 text-sm">
              <div><dt className="font-mono text-[8px] uppercase tracking-[0.18em] text-stone-600">Email</dt><dd className="mt-1 break-all"><a href="mailto:engineermuhammadmohsin01@gmail.com" className="transition hover:text-amber-200">engineermuhammadmohsin01@gmail.com</a></dd></div>
              <div><dt className="font-mono text-[8px] uppercase tracking-[0.18em] text-stone-600">Phone</dt><dd className="mt-1"><a href="tel:+923351977718" className="transition hover:text-amber-200">+92 335 1977718</a></dd></div>
              <div><dt className="font-mono text-[8px] uppercase tracking-[0.18em] text-stone-600">Based in</dt><dd className="mt-1">Peshawar / Islamabad · Worldwide travel</dd></div>
            </dl>

            <div className="mt-12 border-t border-white/[0.08] pt-5 lg:mt-auto"><p className="font-mono text-[8px] uppercase tracking-[0.18em] text-stone-600">2026 production calendar</p><p className="mt-2 flex items-center gap-2 text-xs text-stone-300"><span className="h-2 w-2 rounded-full bg-[#8bd9d4] shadow-[0_0_10px_rgba(139,217,212,0.6)]" />Accepting new briefs</p></div>
          </div>
        </motion.aside>

        <motion.form onSubmit={handleSubmit} onChange={() => status === "error" && setStatus("idle")} aria-busy={status === "sending"} variants={fadeUp} initial="hidden" whileInView="visible" viewport={revealViewport} transition={{ duration: 0.65, delay: 0.08, ease: motionEase }} className="space-y-7 p-7 sm:p-9">
          <ChoiceGroup legend="01 · Project scope" name="project_scope" options={projectTypes} value={selectedType} onChange={setSelectedType} />
          <div className="grid gap-5 sm:grid-cols-2"><Field label="Name / organization" name="name" placeholder="Your name or company" required /><Field label="Email address" name="email" type="email" placeholder="you@company.com" required /></div>
          <div className="grid gap-5 sm:grid-cols-2"><Field label="Shoot location" name="location" placeholder="City or venue" /><Field label="Target date" name="date" type="date" /></div>
          <ChoiceGroup legend="02 · Estimated budget" name="budget_allocation" options={budgetTiers} value={selectedBudget} onChange={setSelectedBudget} columns="sm:grid-cols-4" />
          <label className="block"><span className="mb-2 block font-mono text-[9px] uppercase tracking-[0.17em] text-stone-500">Project brief and deliverables <span className="ml-1 text-amber-200" aria-hidden="true">*</span></span><textarea className="field-control min-h-32 resize-y" name="message" placeholder="Tell me about the story, audience, intended formats, and any references..." required aria-required="true" /></label>
          <input type="checkbox" name="botcheck" className="hidden" tabIndex="-1" autoComplete="off" />

          <div className="flex flex-col gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-h-5" aria-live="polite">
              <AnimatePresence mode="wait">
                {status === "success" && <motion.p key="success" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-xs text-[#8bd9d4]">✓ Inquiry received. I’ll be in touch shortly.</motion.p>}
                {status === "error" && <motion.p key="error" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert" className="text-xs text-[#f09a8d]">Couldn’t send. Please retry or use the direct email.</motion.p>}
                {status === "idle" && <motion.p key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[10px] text-stone-600">Required fields are marked with *</motion.p>}
              </AnimatePresence>
            </div>
            <Button type="submit" disabled={status === "sending"} className="w-full sm:w-auto">
              {status === "sending" ? <><span className="h-3 w-3 animate-spin rounded-full border border-current border-t-transparent" />Sending inquiry</> : <>Send inquiry <span aria-hidden="true">↗</span></>}
            </Button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
