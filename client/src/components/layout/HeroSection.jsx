import { Link } from 'react-router-dom';

const HERO_SHOWCASE = [
  {
    key: 'sniper',
    category: 'Underbone',
    name: 'Yamaha Sniper',
    subtitle: 'Track-ready commuter',
  },
  {
    key: 'click',
    category: 'Scooter',
    name: 'Honda Click',
    subtitle: 'Urban sprint machine',
  },
  {
    key: 'aerox',
    category: 'Scooter',
    name: 'Yamaha Aerox',
    subtitle: 'Maxi-scooter vibes',
  },
  {
    key: 'ninja650',
    category: 'Bigbike',
    name: 'Ninja 650',
    subtitle: 'Weekend track toy',
  },
];

function HeroSection({ featuredCount, featuredProducts = [] }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-mtro-navy via-cyan-900/60 to-mtro-dark">
      <div className="absolute inset-x-0 bottom-0 h-40 mtro-checker-bg opacity-50" />
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 md:flex-row md:items-center md:py-14">
        <div className="relative z-10 max-w-xl">
          <p className="text-xs uppercase tracking-[0.35em] text-white/70 mb-2">
            Motor Online Shop
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight drop-shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
            <span className="text-white">Push the </span>
            <span className="text-mtro-orange">Throttle</span>
            <span className="text-white"> Online.</span>
          </h1>
          <p className="mt-4 text-sm text-white/80 max-w-md">
            Browse race-inspired scooters, underbones, mopeds, and big bikes right from your screen.
            Built with a sporty, track-ready experience inspired by the MTR-O SHOP design.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em]">
            <Link
              to="/shop"
              className="rounded-full bg-mtro-orange px-6 py-2 text-black shadow-lg shadow-mtro-orange/40 hover:bg-white transition"
            >
              Start Riding
            </Link>
            <Link
              to="/shop"
              className="rounded-full border border-white/40 px-6 py-2 text-white/80 hover:bg-white/10 transition"
            >
              Browse Categories
            </Link>
            {typeof featuredCount === 'number' && (
              <span className="ml-1 text-[10px] text-white/60 normal-case">
                {featuredCount} featured models ready to ship
              </span>
            )}
          </div>
        </div>

        <div className="relative z-10 flex-1">
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {Array.isArray(featuredProducts) && featuredProducts.length > 0
              ? featuredProducts.slice(0, 4).map((product) => {
                  const image = product.images?.[0]?.url;
                  const hasBrand = Boolean(product.brand);
                  const fullName = hasBrand
                    ? product.name?.toLowerCase().startsWith(product.brand.toLowerCase())
                      ? product.name
                      : `${product.brand} ${product.name}`
                    : product.name;
                  const categoryLabel = product.category
                    ? product.category.charAt(0).toUpperCase() + product.category.slice(1)
                    : '';
                  const subtitle = product.description || '';

                  return (
                    <div
                      key={product._id}
                      className="relative mtro-podium-card h-40 md:h-48 overflow-hidden"
                    >
                      {image ? (
                        <img
                          src={image}
                          alt={fullName}
                          className="absolute inset-0 h-full w-full object-cover opacity-70"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-900" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
                      <div className="relative z-10 flex h-full flex-col justify-end p-3 md:p-4">
                        <p className="text-[10px] uppercase tracking-[0.3em] text-white/60 mb-1">
                          {categoryLabel}
                        </p>
                        <p className="text-sm font-semibold">{fullName}</p>
                        {subtitle && (
                          <p className="text-xs text-mtro-orange/90 line-clamp-2">{subtitle}</p>
                        )}
                      </div>
                    </div>
                  );
                })
              : HERO_SHOWCASE.map((item) => (
                  <div
                    key={item.key}
                    className="relative mtro-podium-card h-40 md:h-48 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-900" />
                    <div className="relative z-10 flex h-full flex-col justify-end p-3 md:p-4">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-white/60 mb-1">
                        {item.category}
                      </p>
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="text-xs text-mtro-orange/90">{item.subtitle}</p>
                    </div>
                  </div>
                ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
