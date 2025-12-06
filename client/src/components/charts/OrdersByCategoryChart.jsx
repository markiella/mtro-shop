function OrdersByCategoryChart({ data }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-xs">
      <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60">
        Units by Category
      </h3>
      <div className="grid grid-cols-2 gap-3">
        {data.map((row) => (
          <div key={row.label} className="space-y-1">
            <div className="flex items-center justify-between text-[11px] text-white/70">
              <span className="capitalize">{row.label}</span>
              <span className="text-white/50">{row.value}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 to-mtro-orange"
                style={{ width: `${(row.value / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrdersByCategoryChart;
