import React from 'react';

export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-5xl rounded-2xl bg-white shadow-xl">
        <div className="grid gap-0 md:grid-cols-2">
          <div className="hidden bg-gradient-to-br from-blue-700 to-cyan-500 p-10 text-white md:flex md:flex-col md:justify-between">
            <div>
              <h2 className="text-3xl font-semibold">Welcome to EstateHub</h2>
              <p className="mt-3 text-blue-50">Authenticate, manage listings, and explore premium properties in one place.</p>
            </div>
            <p className="text-sm text-blue-100">Secure, modern, and built for real estate growth.</p>
          </div>
          <div className="p-8 md:p-10">{children}</div>
        </div>
      </div>
    </div>
  );
}
