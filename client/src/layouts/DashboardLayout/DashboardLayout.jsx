import React from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/dashboard', label: 'Overview' },
  { to: '/properties', label: 'Properties' },
  { to: '/properties/new', label: 'Add Property' },
];

export default function DashboardLayout({ children }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
      <aside className="rounded-2xl border bg-white p-4 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold">Dashboard</h3>
        <nav className="space-y-2">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className="block rounded px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 hover:text-blue-700">
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <section className="rounded-2xl border bg-white p-6 shadow-sm">{children}</section>
    </div>
  );
}
