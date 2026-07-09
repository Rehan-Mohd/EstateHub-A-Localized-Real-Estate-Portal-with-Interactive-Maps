import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Shield, Star, Award, Compass, ArrowRight, BedDouble, Bath, Maximize } from 'lucide-react';
import propertiesService from '../../shared/services/properties.service';

export default function Home() {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await propertiesService.list();
        setFeatured((res?.data || []).slice(0, 3));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/properties?search=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate('/properties');
    }
  };

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-tr from-slate-950 via-slate-900 to-blue-950 text-white shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.1),transparent)]" />
        <div className="relative mx-auto max-w-5xl px-6 py-20 text-center md:py-28">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold tracking-wider text-blue-400 uppercase">
            <Award className="h-3.5 w-3.5" /> Premium Indian Real Estate Portal
          </span>
          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
            Find Your Dream Home in <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">India's Best Cities</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-350 leading-relaxed">
            Discover premium residential listings, manage your real estate portfolio, and connect directly with verified owners, developers, and agents.
          </p>

          {/* Search Box */}
          <form onSubmit={handleSearchSubmit} className="mx-auto mt-10 max-w-2xl rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur-md">
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative flex-1">
                <MapPin className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Enter locality, sector, or city (e.g. Noida, Gurgaon, Mumbai)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl bg-transparent py-3.5 pr-4 pl-12 text-sm placeholder-slate-450 outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <button type="submit" className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold transition hover:bg-blue-500 active:scale-95">
                Search Properties <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>

          {/* Mini Stats */}
          <div className="mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-10 text-center">
            <div>
              <p className="text-2xl font-bold sm:text-4xl">1,500+</p>
              <p className="text-xs text-slate-400 uppercase tracking-widest sm:text-sm">Verified Listings</p>
            </div>
            <div>
              <p className="text-2xl font-bold sm:text-4xl">750+</p>
              <p className="text-xs text-slate-400 uppercase tracking-widest sm:text-sm">Happy Families</p>
            </div>
            <div>
              <p className="text-2xl font-bold sm:text-4xl">100%</p>
              <p className="text-xs text-slate-400 uppercase tracking-widest sm:text-sm">Transparent Deals</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">Featured Listings</h2>
            <p className="mt-1 text-slate-500">Explore handpicked premium properties across prime locations.</p>
          </div>
          <Link to="/properties" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700">
            View all properties <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="animate-pulse space-y-4 rounded-3xl border bg-white p-4 shadow-sm">
                <div className="aspect-video w-full rounded-2xl bg-slate-200" />
                <div className="h-4 w-2/3 rounded bg-slate-200" />
                <div className="h-4 w-1/2 rounded bg-slate-200" />
              </div>
            ))}
          </div>
        ) : featured.length === 0 ? (
          <div className="rounded-3xl border border-dashed bg-white py-12 text-center text-slate-500">
            <Compass className="mx-auto h-12 w-12 text-slate-350" />
            <p className="mt-4 text-lg font-semibold">No listings available yet</p>
            <p className="text-sm">Be the first to list a premium property!</p>
            <Link to="/properties/new" className="mt-6 inline-flex rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500">
              Create Listing
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-3">
            {featured.map((property) => (
              <div key={property._id} className="group relative overflow-hidden rounded-3xl border bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                {/* Image Gallery Showcase */}
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  {property.images && property.images.length > 0 ? (
                    <img
                      src={property.images[0]}
                      alt={property.title}
                      className="h-full w-full object-cover transition duration-550 group-hover:scale-103"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center text-slate-400">
                      <Compass className="h-12 w-12 stroke-[1.25] text-slate-300" />
                      <span className="mt-2 text-xs">No image uploaded</span>
                    </div>
                  )}
                  <span className="absolute top-4 left-4 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-sm">
                    {property.propertyType.toLowerCase()}
                  </span>
                  <span className="absolute top-4 right-4 rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white shadow-md">
                    ₹{property.price?.toLocaleString('en-IN') || property.price}
                  </span>
                </div>

                {/* Details */}
                <div className="p-6">
                  <div className="flex items-center gap-1 text-sm text-slate-400">
                    <MapPin className="h-4 w-4 shrink-0 text-blue-500" />
                    <span className="truncate">{property.location}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-slate-950 group-hover:text-blue-600 transition-colors">
                    <Link to={`/properties/${property._id}`}>{property.title}</Link>
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-500">{property.description}</p>
                  
                  {/* Property Specs */}
                  <div className="mt-6 flex items-center justify-between border-t pt-4 text-xs font-medium text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <BedDouble className="h-4 w-4 text-blue-500" />
                      <span>{property.bedrooms} BHK</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Bath className="h-4 w-4 text-blue-500" />
                      <span>{property.bathrooms} Baths</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Maximize className="h-4 w-4 text-blue-500" />
                      <span>{property.areaSqft?.toLocaleString('en-IN')} sq.ft</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Why Choose Us */}
      <section className="rounded-3xl bg-slate-50 border p-8 md:p-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold text-slate-900">Why Property Buyers Trust Us</h2>
          <p className="mt-3 text-slate-500">We make real estate discovery transparent, reliable, and completely digital.</p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Compass className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-slate-950">Interactive Locality Maps</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Explore your future neighborhood dynamically. View roads, connectivity, and select exact coordinates using built-in maps.
            </p>
          </div>
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Shield className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-slate-950">Verified Listings</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Every home profile is audited. Connect directly with authentic homeowners and registered agents.
            </p>
          </div>
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Star className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-slate-950">Visual Inventories</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Browse detailed galleries showcasing clean interior and exterior visual inventories.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
