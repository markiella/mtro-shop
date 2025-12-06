import Input from '../ui/Input.jsx';
import Button from '../ui/Button.jsx';

function CheckoutForm({ onSubmit, loading }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const values = Object.fromEntries(formData.entries());
    onSubmit?.(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 text-xs">
      <Input
        name="shippingAddress"
        label="Shipping Address"
        placeholder="House / Street / Barangay / City"
      />
      <Input
        name="contactPhone"
        label="Contact Number"
        placeholder="09xxxxxxxxx"
      />
      <label className="block text-xs font-medium text-white/80">
        <span className="mb-1 inline-block text-[10px] uppercase tracking-[0.2em] text-white/60">
          Payment Method
        </span>
        <select
          name="paymentMethod"
          className="w-full rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs text-white focus:border-mtro-orange focus:outline-none focus:ring-1 focus:ring-mtro-orange"
        >
          <option value="COD" className="bg-slate-900">
            Cash on Delivery
          </option>
          <option value="DUMMY" className="bg-slate-900">
            Dummy Payment (Demo)
          </option>
        </select>
      </label>
      <label className="block text-xs font-medium text-white/80">
        <span className="mb-1 inline-block text-[10px] uppercase tracking-[0.2em] text-white/60">
          Rider Notes
        </span>
        <textarea
          name="notes"
          rows={3}
          placeholder="Landmarks, preferred delivery time, etc."
          className="w-full rounded-2xl border border-white/20 bg-black/40 px-4 py-2 text-xs text-white placeholder:text-white/40 focus:border-mtro-orange focus:outline-none focus:ring-1 focus:ring-mtro-orange"
        />
      </label>
      <Button
        type="submit"
        className="mt-2 w-full justify-center"
        disabled={loading}
      >
        {loading ? 'Placing order…' : 'Place Order'}
      </Button>
    </form>
  );
}

export default CheckoutForm;
