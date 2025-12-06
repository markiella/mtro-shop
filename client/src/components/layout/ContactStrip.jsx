function ContactStrip() {
  return (
    <section
      id="contact"
      className="bg-sky-500/90 text-black border-t border-black/10"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-black/70">
            Contact MTR-O SHOP
          </p>
          <p className="text-sm font-semibold">Ready to deal? Reach us directly.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center gap-2 rounded-full bg-white px-3 py-1 shadow">
            <span>📞</span>
            <span>09265547090</span>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-3 py-1 text-white shadow">
            <span>📸</span>
            <span>@drew_leznd</span>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-blue-600 px-3 py-1 text-white shadow">
            <span>📘</span>
            <span>Denzel Enderes</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactStrip;
