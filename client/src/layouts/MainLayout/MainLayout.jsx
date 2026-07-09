import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../shared/store/auth/authThunks';
import { Home, Compass, User, LogOut, Info, Mail } from 'lucide-react';

const navItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/properties', label: 'Properties', icon: Compass },
  { to: '/about', label: 'About', icon: Info },
  { to: '/contact', label: 'Contact', icon: Mail },
];

export default function MainLayout({ children }) {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Header glass panel */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-display text-xl font-extrabold text-blue-600 tracking-tight">
            <Home className="h-6 w-6 stroke-[2.25] text-blue-500 fill-blue-500/10" />
            <span>EstateHub</span>
          </Link>

          {/* Navigation Links */}
          <nav className="flex items-center gap-1 sm:gap-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold tracking-wide transition ${
                      isActive
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden md:inline">{item.label}</span>
                </NavLink>
              );
            })}

            {/* Auth Actions */}
            <div className="ml-2 pl-2 border-l border-slate-200 flex items-center gap-2">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    className="flex items-center gap-1.5 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 transition"
                  >
                    <User className="h-4 w-4 text-blue-500" />
                    <span>{user?.firstName || 'Dashboard'}</span>
                  </Link>
                  <button
                    onClick={() => dispatch(logout())}
                    className="flex items-center justify-center rounded-xl bg-slate-950 p-2 text-white hover:bg-slate-800 transition active:scale-95"
                    title="Logout"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/auth/login"
                    className="rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
                  >
                    Login
                  </Link>
                  <Link
                    to="/auth/register"
                    className="rounded-xl bg-blue-600 hover:bg-blue-500 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition active:scale-95"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      </header>

      {/* Main content body */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-6 py-10">{children}</main>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white px-6 py-10 text-xs text-slate-500">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 font-display text-sm font-extrabold text-blue-600">
              <Home className="h-4 w-4 text-blue-500" />
              <span>EstateHub</span>
            </div>
            <p>Modern property discovery and viewing scheduler for buyers, sellers, and agents.</p>
          </div>
          <div className="flex flex-col gap-2 text-right sm:items-end">
            <span>© 2026 EstateHub Inc. All rights reserved.</span>
            <span className="text-slate-400">Developed as a major project in Web Technology.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
