import { Link, NavLink, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth.js';
import useCart from '../../hooks/useCart.js';

function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const isAdmin = user?.role === 'admin';
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-b from-mtro-navy/95 via-mtro-navy/90 to-transparent backdrop-blur border-b border-white/10">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-full bg-mtro-orange flex items-center justify-center text-xs font-extrabold tracking-[0.25em] uppercase text-black shadow-lg">
            M
          </div>
          <div className="leading-tight">
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">Motor Online Shop</p>
            <p className="text-xl font-extrabold tracking-[0.35em] uppercase">
              MTR-O <span className="text-mtro-orange">SHOP</span>
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-[13px] font-semibold uppercase tracking-[0.25em] md:flex">
          <NavLink
            to="/shop"
            className={({ isActive }) =>
              isActive ? 'text-mtro-orange' : 'text-white/70 hover:text-white'
            }
          >
            Catalog
          </NavLink>
          <NavLink
            to="/account/orders"
            className={({ isActive }) =>
              isActive ? 'text-mtro-orange' : 'text-white/70 hover:text-white'
            }
          >
            Orders
          </NavLink>
          <NavLink
            to="/#contact"
            className={({ isActive }) =>
              isActive ? 'text-mtro-orange' : 'text-white/70 hover:text-white'
            }
          >
            Home
          </NavLink>
        </nav>

        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em]">
          <NavLink to="/cart" className="relative flex items-center gap-1">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-black/40 text-[11px]">
              🛒
            </span>
            {totalItems > 0 && (
              <span className="absolute -right-2 -top-1 inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-mtro-orange px-1 text-[10px] text-black">
                {totalItems}
              </span>
            )}
          </NavLink>

          {user ? (
            <div className="hidden items-center gap-3 md:flex">
              {isAdmin ? (
                <NavLink
                  to="/admin"
                  className={({ isActive }) =>
                    `rounded-full border border-mtro-orange/60 px-3 py-1 text-[10px] tracking-[0.25em] ${
                      isActive
                        ? 'bg-mtro-orange text-black'
                        : 'text-mtro-orange hover:bg-mtro-orange hover:text-black'
                    }`
                  }
                >
                  MTR-O ADMIN
                </NavLink>
              ) : (
                <NavLink
                  to="/account"
                  className={({ isActive }) =>
                    `rounded-full border border-white/40 px-3 py-1 text-[10px] tracking-[0.25em] ${
                      isActive
                        ? 'bg-white text-black'
                        : 'text-white/80 hover:bg-white hover:text-black'
                    }`
                  }
                >
                  MTR-O GARAGE
                </NavLink>
              )}
              <span className="text-white/70 text-[11px] max-w-[140px] truncate">
                {user.name || user.email}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border border-white/30 px-3 py-1 text-[10px] hover:bg-white hover:text-black transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <NavLink
                to="/login"
                className="rounded-full border border-white/30 px-3 py-1 text-[10px] hover:bg-white hover:text-black transition"
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className="rounded-full bg-mtro-orange px-3 py-1 text-[10px] text-black hover:bg-white transition"
              >
                Sign Up
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
