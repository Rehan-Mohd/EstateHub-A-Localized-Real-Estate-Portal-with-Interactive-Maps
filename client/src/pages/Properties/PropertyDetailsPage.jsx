import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import propertiesService from '../../shared/services/properties.service';

export default function PropertyDetailsPage() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await propertiesService.getById(id);
        setProperty(response?.data || null);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  if (loading) {
    return <div className="rounded-2xl border bg-white p-8 shadow-sm">Loading property…</div>;
  }

  if (!property) {
    return <div className="rounded-2xl border bg-white p-8 shadow-sm">Property not found.</div>;
  }

  return (
    <div className="rounded-2xl border bg-white p-8 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">{property.propertyType}</p>
      <h1 className="mt-3 text-3xl font-semibold">{property.title}</h1>
      <p className="mt-3 text-slate-600">{property.description}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-lg bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Location</p>
          <p className="font-semibold">{property.location}</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Price</p>
          <p className="font-semibold">${property.price?.toLocaleString?.() || property.price}</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Rooms</p>
          <p className="font-semibold">{property.bedrooms} bed / {property.bathrooms} bath</p>
        </div>
      </div>
    </div>
  );
}
