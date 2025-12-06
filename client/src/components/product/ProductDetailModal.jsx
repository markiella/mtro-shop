import ProductGallery from './ProductGallery.jsx';
import ProductSpecs from './ProductSpecs.jsx';
import useCart from '../../hooks/useCart.js';

function formatPrice(value) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0,
  }).format(value);
}

function ProductDetailModal({ product, onClose }) {
  const { addItem } = useCart();

  if (!product) return null;

  const handleAddToCart = () => {
    addItem(product, 1);
    if (onClose) onClose();
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 px-4 py-6">
      <div className="relative w-full max-w-6xl rounded-3xl border border-white/10 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full border border-white/30 bg-black/60 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-white/70 hover:bg-white hover:text-black"
        >
          Close
        </button>
        <div className="grid gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] px-6 py-6 md:px-8 md:py-8">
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
              onClick={handleAddToCart}
              className="w-full rounded-full bg-mtro-orange px-4 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-black hover:bg-white"
            >
              Add to Cart
            </button>
            <ProductSpecs specs={product.specs} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailModal;
