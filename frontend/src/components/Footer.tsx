const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-10 text-sm text-slate-600 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="space-y-2">
          <div className="text-base font-semibold text-slate-900">Baxar</div>
          <div>info@baxar.az | +994 XX XXX XX XX</div>
          <div className="text-xs text-slate-400">© 2026 Baxar</div>
        </div>
        <div className="flex flex-wrap gap-4">
          <a href="#" className="hover:text-brand-700">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-brand-700">
            Terms of Service
          </a>
          <a href="/contact" className="hover:text-brand-700">
            Contact
          </a>
        </div>
        <div className="flex items-center gap-3">
          <a href="#" aria-label="LinkedIn" className="rounded-full border border-slate-200 p-2 hover:border-brand-300">
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-slate-600">
              <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm-1.5 6.5h3v10h-3v-10Zm5.5 0h2.9v1.4h.1c.4-.7 1.4-1.6 2.9-1.6 3.1 0 3.7 2 3.7 4.7v5.5h-3v-4.9c0-1.2 0-2.7-1.7-2.7-1.7 0-2 1.3-2 2.6v5h-2.9v-10Z" />
            </svg>
          </a>
          <a href="#" aria-label="Instagram" className="rounded-full border border-slate-200 p-2 hover:border-brand-300">
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-slate-600">
              <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm10 2H7a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Zm-5 3.3a4.7 4.7 0 1 1 0 9.4 4.7 4.7 0 0 1 0-9.4Zm0 2a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4Zm5.2-.9a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
