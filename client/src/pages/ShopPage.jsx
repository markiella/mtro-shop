import { useEffect, useState } from 'react';
import ProductGrid from '../components/product/ProductGrid.jsx';
import ProductFilters from '../components/product/ProductFilters.jsx';
import apiClient from '../lib/apiClient.js';
import { ENDPOINTS } from '../lib/endpoints.js';
import { ENGINE_CC_RANGES, PRICE_RANGES } from '../data/filters.js';

function ShopPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    brand: '',
    category: '',
    ccIndex: 0,
    priceIndex: 0,
    available: true,
  });

  const loadProducts = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.brand) params.brand = filters.brand;
      if (filters.category) params.category = filters.category;
      if (filters.available) params.available = 'true';
      if (search.trim()) params.search = search.trim();

      const ccRange = ENGINE_CC_RANGES[filters.ccIndex]?.value;
      if (ccRange?.minCc) params.minCc = ccRange.minCc;
      if (ccRange?.maxCc) params.maxCc = ccRange.maxCc;

      const priceRange = PRICE_RANGES[filters.priceIndex]?.value;
      if (priceRange?.minPrice) params.minPrice = priceRange.minPrice;
      if (priceRange?.maxPrice) params.maxPrice = priceRange.maxPrice;

      const res = await apiClient.get(ENDPOINTS.products, { params });
      setProducts(res.data.data.items || []);
    } catch (err) {
      console.error('Failed to load products', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmitSearch = (e) => {
    e.preventDefault();
    loadProducts();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/60">
            MTR-O SHOP Catalog
          </p>
          <h1 className="text-2xl font-semibold">Browse the Grid</h1>
        </div>
        <form
          onSubmit={handleSubmitSearch}
          className="flex max-w-sm items-center gap-2 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-xs"
        >
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by brand, model, or bike name…"
            className="flex-1 bg-transparent text-xs text-white placeholder:text-white/40 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-full bg-mtro-orange px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-black hover:bg-white"
          >
            Search
          </button>
        </form>
      </header>

      <div className="mb-3 flex items-center justify-between text-[11px] text-white/60">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={filters.available}
            onChange={(e) => setFilters((f) => ({ ...f, available: e.target.checked }))}
          />
          <span>Hide out-of-stock units</span>
        </label>
      </div>

      <ProductFilters filters={filters} onChange={(next) => {
        setFilters(next);
        setTimeout(loadProducts, 0);
      }} />

      {loading ? (
        <p className="text-sm text-white/70">Loading bikes…</p>
      ) : (
        <ProductGrid products={products} />
      )}
    </div>
  );
}

export default ShopPage;
