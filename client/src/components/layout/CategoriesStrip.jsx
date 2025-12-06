import { CATEGORIES } from '../../data/categories.js';

function CategoriesStrip({ activeCategory, onSelect }) {
  return (
    <section
      id="categories"
      className="border-b border-white/10 bg-black/40 py-4 backdrop-blur"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/60">
            Categories
          </p>
          <p className="text-xs text-white/80">
            Pick your riding style: scooter, underbone, moped, or bigbike.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-[0.25em]">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelect?.(cat.id === activeCategory ? null : cat.id)}
                className={`rounded-full border px-3 py-1 transition ${
                  active
                    ? 'border-mtro-orange bg-mtro-orange text-black'
                    : 'border-white/25 bg-white/5 text-white/80 hover:bg-white/15'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CategoriesStrip;
