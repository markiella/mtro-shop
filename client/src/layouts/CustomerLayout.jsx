import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';

function CustomerLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  return (
    <div className="h-screen overflow-hidden flex bg-slate-950 text-white">
      <aside className="w-64 bg-mtro-navy/95 border-r border-white/10 flex flex-col">
        <div className="px-6 py-5 border-b border-white/10">
          <h1 className="text-xl font-extrabold tracking-wide">
            MTR-O <span className="text-mtro-orange">GARAGE</span>
          </h1>
          <p className="text-xs text-white/60 mt-1">Your riding hub</p>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1 text-sm">
          <NavLink
            to="."
            end
            className={({ isActive }) =>
              `block rounded-lg px-3 py-2 font-semibold tracking-wide ${
                isActive ? 'bg-mtro-orange text-black' : 'text-white/80 hover:bg-white/10'
              }`
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="profile"
            className={({ isActive }) =>
              `block rounded-lg px-3 py-2 font-semibold tracking-wide ${
                isActive ? 'bg-mtro-orange text-black' : 'text-white/80 hover:bg-white/10'
              }`
            }
          >
            Profile
          </NavLink>
          <NavLink
            to="products"
            className={({ isActive }) =>
              `block rounded-lg px-3 py-2 font-semibold tracking-wide ${
                isActive ? 'bg-mtro-orange text-black' : 'text-white/80 hover:bg-white/10'
              }`
            }
          >
            Products
          </NavLink>
          <NavLink
            to="cart"
            className={({ isActive }) =>
              `block rounded-lg px-3 py-2 font-semibold tracking-wide ${
                isActive ? 'bg-mtro-orange text-black' : 'text-white/80 hover:bg-white/10'
              }`
            }
          >
            Cart
          </NavLink>
          <NavLink
            to="orders"
            className={({ isActive }) =>
              `block rounded-lg px-3 py-2 font-semibold tracking-wide ${
                isActive ? 'bg-mtro-orange text-black' : 'text-white/80 hover:bg-white/10'
              }`
            }
          >
            My Orders
          </NavLink>
        </nav>
        <div className="px-4 py-3 border-t border-white/10 text-xs text-white/60 space-y-1">
          <p>Signed in as</p>
          <p className="font-semibold text-white text-sm">{user?.email}</p>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-2 inline-flex items-center justify-center rounded-full border border-white/20 px-3 py-1 text-[11px] uppercase tracking-[0.2em] hover:bg-white hover:text-black transition"
          >
            Logout
          </button>
        </div>
      </aside>
      <div className="flex-1 flex flex-col">
        <header className="h-14 border-b border-white/10 flex items-center px-6 bg-slate-950/80 backdrop-blur">
          <h2 className="text-sm font-semibold tracking-[0.25em] uppercase text-white/70">
            Rider Dashboard
          </h2>
        </header>
        <main className="flex-1 p-6 overflow-y-auto bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default CustomerLayout;
