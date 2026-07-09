import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Heart, PlusCircle, ArrowLeft } from 'lucide-react';

const links = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/favorites', label: 'Saved Shortlist', icon: Heart },
  { to: '/properties/new', label: 'List a Property', icon: PlusCircle },
  { to: '/properties', label: 'Back to Listings', icon: ArrowLeft },
];

export default function DashboardLayout({ children }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
      {/* Sidebar Navigation */}
      <aside className="h-fit rounded-3xl border border-slate-100 bg-white p-5 shadow-sm space-y-6">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900">User Dashboard</h3>
          <p className="text-xs text-slate-500">Manage appointments and properties.</p>
        </div>
        
        <nav className="space-y-1.5">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-xl px-4 py-3 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <Icon className="h-4.5 w-4.5" />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>

      {/* Main Section Content */}
      <section className="min-h-[450px] rounded-3xl border border-slate-100 bg-white p-6 shadow-sm md:p-8">
        {children}
      </section>
    </div>
  );
}
