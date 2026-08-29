export default function SkillBadge({ label }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/80 px-3 py-1 text-xs text-neutral-300">
      <span className="h-1.5 w-1.5 rounded-full bg-neutral-500"></span>
      {label}
    </span>
  );
}