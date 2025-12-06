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

function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState(null);

  const loadOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiClient.get(ENDPOINTS.orders);
      setOrders(res.data.data.orders || []);
    } catch (err) {
      console.error('Failed to load orders', err);
      const message =
        err?.response?.data?.message || 'Failed to load orders. Make sure you are logged in as an admin.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (orderId, status) => {
    setUpdatingId(orderId);
    try {
      await apiClient.put(`${ENDPOINTS.orders}/${orderId}`, { status });
      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId ? { ...order, status } : order
        )
      );
    } catch (err) {
      console.error('Failed to update order', err);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-4 text-xs">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold">Orders</h1>
          <p className="text-[11px] text-white/60">
            Monitor and update customer orders.
          </p>
        </div>
      </div>
      {loading ? (
        <p className="text-sm text-white/70">Loading orders…</p>
      ) : error ? (
        <p className="text-sm text-red-300">{error}</p>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order._id}
              className="rounded-2xl border border-white/10 bg-black/40 p-4"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold">
                  #{order._id.slice(-6)} · {order.user?.name || order.user?.email}
                </p>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-white/5 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-white/60">
                    {order.status}
                  </span>
                  <select
                    value={order.status}
                    disabled={updatingId === order._id}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    className="rounded-full border border-white/20 bg-black/60 px-2 py-1 text-[10px] text-white focus:border-mtro-orange focus:outline-none"
                  >
                    <option value="Pending" className="bg-slate-900">
                      Pending
                    </option>
                    <option value="Confirmed" className="bg-slate-900">
                      Confirmed
                    </option>
                    <option value="Shipped" className="bg-slate-900">
                      Shipped
                    </option>
                    <option value="Delivered" className="bg-slate-900">
                      Delivered
                    </option>
                    <option value="Cancelled" className="bg-slate-900">
                      Cancelled
                    </option>
                  </select>
                </div>
              </div>
              <p className="mb-1 text-[11px] text-white/70">
                {order.shippingAddress}
              </p>
              <p className="mb-2 text-[11px] text-white/50">
                {order.contactPhone} · {new Date(order.createdAt).toLocaleString()}
              </p>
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

export default AdminOrdersPage;
