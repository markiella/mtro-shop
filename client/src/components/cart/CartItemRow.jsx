import { Link } from 'react-router-dom';
import useCart from '../../hooks/useCart.js';

function formatPrice(value) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0,
  }).format(value);
}

function CartItemRow({ item }) {
  const { updateQty, removeItem } = useCart();

  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/40 px-3 py-2 text-xs">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-slate-700 to-slate-900">
          <span className="text-2xl">🏍️</span>
        </div>
        <div>
          <Link
            to={`/product/${item.slug}`}
            className="text-[11px] font-semibold text-white hover:text-mtro-orange"
          >
            {item.name}
          </Link>
          <p className="text-[10px] text-white/50">{formatPrice(item.price)}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <input
          type="number"
          min={1}
          value={item.qty}
          onChange={(e) => updateQty(item.id, Number(e.target.value) || 1)}
          className="w-14 rounded-full border border-white/20 bg-black/70 px-2 py-1 text-[10px] text-white text-center"
        />
        <p className="w-20 text-right text-[11px] font-semibold text-mtro-orange">
          {formatPrice(item.price * item.qty)}
        </p>
        <button
          type="button"
          onClick={() => removeItem(item.id)}
          className="rounded-full border border-white/30 px-3 py-1 text-[9px] uppercase tracking-[0.2em] text-white/70 hover:bg-white hover:text-black"
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default CartItemRow;
