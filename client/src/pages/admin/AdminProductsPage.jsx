import { useEffect, useState } from 'react';
import apiClient from '../../lib/apiClient.js';
import { ENDPOINTS } from '../../lib/endpoints.js';
import useNotification from '../../hooks/useNotification.js';
import AdminProductFormModal from '../../components/admin/AdminProductFormModal.jsx';

function formatPrice(value) {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0,
  }).format(value);
}

function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalMode, setModalMode] = useState(null);
  const [activeProduct, setActiveProduct] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const { notify } = useNotification();

  const loadProducts = async () => {
    setLoading(true);
    try {
      const res = await apiClient.get(ENDPOINTS.products, {
        params: { limit: 100 },
      });
      setProducts(res.data.data.items || []);
    } catch (err) {
      console.error('Failed to load products', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const openCreate = () => {
    setActiveProduct(null);
    setModalMode('create');
  };

  const openView = (product) => {
    setActiveProduct(product);
    setModalMode('view');
  };

  const openEdit = (product) => {
    setActiveProduct(product);
    setModalMode('edit');
  };

  const handleSaved = (saved) => {
    setProducts((prev) => {
      const exists = prev.find((p) => p._id === saved._id);
      if (exists) {
        return prev.map((p) => (p._id === saved._id ? saved : p));
      }
      return [saved, ...prev];
    });
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete ${product.name}?`)) return;
    setBusyId(product._id);
    try {
      await apiClient.delete(`${ENDPOINTS.products}/${product._id}`);
      setProducts((prev) => prev.filter((p) => p._id !== product._id));
      notify('Product deleted.', 'info');
    } catch (err) {
      const message = err?.response?.data?.message || 'Failed to delete product.';
      notify(message, 'error');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-4 text-xs">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold">Products</h1>
          <p className="text-[11px] text-white/60">
            Manage the bikes available on the grid.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="rounded-full bg-mtro-orange px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-black hover:bg-white"
        >
          Add Product
        </button>
      </div>
      {loading ? (
        <p className="text-sm text-white/70">Loading products…</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-black/40">
          <table className="min-w-full text-left text-[11px]">
            <thead className="bg-white/5 uppercase tracking-[0.2em] text-white/60">
              <tr>
                <th className="px-3 py-2">Model</th>
                <th className="px-3 py-2">Brand</th>
                <th className="px-3 py-2">Category</th>
                <th className="px-3 py-2 text-right">Price</th>
                <th className="px-3 py-2 text-right">Stock</th>
                <th className="px-3 py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id} className="border-t border-white/5">
                  <td className="px-3 py-2 font-semibold text-white">
                    {p.name}
                  </td>
                  <td className="px-3 py-2 text-white/70">{p.brand}</td>
                  <td className="px-3 py-2 text-white/70 capitalize">
                    {p.category}
                  </td>
                  <td className="px-3 py-2 text-right text-mtro-orange">
                    {formatPrice(p.price)}
                  </td>
                  <td className="px-3 py-2 text-right text-white/80">
                    {p.stock}
                  </td>
                  <td className="px-3 py-2 text-right text-white/80">
                    <div className="inline-flex gap-1">
                      <button
                        type="button"
                        onClick={() => openView(p)}
                        className="rounded-full border border-white/30 px-2 py-1 text-[10px] hover:bg-white/10"
                      >
                        View
                      </button>
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="rounded-full border border-mtro-orange/60 px-2 py-1 text-[10px] text-mtro-orange hover:bg-mtro-orange hover:text-black"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        disabled={busyId === p._id}
                        onClick={() => handleDelete(p)}
                        className="rounded-full border border-red-500/60 px-2 py-1 text-[10px] text-red-300 hover:bg-red-600 hover:text-white disabled:opacity-60"
                      >
                        Del
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {modalMode && (
        <AdminProductFormModal
          mode={modalMode}
          product={activeProduct}
          onClose={() => setModalMode(null)}
          onSaved={handleSaved}
        />
      )}
    </div>
  );
}

export default AdminProductsPage;
