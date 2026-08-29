import { useState } from "react";
import { motion } from "framer-motion";

const projectTypes = [
  "Commercial / Brand",
  "Music Video",
  "Event / Festival",
  "Fashion / Editorial",
  "Color Grading & Post",
];

const budgetTiers = ["<$1,000", "$1,000 – $3,000", "$3,000 – $7,000", "$7,000+"];

export default function Contact() {
  const [selectedType, setSelectedType] = useState("Commercial / Brand");
  const [selectedBudget, setSelectedBudget] = useState("$1,000 – $3,000");
  const [status, setStatus] = useState("idle"); // "idle" | "sending" | "success" | "error"

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const formData = new FormData(e.target);
    formData.append("access_key", "fd6a78da-590b-43b1-8017-2ccd55cfa8ba");
    formData.append("project_scope", selectedType);
    formData.append("budget_allocation", selectedBudget);
    formData.append("subject", `New Booking Inquiry from ${formData.get("name")}`);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        e.target.reset();
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-violet-600/[0.07] blur-[150px] pointer-events-none rounded-full" />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14 text-center space-y-3"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-[11px] font-mono uppercase tracking-widest text-violet-300">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse" />
          Production Dispatch
        </div>
        <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white">
          Book a Shoot / Inquire
        </h2>
        <p className="text-sm text-neutral-400 max-w-lg mx-auto leading-relaxed">
          Lock in dates for event coverage, brand campaigns, or direct post-production finishing.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Card: Direct Comms */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-4 rounded-3xl border border-white/10 bg-neutral-900/40 p-7 backdrop-blur-xl relative overflow-hidden"
        >
          <div className="absolute top-4 right-4 text-xs font-mono text-neutral-600 select-none">
            [REC // 00:00]
          </div>

          <h3 className="text-lg font-bold text-white uppercase tracking-tight">Direct Comms</h3>
          <p className="mt-1 text-xs text-neutral-400">Average response window within 12 hours.</p>

          <div className="mt-8 space-y-6 text-xs font-mono">
            <div>
              <span className="text-[10px] text-neutral-500 uppercase tracking-widest block">Electronic Mail</span>
              <a href="mailto:engineermuhammadmohsin01@gmail.com" className="text-sm font-sans font-medium text-white hover:text-violet-400 transition-colors">
                engineermuhammadmohsin01@gmail.com
              </a>
            </div>

            <div>
              <span className="text-[10px] text-neutral-500 uppercase tracking-widest block">Direct Channel</span>
              <span className="text-sm font-sans font-medium text-neutral-300">+92 3351977718</span>
            </div>

            <div>
              <span className="text-[10px] text-neutral-500 uppercase tracking-widest block">Base Location</span>
              <span className="text-sm font-sans font-medium text-neutral-300">Peshawar / Islamabad · Worldwide Travel</span>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-neutral-400">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Calendar Open
            </span>
            <span className="text-neutral-500">2026 Season</span>
          </div>
        </motion.div>

        {/* Right Card: Live Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-8 rounded-3xl border border-white/10 bg-neutral-900/50 p-7 sm:p-9 backdrop-blur-xl shadow-2xl space-y-6 text-left"
        >
          {/* 01. Scope Chips */}
          <div>
            <label className="block text-xs font-mono font-bold uppercase tracking-wider text-neutral-300 mb-3">
              01. Select Project Scope
            </label>
            <div className="flex flex-wrap gap-2">
              {projectTypes.map((type) => {
                const isSelected = selectedType === type;
                return (
                  <button
                    type="button"
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                      isSelected
                        ? "bg-violet-600 text-white shadow-[0_0_15px_rgba(139,92,246,0.5)] border border-violet-400"
                        : "border border-white/10 bg-white/[0.03] text-neutral-400 hover:text-white hover:border-white/20"
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Client Details */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-mono text-neutral-400 uppercase tracking-wider mb-2">
                Name / Organization
              </label>
              <input
                name="name"
                type="text"
                placeholder="e.g. Red Bull / Bilal Khan"
                required
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-neutral-600 outline-none transition focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-neutral-400 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                name="email"
                type="email"
                placeholder="client@studio.com"
                required
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-neutral-600 outline-none transition focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50"
              />
            </div>
          </div>

          {/* Location & Dates */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-mono text-neutral-400 uppercase tracking-wider mb-2">
                Shoot Location (City / Venue)
              </label>
              <input
                name="location"
                type="text"
                placeholder="e.g. Islamabad / On-Location"
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-neutral-600 outline-none transition focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-neutral-400 uppercase tracking-wider mb-2">
                Estimated Target Date
              </label>
              <input
                name="date"
                type="date"
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-neutral-300 outline-none transition focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50 [color-scheme:dark]"
              />
            </div>
          </div>

          {/* 02. Budget */}
          <div>
            <label className="block text-xs font-mono font-bold uppercase tracking-wider text-neutral-300 mb-2">
              02. Estimated Budget Allocation
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {budgetTiers.map((tier) => (
                <button
                  type="button"
                  key={tier}
                  onClick={() => setSelectedBudget(tier)}
                  className={`rounded-xl py-2 px-3 text-center text-xs font-mono font-medium transition-all ${
                    selectedBudget === tier
                      ? "border border-cyan-400/80 bg-cyan-950/40 text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.25)]"
                      : "border border-white/5 bg-white/[0.02] text-neutral-400 hover:text-neutral-200 hover:border-white/15"
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>

          {/* Message / Brief */}
          <div>
            <label className="block text-[11px] font-mono text-neutral-400 uppercase tracking-wider mb-2">
              Project Brief & Desired Deliverables
            </label>
            <textarea
              name="message"
              rows="3"
              placeholder="Outline the narrative, expected cutdowns (4K Master, Reels), and any specific moodboard ideas..."
              required
              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-neutral-600 outline-none transition focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50 resize-none"
            />
          </div>

          {/* Submit Action */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={status === "sending"}
            className="w-full relative group overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-500 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-[0_0_25px_rgba(139,92,246,0.4)] transition-all disabled:opacity-50 cursor-pointer"
          >
            {status === "sending" && "Transmitting..."}
            {status === "success" && "✓ Received. We will reach out shortly."}
            {status === "error" && "✕ Transmission failed. Please try again or email directly."}
            {status === "idle" && (
              <span className="flex items-center justify-center gap-2">
                Transmit Booking Inquiry
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            )}
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}