import { Navigate, Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import useAuth from '../hooks/useAuth.js';

function MainLayout() {
  const { user, loading } = useAuth();
  const location = useLocation();
  const isAdmin = user?.role === 'admin';
  const isCustomer = user?.role === 'customer';

  if (!loading && isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  if (!loading && isCustomer && location.pathname === '/') {
    return <Navigate to="/account" replace />;
  }

  return (
    <div className="min-h-screen mtro-gradient-bg flex flex-col text-white">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
