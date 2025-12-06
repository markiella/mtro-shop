import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';
import useNotification from '../hooks/useNotification.js';
import CheckoutForm from '../components/forms/CheckoutForm.jsx';
import CartSummary from '../components/cart/CartSummary.jsx';
import useCart from '../hooks/useCart.js';
import apiClient from '../lib/apiClient.js';
import { ENDPOINTS } from '../lib/endpoints.js';

function CheckoutPage() {
  const { items, clearCart } = useCart();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { notify } = useNotification();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (values) => {
    if (items.length === 0) return;
    if (!values.shippingAddress || !values.contactPhone) {
      setError('Please enter your shipping address and contact number.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const payload = {
        items: items.map((i) => ({ productId: i.id, qty: i.qty })),
        ...values,
      };
      const res = await apiClient.post(ENDPOINTS.orders, payload);
      notify('Order placed successfully.', 'success');
      clearCart();
      const isCustomer = user?.role === 'customer';
      const target = isCustomer ? '/account/order-success' : '/order-success';
      navigate(target, { state: { orderId: res.data.data.order._id } });
    } catch (err) {
      console.error('Failed to place order', err);
      const message =
        err?.response?.data?.message || 'Failed to place order. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="text-2xl font-semibold mb-2">Checkout</h1>
        <p className="text-sm text-white/70">Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div>
        <h1 className="mb-3 text-2xl font-semibold">Checkout</h1>
        {error && (
          <p className="mb-3 rounded-xl border border-red-500/40 bg-red-900/40 px-3 py-2 text-[11px] text-red-200">
            {error}
          </p>
        )}
        <CheckoutForm onSubmit={handleSubmit} loading={loading} />
      </div>
      <CartSummary showCheckout={false} />
    </div>
  );
}

export default CheckoutPage;
