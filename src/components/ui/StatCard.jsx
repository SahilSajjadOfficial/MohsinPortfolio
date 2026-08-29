export default function StatCard({ value, label, description }) {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6">
      <span className="text-3xl sm:text-4xl font-extrabold text-white">{value}</span>
      <h3 className="mt-2 text-sm font-semibold text-neutral-200">{label}</h3>
      {description && <p className="mt-1 text-xs text-neutral-400">{description}</p>}
    </div>
  );
}