import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import propertiesService from '../../shared/services/properties.service';

export default function PropertiesPage() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await propertiesService.list();
        setProperties(response?.data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Properties</h1>
          <p className="text-slate-600">Browse our featured listings and manage premium real estate opportunities.</p>
        </div>
        <Link to="/properties/new" className="rounded bg-blue-600 px-4 py-2 text-white">Add Property</Link>
      </div>
      {loading ? (
        <p className="text-slate-500">Loading properties…</p>
      ) : properties.length === 0 ? (
        <div className="rounded-2xl border bg-white p-8 text-slate-600 shadow-sm">No properties available yet.</div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {properties.map((property) => (
            <div key={property._id} className="rounded-2xl border bg-white p-6 shadow-sm">
              <p className="text-sm text-blue-600">{property.propertyType}</p>
              <h3 className="mt-2 text-xl font-semibold">{property.title}</h3>
              <p className="mt-2 text-slate-600">{property.location}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-semibold">${property.price?.toLocaleString?.() || property.price}</span>
                <Link to={`/properties/${property._id}`} className="text-sm font-medium text-blue-600">View details</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
