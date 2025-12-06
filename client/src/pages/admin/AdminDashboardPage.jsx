import { useEffect, useState } from 'react';
import apiClient from '../../lib/apiClient.js';
import { ENDPOINTS } from '../../lib/endpoints.js';
import SalesOverviewChart from '../../components/charts/SalesOverviewChart.jsx';
import OrdersByCategoryChart from '../../components/charts/OrdersByCategoryChart.jsx';

function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const res = await apiClient.get(ENDPOINTS.adminDashboard);
        if (!isMounted) return;
        setData(res.data.data);
      } catch (err) {
        console.error('Failed to load dashboard data', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return <p className="text-sm text-white/70">Loading dashboard…</p>;
  }

  if (!data) {
    return <p className="text-sm text-white/70">No dashboard data available.</p>;
  }

  const { cards, charts } = data;
  const brandSales = Object.entries(charts.brandSales || {}).map(([label, value]) => ({
    label,
    value,
  }));
  const ordersByCategory = Object.entries(charts.ordersByCategory || {}).map(
    ([label, value]) => ({ label, value })
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-4 text-xs">
        <div className="mtro-podium-card border border-white/10 bg-gradient-to-b from-mtro-orange to-yellow-400/70 p-4 text-black">
          <p className="text-[10px] uppercase tracking-[0.25em] text-black/70">Revenue</p>
          <p className="mt-1 text-lg font-extrabold">
            ₱{(cards.totalRevenue || 0).toLocaleString()}
          </p>
        </div>
        <div className="mtro-podium-card border border-white/10 bg-black/60 p-4 text-white">
          <p className="text-[10px] uppercase tracking-[0.25em] text-white/60">Orders</p>
          <p className="mt-1 text-lg font-semibold">{cards.totalOrders}</p>
        </div>
        <div className="mtro-podium-card border border-white/10 bg-black/60 p-4 text-white">
          <p className="text-[10px] uppercase tracking-[0.25em] text-white/60">Products</p>
          <p className="mt-1 text-lg font-semibold">{cards.totalProducts}</p>
        </div>
        <div className="mtro-podium-card border border-white/10 bg-black/60 p-4 text-white">
          <p className="text-[10px] uppercase tracking-[0.25em] text-white/60">Customers</p>
          <p className="mt-1 text-lg font-semibold">{cards.totalCustomers}</p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <SalesOverviewChart data={brandSales} />
        <OrdersByCategoryChart data={ordersByCategory} />
      </div>
    </div>
  );
}

export default AdminDashboardPage;
