import { Link } from 'react-router-dom';
import Card from '../ui/Card.jsx';
import Badge from '../ui/Badge.jsx';

function formatPrice(value) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0,
  }).format(value);
}

function ProductCard({ product, onAddToCart, onViewDetails }) {
  const image = product.images?.[0]?.url;

  const fullName = product?.brand
    ? product.name?.toLowerCase().startsWith(product.brand.toLowerCase())
      ? product.name
      : `${product.brand} ${product.name}`
    : product.name;

  return (
    <Card className="flex flex-col overflow-hidden border border-white/10 bg-gradient-to-b from-slate-900/90 to-slate-950">
      <div className="relative h-40 w-full overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={product.name}
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-slate-700 to-slate-900">
            <span className="text-4xl">🏍️</span>
          </div>
        )}
        <div className="absolute inset-x-6 bottom-4 h-6 rounded-full bg-black/80 shadow-podium" />
      </div>
      <div className="flex flex-1 flex-col gap-2 px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <Badge>{product.category}</Badge>
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/50">
            {product.engineCC}cc
          </span>
        </div>
        <h3 className="text-sm font-semibold leading-snug">{fullName}</h3>
        <p className="line-clamp-2 text-[11px] text-white/60">
          {product.description}
        </p>
        <div className="mt-2 flex items-center justify-between">
          <p className="text-sm font-bold text-mtro-orange">
            {formatPrice(product.price)}
          </p>
          <p className="text-[10px] text-white/50">Stock: {product.stock}</p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-[11px]">
        {onViewDetails ? (
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            className="text-white/80 hover:text-white underline underline-offset-4"
          >
            View Details
          </button>
        ) : (
          <Link
            to={`/product/${product.slug}`}
            className="text-white/80 hover:text-white underline underline-offset-4"
          >
            View Details
          </Link>
        )}
        <button
          type="button"
          onClick={() => onAddToCart?.(product)}
          className="rounded-full bg-mtro-orange px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-black hover:bg-white"
        >
          Add to Cart
        </button>
      </div>
    </Card>
  );
}

export default ProductCard;
