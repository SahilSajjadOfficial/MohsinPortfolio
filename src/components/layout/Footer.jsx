export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-neutral-800 bg-neutral-950 py-12 text-neutral-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <div>
          <p className="text-sm font-medium text-neutral-200">
            Muhammad Mohsin · Visual Portfolio
          </p>
          <p className="text-xs text-neutral-500 mt-1">
            © {currentYear} All rights reserved by SAHIL SAJJAD.
          </p>
        </div>

        {/* Social / Direct Channels */}
        <div className="flex items-center gap-6 text-sm">
          <a
            href="https://www.instagram.com/mohsinn.01?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw=="
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-neutral-100"
          >
            Instagram
          </a>
          <a
            href="mailto:engineermuhammadmohsin01@gmail.com"
            className="transition-colors hover:text-neutral-100"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}