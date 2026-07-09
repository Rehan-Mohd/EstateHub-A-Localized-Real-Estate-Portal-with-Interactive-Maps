import React from 'react';

const highlights = [
  {
    title: 'Trusted guidance',
    description: 'From first-time buyers to seasoned investors, our team helps every client move with confidence.',
  },
  {
    title: 'Smart tools',
    description: 'Track listings, save favorites, and manage your property portfolio from one elegant dashboard.',
  },
  {
    title: 'Local expertise',
    description: 'We combine market insight with personal service to connect people with the right place.',
  },
];

export default function About() {
  return (
    <div className="space-y-8 rounded-3xl border bg-white p-8 shadow-sm">
      <div className="max-w-3xl space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">About EstateHub</p>
        <h1 className="text-4xl font-semibold text-slate-900">Modern real estate experiences for buyers, sellers, and agents.</h1>
        <p className="text-lg text-slate-600">
          EstateHub brings together discovery, management, and communication in one polished platform. Whether you are listing a home or searching for your next investment, everything is built to feel smooth and trustworthy.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {highlights.map((item) => (
          <div key={item.title} className="rounded-2xl border bg-slate-50 p-5">
            <h2 className="text-lg font-semibold text-slate-900">{item.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{item.description}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-slate-900 p-8 text-white">
        <h2 className="text-2xl font-semibold">Built for growth</h2>
        <p className="mt-3 max-w-2xl text-slate-300">
          EstateHub is designed to simplify property discovery and portfolio management while giving agents and sellers a professional place to showcase listings.
        </p>
      </div>
    </div>
  );
}
