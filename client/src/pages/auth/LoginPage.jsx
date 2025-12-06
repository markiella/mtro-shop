import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthForm from '../../components/forms/AuthForm.jsx';
import useAuth from '../../hooks/useAuth.js';

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (values) => {
    setLoading(true);
    setError('');
    try {
      const user = await login(values.email, values.password);
      const isAdmin = user?.role === 'admin';

      if (isAdmin) {
        const requested = location.state?.from?.pathname;
        const target = requested && requested.startsWith('/admin') ? requested : '/admin';
        navigate(target, { replace: true });
      } else {
        // All customers are sent to their dashboard regardless of previous page
        navigate('/account', { replace: true });
      }
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold">Welcome back, rider.</h2>
        <p className="text-xs text-white/70">
          Login to track your orders and manage your MTR-O SHOP garage.
        </p>
      </div>
      {error && (
        <p className="rounded-full bg-red-500/20 px-4 py-2 text-[11px] text-red-200">
          {error}
        </p>
      )}
      <AuthForm mode="login" onSubmit={handleSubmit} loading={loading} />
      <p className="pt-2 text-[11px] text-white/60">
        New here?{' '}
        <Link to="/register" className="text-mtro-orange hover:text-white">
          Create an account
        </Link>
      </p>
    </div>
  );
}

export default LoginPage;
