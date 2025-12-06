import { Link, useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth.js';
import useCart from '../../hooks/useCart.js';

function formatPrice(value) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0,
  }).format(value);
}

function CartSummary({ showCheckout = true }) {
  const { totalItems, totalPrice } = useCart();
  const { user } = useAuth();
  const location = useLocation();

  const isCustomer = user?.role === 'customer';
  const checkoutPath = isCustomer ? '/account/checkout' : '/checkout';

  return (
    <div className="mtro-podium-card border border-white/10 bg-black/60 p-4 text-xs">
      <h2 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60">
        Order Summary
      </h2>
      <div className="flex items-center justify-between text-[11px] text-white/75">
        <span>Items</span>
        <span>{totalItems}</span>
      </div>
      <div className="mt-1 flex items-center justify-between text-[11px] text-white/75">
        <span>Total</span>
        <span className="text-sm font-bold text-mtro-orange">
          {formatPrice(totalPrice)}
        </span>
      </div>
      {showCheckout && (
        <Link
          to={checkoutPath}
          className="mt-4 flex items-center justify-center rounded-full bg-mtro-orange px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-black hover:bg-white"
        >
          Proceed to Checkout
        </Link>
      )}
      <p className="mt-2 text-[10px] text-white/50">
        Payment options: Cash on Delivery or dummy payment for demo purposes.
      </p>
    </div>
  );
}

export default CartSummary;
