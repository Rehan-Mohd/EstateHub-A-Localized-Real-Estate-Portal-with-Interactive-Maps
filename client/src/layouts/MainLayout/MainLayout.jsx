import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../shared/store/auth/authThunks';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/properties', label: 'Properties' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function MainLayout({ children }) {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="text-xl font-semibold text-blue-700">EstateHub</Link>
          <nav className="flex items-center gap-4">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className="text-sm font-medium text-slate-600 hover:text-blue-700">
                {item.label}
              </NavLink>
            ))}
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="text-sm font-medium text-slate-600 hover:text-blue-700">
                  {user?.firstName || 'Dashboard'}
                </Link>
                <button onClick={() => dispatch(logout())} className="rounded bg-slate-900 px-3 py-2 text-sm text-white">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/auth/login" className="rounded border px-3 py-2 text-sm">Login</Link>
                <Link to="/auth/register" className="rounded bg-blue-600 px-3 py-2 text-sm text-white">Register</Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-8">{children}</main>
      <footer className="border-t bg-white px-6 py-8 text-sm text-slate-500">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <span>© 2026 EstateHub</span>
          <span>Modern property discovery for buyers, sellers, and agents.</span>
        </div>
      </footer>
    </div>
  );
}
