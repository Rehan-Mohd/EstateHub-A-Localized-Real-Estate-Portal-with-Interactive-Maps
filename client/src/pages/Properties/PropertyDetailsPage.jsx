import React from 'react';
import { useParams } from 'react-router-dom';

export default function PropertyDetailsPage() {
  const { id } = useParams();

  return (
    <div className="rounded-2xl border bg-white p-8 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Property #{id}</p>
      <h1 className="mt-3 text-3xl font-semibold">Luxury waterfront property</h1>
      <p className="mt-3 text-slate-600">This page is ready for detail, gallery, pricing, and amenities components.</p>
    </div>
  );
}
