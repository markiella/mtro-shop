function SpecRow({ label, value }) {
  if (!value) return null;
  return (
    <div className="flex items-center justify-between text-[11px] text-white/75">
      <span className="uppercase tracking-[0.2em] text-white/40">{label}</span>
      <span>{value}</span>
    </div>
  );
}

function ProductSpecs({ specs }) {
  if (!specs) return null;
  return (
    <div className="mtro-podium-card border border-white/10 bg-black/40 p-4 space-y-2">
      <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-white/60 mb-1">
        Tech Specs
      </h3>
      <div className="space-y-1.5">
        <SpecRow label="Transmission" value={specs.transmission} />
        <SpecRow label="Fuel" value={specs.fuelSystem} />
        <SpecRow label="Cooling" value={specs.cooling} />
        <SpecRow label="Weight" value={specs.weight} />
        <SpecRow label="Seat Height" value={specs.seatHeight} />
        {specs.colorOptions?.length && (
          <SpecRow label="Colors" value={specs.colorOptions.join(', ')} />
        )}
      </div>
    </div>
  );
}

export default ProductSpecs;
