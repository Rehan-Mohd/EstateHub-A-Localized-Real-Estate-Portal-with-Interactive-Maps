import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import propertiesService from '../../shared/services/properties.service';

const initialState = {
  title: '',
  description: '',
  location: '',
  price: '',
  bedrooms: '',
  bathrooms: '',
  areaSqft: '',
  propertyType: 'HOUSE',
};

export default function NewPropertyPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialState);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await propertiesService.create({
        ...form,
        price: Number(form.price),
        bedrooms: Number(form.bedrooms),
        bathrooms: Number(form.bathrooms),
        areaSqft: Number(form.areaSqft),
      });
      navigate('/properties');
    } catch (error) {
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-2xl border bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-semibold">List a property</h1>
      <p className="mt-3 text-slate-600">Create a draft listing with essential details for buyers and agents.</p>
      <form onSubmit={handleSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className="mb-1 block text-sm font-medium">Title</label>
          <input name="title" value={form.title} onChange={handleChange} required className="w-full rounded border px-3 py-2" />
        </div>
        <div className="md:col-span-2">
          <label className="mb-1 block text-sm font-medium">Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} required rows="4" className="w-full rounded border px-3 py-2" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Location</label>
          <input name="location" value={form.location} onChange={handleChange} required className="w-full rounded border px-3 py-2" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Price</label>
          <input name="price" type="number" value={form.price} onChange={handleChange} required className="w-full rounded border px-3 py-2" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Bedrooms</label>
          <input name="bedrooms" type="number" value={form.bedrooms} onChange={handleChange} className="w-full rounded border px-3 py-2" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Bathrooms</label>
          <input name="bathrooms" type="number" value={form.bathrooms} onChange={handleChange} className="w-full rounded border px-3 py-2" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Area sqft</label>
          <input name="areaSqft" type="number" value={form.areaSqft} onChange={handleChange} className="w-full rounded border px-3 py-2" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Property Type</label>
          <select name="propertyType" value={form.propertyType} onChange={handleChange} className="w-full rounded border px-3 py-2">
            <option value="HOUSE">House</option>
            <option value="APARTMENT">Apartment</option>
            <option value="VILLA">Villa</option>
            <option value="TOWNHOUSE">Townhouse</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <button type="submit" disabled={submitting} className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-60">
            {submitting ? 'Saving…' : 'Create listing'}
          </button>
        </div>
      </form>
    </div>
  );
}
