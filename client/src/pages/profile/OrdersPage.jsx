import { useEffect, useState } from 'react';
import apiClient from '../../lib/apiClient.js';
import { ENDPOINTS } from '../../lib/endpoints.js';

function formatPrice(value) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0,
  }).format(value);
}

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const res = await apiClient.get(ENDPOINTS.myOrders);
        if (!isMounted) return;
        setOrders(res.data.data.orders || []);
      } catch (err) {
        console.error('Failed to load orders', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="mb-3 text-2xl font-semibold">My Orders</h1>
      {loading ? (
        <p className="text-sm text-white/70">Loading orders…</p>
      ) : orders.length === 0 ? (
        <p className="text-sm text-white/70">No orders yet.</p>
      ) : (
        <div className="space-y-3 text-xs">
          {orders.map((order) => (
            <div
              key={order._id}
              className="rounded-2xl border border-white/10 bg-black/40 p-4"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold">
                  Order #{order._id.slice(-6)}
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/60">
                  {order.status}
                </p>
              </div>
              <div className="mb-2 text-[11px] text-white/70">
                <p>{new Date(order.createdAt).toLocaleString()}</p>
                <p>{order.shippingAddress}</p>
              </div>
              <ul className="mb-2 space-y-1 text-[11px] text-white/80">
                {order.items.map((item) => (
                  <li key={item.name} className="flex justify-between">
                    <span>
                      {item.name} × {item.qty}
                    </span>
                    <span>{formatPrice(item.price * item.qty)}</span>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[11px]">
                <span className="text-white/60">Total</span>
                <span className="text-sm font-bold text-mtro-orange">
                  {formatPrice(order.totalPrice)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrdersPage;
