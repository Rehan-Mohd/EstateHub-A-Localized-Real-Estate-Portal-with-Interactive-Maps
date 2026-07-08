import React from 'react';

export default function AuthCard({ children, title }) {
  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white rounded-lg shadow">
      {title && <h2 className="text-2xl font-semibold mb-4">{title}</h2>}
      {children}
    </div>
  );
}
