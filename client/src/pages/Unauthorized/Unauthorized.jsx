import React from 'react';
import { Link } from 'react-router-dom';

export default function Unauthorized() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="max-w-md text-center rounded-lg bg-white p-8 shadow">
        <h1 className="text-3xl font-bold text-red-600">403 - Access Denied</h1>
        <p className="mt-3 text-slate-600">You do not have permission to view this page.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/dashboard" className="rounded bg-blue-600 px-4 py-2 text-white">Go to dashboard</Link>
          <Link to="/" className="rounded border px-4 py-2">Go home</Link>
        </div>
      </div>
    </div>
  );
}
