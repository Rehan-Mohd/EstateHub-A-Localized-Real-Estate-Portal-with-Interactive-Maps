import React from 'react';

export default function Contact() {
  return (
    <div className="space-y-6 rounded-3xl border bg-white p-8 shadow-sm">
      <div className="max-w-2xl space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Contact us</p>
        <h1 className="text-4xl font-semibold text-slate-900">Let’s talk about your next move.</h1>
        <p className="text-lg text-slate-600">
          Whether you are buying, selling, or managing a portfolio, our team is ready to help with advice and support.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border bg-slate-50 p-6">
          <h2 className="text-xl font-semibold text-slate-900">Visit our office</h2>
          <p className="mt-3 text-slate-600">123 Market Street, Downtown District</p>
          <p className="mt-2 text-slate-600">Mon–Fri • 8:00 AM to 6:00 PM</p>
          <p className="mt-2 text-slate-600">hello@estatehub.com • +1 (555) 014-2026</p>
        </div>

        <form className="space-y-4 rounded-2xl border bg-white p-6 shadow-sm">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Name</label>
            <input className="w-full rounded border px-3 py-2" placeholder="Your name" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
            <input className="w-full rounded border px-3 py-2" placeholder="you@example.com" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Message</label>
            <textarea rows="4" className="w-full rounded border px-3 py-2" placeholder="Tell us what you need." />
          </div>
          <button className="rounded bg-blue-600 px-4 py-2 text-white">Send message</button>
        </form>
      </div>
    </div>
  );
}
