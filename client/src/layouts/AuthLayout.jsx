import { Link, Outlet } from 'react-router-dom';

function AuthLayout() {
  return (
    <div className="min-h-screen mtro-gradient-bg flex items-center justify-center px-4">
      <div className="mtro-podium-card max-w-md w-full p-8 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full border border-white/20" />
        <div className="absolute -left-12 bottom-0 h-32 w-32 rounded-full border border-mtro-orange/30" />
        <div className="relative z-10">
          <div className="mb-4 flex items-center justify-between text-xs text-white/70">
            <Link
              to="/"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              <span className="text-sm">←</span>
              <span className="uppercase tracking-[0.25em]">Back to Landing</span>
            </Link>
          </div>
          <h1 className="text-2xl font-extrabold tracking-[0.25em] uppercase mb-1">
            MTR-O <span className="text-mtro-orange">SHOP</span>
          </h1>
          <p className="text-xs text-white/70 mb-6 uppercase tracking-[0.25em]">
            Motor Online Shop
          </p>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
