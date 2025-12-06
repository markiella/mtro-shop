import { useLocation, Link } from 'react-router-dom';

function OrderSuccessPage() {
  const location = useLocation();
  const orderId = location.state?.orderId;

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-3xl">
        ✅
      </div>
      <h1 className="mt-4 text-2xl font-semibold">Order Confirmed!</h1>
      <p className="mt-2 text-sm text-white/70">
        Your order is now on the grid. Expect a confirmation message from MTR-O SHOP soon.
      </p>
      {orderId && (
        <p className="mt-1 text-[11px] text-white/50">Order ID: {orderId}</p>
      )}
      <div className="mt-6 flex justify-center gap-3 text-xs font-semibold uppercase tracking-[0.25em]">
        <Link
          to="/account/orders"
          className="rounded-full bg-mtro-orange px-4 py-2 text-black hover:bg-white"
        >
          View My Orders
        </Link>
        <Link
          to="/account/products"
          className="rounded-full border border-white/40 px-4 py-2 text-white/80 hover:bg-white/10"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default OrderSuccessPage;
