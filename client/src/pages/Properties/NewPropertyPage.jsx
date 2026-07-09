import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PropertyImageUpload from '../../components/PropertyImageUpload';
import LocationPickerMap from '../../components/LocationPickerMap';
import propertiesService from '../../shared/services/properties.service';
import { MapPin, Compass, DollarSign, Home, Bed, Bath, Maximize } from 'lucide-react';

const initialState = {
  title: '',
  description: '',
  location: '',
  price: '',
  bedrooms: '',
  bathrooms: '',
  areaSqft: '',
  propertyType: 'HOUSE',
  latitude: 28.6139,
  longitude: 77.2090,
};

export default function NewPropertyPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialState);
  const [files, setFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleMapChange = (lat, lng) => {
    setForm((current) => ({
      ...current,
      latitude: parseFloat(lat.toFixed(6)),
      longitude: parseFloat(lng.toFixed(6)),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const data = new FormData();
      Object.entries({
        ...form,
        price: Number(form.price),
        bedrooms: Number(form.bedrooms || 0),
        bathrooms: Number(form.bathrooms || 0),
        areaSqft: Number(form.areaSqft || 0),
        latitude: Number(form.latitude),
        longitude: Number(form.longitude),
      }).forEach(([key, value]) => {
        data.append(key, value);
      });
      files.forEach((file) => data.append('images', file));

      await propertiesService.create(data, true);
      navigate('/properties');
    } catch (error) {
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl rounded-3xl border bg-white p-6 shadow-md md:p-10">
      <div className="border-b pb-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">List Your Property</h1>
        <p className="mt-2 text-slate-500">Provide accurate details about your property to attract potential buyers and tenants.</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-8">
        {/* Core Info */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-slate-700">Property Title</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Luxury 3 BHK Flat in Saket with Park View"
              required
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-slate-700">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the property, configurations, landmarks, and society amenities..."
              required
              rows="4"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Property Type</label>
            <select
              name="propertyType"
              value={form.propertyType}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none"
            >
              <option value="HOUSE">House/Kothi</option>
              <option value="APARTMENT">Apartment/Flat</option>
              <option value="VILLA">Villa</option>
              <option value="TOWNHOUSE">Townhouse</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Price (INR - ₹)</label>
            <div className="relative">
              <span className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400 font-semibold">₹</span>
              <input
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange}
                placeholder="e.g. 7500000 (75 Lakhs)"
                required
                className="w-full rounded-xl border border-slate-200 pr-4 pl-8 py-3 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Specs Grid */}
        <div className="rounded-2xl bg-slate-50 p-6">
          <h3 className="mb-4 text-base font-bold text-slate-900">Property Details</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500">BHK Size</label>
              <input
                name="bedrooms"
                type="number"
                value={form.bedrooms}
                onChange={handleChange}
                placeholder="e.g. 3"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500">Bathrooms</label>
              <input
                name="bathrooms"
                type="number"
                value={form.bathrooms}
                onChange={handleChange}
                placeholder="e.g. 3"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500">Super Area (sq.ft)</label>
              <input
                name="areaSqft"
                type="number"
                value={form.areaSqft}
                onChange={handleChange}
                placeholder="e.g. 1800"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Location & Map Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900">Map & Coordinates</h3>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-700">Full Address</label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. Saket, New Delhi"
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Latitude</label>
              <input
                name="latitude"
                type="number"
                step="any"
                value={form.latitude}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Longitude</label>
              <input
                name="longitude"
                type="number"
                step="any"
                value={form.longitude}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">Pick Location on Map (Drag marker or click to position)</span>
            <LocationPickerMap
              lat={form.latitude}
              lng={form.longitude}
              onChange={handleMapChange}
            />
          </div>
        </div>

        {/* Image Upload */}
        <div className="border-t pt-6">
          <PropertyImageUpload files={files} setFiles={setFiles} />
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-4 border-t pt-6">
          <button
            type="button"
            onClick={() => navigate('/properties')}
            className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-750 transition hover:bg-slate-50 active:scale-95"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-500 active:scale-95 disabled:opacity-60"
          >
            {submitting ? 'Creating Listing…' : 'Publish Property'}
          </button>
        </div>
      </form>
    </div>
  );
}
