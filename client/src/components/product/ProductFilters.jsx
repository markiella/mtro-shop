import { BRAND_OPTIONS, CATEGORY_OPTIONS, ENGINE_CC_RANGES, PRICE_RANGES } from '../../data/filters.js';

function ProductFilters({ filters, onChange }) {
  const setFilter = (key, value) => {
    onChange?.({ ...filters, [key]: value });
  };

  return (
    <div className="mtro-podium-card mb-4 grid gap-3 border border-white/10 bg-black/40 p-4 text-[11px] md:grid-cols-4">
      <div>
        <p className="mb-1 text-[10px] uppercase tracking-[0.25em] text-white/60">
          Brand
        </p>
        <select
          value={filters.brand}
          onChange={(e) => setFilter('brand', e.target.value || '')}
          className="w-full rounded-full border border-white/20 bg-black/60 px-3 py-1.5 text-xs text-white"
        >
          {BRAND_OPTIONS.map((label) => (
            <option key={label} value={label === 'All brands' ? '' : label} className="bg-slate-900">
              {label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <p className="mb-1 text-[10px] uppercase tracking-[0.25em] text-white/60">
          Type
        </p>
        <select
          value={filters.category}
          onChange={(e) => setFilter('category', e.target.value || '')}
          className="w-full rounded-full border border-white/20 bg-black/60 px-3 py-1.5 text-xs text-white"
        >
          {CATEGORY_OPTIONS.map((label) => (
            <option key={label} value={label === 'All types' ? '' : label} className="bg-slate-900">
              {label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <p className="mb-1 text-[10px] uppercase tracking-[0.25em] text-white/60">
          Engine CC
        </p>
        <select
          value={filters.ccIndex}
          onChange={(e) => setFilter('ccIndex', Number(e.target.value))}
          className="w-full rounded-full border border-white/20 bg-black/60 px-3 py-1.5 text-xs text-white"
        >
          {ENGINE_CC_RANGES.map((range, idx) => (
            <option key={range.label} value={idx} className="bg-slate-900">
              {range.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <p className="mb-1 text-[10px] uppercase tracking-[0.25em] text-white/60">
          Price Range
        </p>
        <select
          value={filters.priceIndex}
          onChange={(e) => setFilter('priceIndex', Number(e.target.value))}
          className="w-full rounded-full border border-white/20 bg-black/60 px-3 py-1.5 text-xs text-white"
        >
          {PRICE_RANGES.map((range, idx) => (
            <option key={range.label} value={idx} className="bg-slate-900">
              {range.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default ProductFilters;
