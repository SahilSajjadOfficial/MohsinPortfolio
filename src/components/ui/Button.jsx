export default function Button({ children, href, variant = "primary", className = "", ...props }) {
  const base = "inline-flex items-center justify-center rounded-full text-xs font-semibold uppercase tracking-wider transition-all px-5 py-2.5";
  const styles = variant === "primary"
    ? "bg-neutral-100 text-neutral-950 hover:bg-neutral-300"
    : "border border-neutral-800 bg-neutral-900/60 text-neutral-200 hover:bg-neutral-800 hover:text-white";

  return href ? (
    <a href={href} className={`${base} ${styles} ${className}`} {...props}>{children}</a>
  ) : (
    <button className={`${base} ${styles} ${className}`} {...props}>{children}</button>
  );
}