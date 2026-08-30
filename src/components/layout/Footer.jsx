export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#070706]">
      <div className="mx-auto max-w-[78rem] px-5 py-10 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <a href="#hero" className="display-type text-2xl text-stone-100">Muhammad Mohsin</a>
            <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-stone-600">Director of photography · Editor · Colorist</p>
          </div>
          <nav aria-label="Social links" className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-stone-400">
            <a href="https://www.instagram.com/mohsinn.01?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer" className="transition-colors hover:text-amber-200">Instagram <span aria-hidden="true">↗</span></a>
            <a href="mailto:engineermuhammadmohsin01@gmail.com" className="transition-colors hover:text-amber-200">Email <span aria-hidden="true">↗</span></a>
            <a href="#hero" className="transition-colors hover:text-amber-200">Back to top ↑</a>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-white/[0.07] pt-5 font-mono text-[8px] uppercase tracking-[0.15em] text-stone-700 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Muhammad Mohsin. All rights reserved.</p>
          <p>Built by Sahil Sajjad</p>
        </div>
      </div>
    </footer>
  );
}
