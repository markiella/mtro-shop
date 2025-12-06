import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductGallery from '../components/product/ProductGallery.jsx';
import ProductSpecs from '../components/product/ProductSpecs.jsx';
import useCart from '../hooks/useCart.js';
import apiClient from '../lib/apiClient.js';
import { ENDPOINTS } from '../lib/endpoints.js';

function formatPrice(value) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0,
  }).format(value);
}

function ProductDetailPage() {
  const { slug } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const res = await apiClient.get(ENDPOINTS.productBySlug(slug));
        if (!isMounted) return;
        setProduct(res.data.data.product);
      } catch (err) {
        console.error('Failed to load product', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <p className="text-sm text-white/70">Loading bike details…</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <p className="text-sm text-white/70">Bike not found.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 grid gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <ProductGallery images={product.images} />
      <div className="space-y-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/60 mb-1">
            {product.brand} · {product.category} · {product.engineCC}cc
          </p>
          <h1 className="text-2xl font-semibold">
            {product.name}
          </h1>
          <p className="mt-2 text-sm text-white/70">
            {product.description}
          </p>
        </div>
        <div className="rounded-2xl border border-mtro-orange/30 bg-black/50 px-4 py-3 text-sm font-semibold text-mtro-orange flex items-center justify-between">
          <span>Price</span>
          <span className="text-lg">{formatPrice(product.price)}</span>
        </div>
        <button
          type="button"
          onClick={() => addItem(product, 1)}
          className="w-full rounded-full bg-mtro-orange px-4 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-black hover:bg-white"
        >
          Add to Cart
        </button>
        <ProductSpecs specs={product.specs} />
      </div>
    </div>
  );
}

export default ProductDetailPage;
