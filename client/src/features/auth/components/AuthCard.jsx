import React from 'react';

export default function AuthCard({ children, title }) {
  return (
    <div className="mx-auto max-w-md rounded-3xl border border-slate-100 bg-white p-8 shadow-xl mt-8">
      {title && (
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 mb-6 text-center">
          {title}
        </h2>
      )}
      {children}
    </div>
  );
}
