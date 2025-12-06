import Input from '../ui/Input.jsx';
import Button from '../ui/Button.jsx';

function AuthForm({ mode = 'login', onSubmit, loading }) {
  const isLogin = mode === 'login';

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const values = Object.fromEntries(formData.entries());
    onSubmit?.(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 text-xs">
      {!isLogin && (
        <Input
          name="name"
          label="Full Name"
          placeholder="Your full name"
          autoComplete="name"
        />
      )}
      <Input
        name="email"
        type="email"
        label="Email Address"
        placeholder="you@example.com"
        autoComplete="email"
      />
      <Input
        name="password"
        type="password"
        label="Password"
        placeholder="••••••••"
        autoComplete={isLogin ? 'current-password' : 'new-password'}
      />
      {!isLogin && (
        <Input
          name="phone"
          label="Mobile Number"
          placeholder="09xxxxxxxxx"
          autoComplete="tel"
        />
      )}
      <Button
        type="submit"
        className="w-full justify-center mt-2"
        disabled={loading}
      >
        {loading ? 'Please wait…' : isLogin ? 'Login' : 'Create Account'}
      </Button>
    </form>
  );
}

export default AuthForm;
