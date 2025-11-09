export function Footer() {
  return (
    <footer className="border-t border-white/10 mt-24">
      <div className="container py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
        <div className="flex items-center gap-2">
          <img src="/logo.svg" alt="Nexia" className="h-5 w-5" />
          <span>? {new Date().getFullYear()} Nexia. All rights reserved.</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-white">Privacy</a>
          <a href="#" className="hover:text-white">Terms</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
      </div>
    </footer>
  );
}
