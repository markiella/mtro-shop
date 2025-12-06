function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/60 text-xs text-white/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} MTR-O SHOP. All rights reserved.
        </p>
        <p className="flex flex-wrap items-center gap-3">
          <span className="uppercase tracking-[0.2em] text-[10px]">Stay Connected</span>
          <span>📞 09265547090</span>
          <span>📸 @drew_leznd</span>
          <span>📘 Denzel Enderes</span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
