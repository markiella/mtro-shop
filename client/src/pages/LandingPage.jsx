import { useEffect, useState } from 'react';
import HeroSection from '../components/layout/HeroSection.jsx';
import CategoriesStrip from '../components/layout/CategoriesStrip.jsx';
import ContactStrip from '../components/layout/ContactStrip.jsx';
import ProductGrid from '../components/product/ProductGrid.jsx';
import apiClient from '../lib/apiClient.js';
import { ENDPOINTS } from '../lib/endpoints.js';

function LandingPage() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const res = await apiClient.get(ENDPOINTS.featuredProducts);
        if (!isMounted) return;
        setFeatured(res.data.data.items || []);
      } catch (err) {
        console.error('Failed to load featured products', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="pb-10">
      <HeroSection featuredCount={featured.length} featuredProducts={featured} />
      <CategoriesStrip />
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/60">
              Featured Motorcycles
            </p>
            <h2 className="text-lg font-semibold">Top Picks on the Grid</h2>
          </div>
        </div>
        {loading ? (
          <p className="text-sm text-white/70">Loading bikes…</p>
        ) : (
          <ProductGrid products={featured} />
        )}
      </section>
      <ContactStrip />
    </div>
  );
}

export default LandingPage;
