import CartItemRow from '../components/cart/CartItemRow.jsx';
import CartSummary from '../components/cart/CartSummary.jsx';
import useCart from '../hooks/useCart.js';

function CartPage() {
  const { items } = useCart();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 grid gap-6 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <div>
        <h1 className="mb-3 text-2xl font-semibold">Your Garage</h1>
        {items.length === 0 ? (
          <p className="text-sm text-white/70">
            Your cart is empty. Add a bike from the catalog to start building your dream garage.
          </p>
        ) : (
          <div className="space-y-2">
            {items.map((item) => (
              <CartItemRow key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
      <CartSummary />
    </div>
  );
}

export default CartPage;
