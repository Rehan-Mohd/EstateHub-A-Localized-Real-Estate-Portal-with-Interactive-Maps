import React from 'react';
import { Link } from 'react-router-dom';

const sampleProperties = [
  {
    id: '1',
    title: 'Luxury Waterfront Villa',
    location: 'Dubai Marina',
    price: '$1,200,000',
    type: 'Villa',
  },
  {
    id: '2',
    title: 'Modern Townhouse',
    location: 'Downtown',
    price: '$780,000',
    type: 'Townhouse',
  },
];

export default function PropertiesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Properties</h1>
          <p className="text-slate-600">Browse our featured listings and manage premium real estate opportunities.</p>
        </div>
        <Link to="/properties/new" className="rounded bg-blue-600 px-4 py-2 text-white">Add Property</Link>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {sampleProperties.map((property) => (
          <div key={property.id} className="rounded-2xl border bg-white p-6 shadow-sm">
            <p className="text-sm text-blue-600">{property.type}</p>
            <h3 className="mt-2 text-xl font-semibold">{property.title}</h3>
            <p className="mt-2 text-slate-600">{property.location}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-lg font-semibold">{property.price}</span>
              <Link to={`/properties/${property.id}`} className="text-sm font-medium text-blue-600">View details</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
