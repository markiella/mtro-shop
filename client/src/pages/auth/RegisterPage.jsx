import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthForm from '../../components/forms/AuthForm.jsx';
import useAuth from '../../hooks/useAuth.js';

function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (values) => {
    setLoading(true);
    setError('');
    try {
      await register(values);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to create account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold">Create your pit crew account.</h2>
        <p className="text-xs text-white/70">
          Save your details for faster checkout and easy order tracking.
        </p>
      </div>
      {error && (
        <p className="rounded-full bg-red-500/20 px-4 py-2 text-[11px] text-red-200">
          {error}
        </p>
      )}
      <AuthForm mode="register" onSubmit={handleSubmit} loading={loading} />
      <p className="pt-2 text-[11px] text-white/60">
        Already registered?{' '}
        <Link to="/login" className="text-mtro-orange hover:text-white">
          Login here
        </Link>
      </p>
    </div>
  );
}

export default RegisterPage;
