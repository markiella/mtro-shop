import { useEffect, useState } from 'react';
import apiClient from '../../lib/apiClient.js';
import { ENDPOINTS } from '../../lib/endpoints.js';
import useNotification from '../../hooks/useNotification.js';

const CATEGORY_OPTIONS = ['scooter', 'underbone', 'moped', 'bigbike'];

function AdminProductFormModal({ mode, product, onClose, onSaved }) {
  const isView = mode === 'view';
  const isEdit = mode === 'edit';
  const isCreate = mode === 'create';
  const { notify } = useNotification();
  const [form, setForm] = useState({
    name: '',
    slug: '',
    brand: '',
    category: 'scooter',
    price: '',
    engineCC: '',
    stock: '',
    description: '',
    imageUrl: '',
    imageAlt: '',
    isFeatured: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!product) return;
    setForm({
      name: product.name || '',
      slug: product.slug || '',
      brand: product.brand || '',
      category: product.category || 'scooter',
      price: product.price != null ? String(product.price) : '',
      engineCC: product.engineCC != null ? String(product.engineCC) : '',
      stock: product.stock != null ? String(product.stock) : '',
      description: product.description || '',
      imageUrl: product.images?.[0]?.url || '',
      imageAlt: product.images?.[0]?.alt || '',
      isFeatured: !!product.isFeatured,
    });
  }, [product]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isView) {
      onClose?.();
      return;
    }

    setLoading(true);
    setError('');
    try {
      const payload = {
        name: form.name.trim(),
        slug: form.slug.trim(),
        brand: form.brand.trim(),
        category: form.category,
        price: Number(form.price) || 0,
        engineCC: Number(form.engineCC) || 0,
        stock: Number(form.stock) || 0,
        description: form.description.trim(),
        isFeatured: form.isFeatured,
        images: form.imageUrl
          ? [
              {
                url: form.imageUrl.trim(),
                alt: form.imageAlt.trim(),
              },
            ]
          : [],
      };

      let res;
      if (isCreate) {
        res = await apiClient.post(ENDPOINTS.products, payload);
        notify('Product created.', 'success');
      } else if (isEdit && product?._id) {
        res = await apiClient.put(`${ENDPOINTS.products}/${product._id}`, payload);
        notify('Product updated.', 'success');
      }

      const updated = res?.data?.data?.product;
      if (updated && onSaved) onSaved(updated);
      onClose?.();
    } catch (err) {
      const message = err?.response?.data?.message || 'Failed to save product.';
      setError(message);
      notify(message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const title = isCreate ? 'Add Product' : isEdit ? 'Edit Product' : 'View Product';

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 px-4 py-6 text-xs">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-white/80">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/30 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-white/70 hover:bg-white hover:text-black"
          >
            Close
          </button>
        </div>
        <form onSubmit={handleSubmit} className="max-h-[calc(90vh-48px)] space-y-3 overflow-y-auto px-5 py-4">
          {error && (
            <p className="rounded-xl border border-red-500/40 bg-red-900/40 px-3 py-2 text-[11px] text-red-200">
              {error}
            </p>
          )}
          <div className="grid gap-3 md:grid-cols-2">
            <label className="space-y-1">
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/60">Name</span>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                disabled={isView}
                className="w-full rounded-lg border border-white/20 bg-black/40 px-2 py-1.5 text-xs focus:outline-none"
                required
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/60">Slug</span>
              <input
                name="slug"
                value={form.slug}
                onChange={handleChange}
                disabled={isView || isEdit}
                className="w-full rounded-lg border border-white/20 bg-black/40 px-2 py-1.5 text-xs focus:outline-none"
                required
              />
            </label>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <label className="space-y-1">
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/60">Brand</span>
              <input
                name="brand"
                value={form.brand}
                onChange={handleChange}
                disabled={isView}
                className="w-full rounded-lg border border-white/20 bg-black/40 px-2 py-1.5 text-xs focus:outline-none"
                required
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/60">Category</span>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                disabled={isView}
                className="w-full rounded-lg border border-white/20 bg-black/40 px-2 py-1.5 text-xs focus:outline-none"
              >
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c} value={c} className="bg-slate-900">
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1">
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/60">Featured</span>
              <div className="flex items-center gap-2 rounded-lg border border-white/20 bg-black/40 px-2 py-1.5">
                <input
                  type="checkbox"
                  name="isFeatured"
                  checked={form.isFeatured}
                  onChange={handleChange}
                  disabled={isView}
                />
                <span className="text-[11px] text-white/70">Show on landing page</span>
              </div>
            </label>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <label className="space-y-1">
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/60">Price (₱)</span>
              <input
                name="price"
                value={form.price}
                onChange={handleChange}
                disabled={isView}
                type="number"
                min="0"
                className="w-full rounded-lg border border-white/20 bg-black/40 px-2 py-1.5 text-xs focus:outline-none"
                required
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/60">Engine CC</span>
              <input
                name="engineCC"
                value={form.engineCC}
                onChange={handleChange}
                disabled={isView}
                type="number"
                min="0"
                className="w-full rounded-lg border border-white/20 bg-black/40 px-2 py-1.5 text-xs focus:outline-none"
                required
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/60">Stock</span>
              <input
                name="stock"
                value={form.stock}
                onChange={handleChange}
                disabled={isView}
                type="number"
                min="0"
                className="w-full rounded-lg border border-white/20 bg-black/40 px-2 py-1.5 text-xs focus:outline-none"
                required
              />
            </label>
          </div>
          <label className="space-y-1 block">
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/60">Description</span>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              disabled={isView}
              rows={3}
              className="w-full rounded-lg border border-white/20 bg-black/40 px-2 py-1.5 text-xs focus:outline-none"
            />
          </label>
          <div className="grid gap-3 md:grid-cols-2">
            <label className="space-y-1">
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/60">Main Image URL (Pexels)</span>
              <input
                name="imageUrl"
                value={form.imageUrl}
                onChange={handleChange}
                disabled={isView}
                className="w-full rounded-lg border border-white/20 bg-black/40 px-2 py-1.5 text-xs focus:outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/60">Image Alt Text</span>
              <input
                name="imageAlt"
                value={form.imageAlt}
                onChange={handleChange}
                disabled={isView}
                className="w-full rounded-lg border border-white/20 bg-black/40 px-2 py-1.5 text-xs focus:outline-none"
              />
            </label>
          </div>
          {!isView && (
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-mtro-orange px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-black hover:bg-white disabled:opacity-60"
              >
                {loading ? 'Saving…' : 'Save Product'}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default AdminProductFormModal;
