import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="space-y-6 rounded-3xl border bg-white p-8 shadow-sm">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">EstateHub</p>
        <h1 className="text-4xl font-semibold text-slate-900">Discover and manage premium properties.</h1>
        <p className="max-w-2xl text-slate-600">
          Browse listings, manage your portfolio, and connect with buyers, sellers, and agents in one polished platform.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link to="/properties" className="rounded bg-blue-600 px-4 py-2 text-white">Explore properties</Link>
        <Link to="/auth/register" className="rounded border px-4 py-2 text-slate-700">Create account</Link>
      </div>
    </div>
  );
}
