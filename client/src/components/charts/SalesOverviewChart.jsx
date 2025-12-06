function SalesOverviewChart({ data }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-xs">
      <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60">
        Revenue by Brand
      </h3>
      <div className="space-y-2">
        {data.map((row) => (
          <div key={row.label} className="space-y-1">
            <div className="flex items-center justify-between text-[11px] text-white/70">
              <span>{row.label}</span>
              <span className="text-white/50">₱{row.value.toLocaleString()}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-mtro-orange to-yellow-400"
                style={{ width: `${(row.value / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SalesOverviewChart;
