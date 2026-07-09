import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import BookingCard from '../../components/BookingCard';
import SinglePropertyMap from '../../components/SinglePropertyMap';
import propertiesService from '../../shared/services/properties.service';
import favoritesService from '../../shared/services/favorites.service';
import { MapPin, BedDouble, Bath, Maximize, Heart, ArrowLeft, Shield } from 'lucide-react';

export default function PropertyDetailsPage() {
  const { id } = useParams();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await propertiesService.getById(id);
        setProperty(response?.data || null);

        if (isAuthenticated) {
          const favsResponse = await favoritesService.list();
          const favList = favsResponse?.data || [];
          const favorited = favList.some(
            (fav) => fav.property?._id === id || fav.property === id
          );
          setIsSaved(favorited);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id, isAuthenticated]);

  const handleToggleFavorite = async () => {
    if (!isAuthenticated) return;
    setSaving(true);
    try {
      await favoritesService.toggle(id);
      setIsSaved(!isSaved);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
        <p className="mt-4 text-slate-500">Loading property details...</p>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="mx-auto max-w-3xl rounded-3xl border border-dashed bg-white py-16 text-center text-slate-500">
        <h2 className="text-xl font-bold">Property Not Found</h2>
        <p className="mt-2 text-sm">The listing you are trying to view does not exist or has been removed.</p>
        <Link to="/properties" className="mt-6 inline-flex rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-500">
          Back to Search
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16">
      <div className="flex items-center justify-between border-b pb-4">
        <Link to="/properties" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-650 hover:text-blue-600">
          <ArrowLeft className="h-4 w-4" /> Back to listings
        </Link>

        {isAuthenticated && (
          <button
            onClick={handleToggleFavorite}
            disabled={saving}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold shadow-sm transition active:scale-95 ${
              isSaved
                ? 'border-red-150 bg-red-50 text-red-600'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Heart className={`h-4 w-4 ${isSaved ? 'fill-current text-red-500' : ''}`} />
            {isSaved ? 'Saved in Shortlist' : 'Save to Shortlist'}
          </button>
        )}
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        
        {/* Left Column */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border bg-slate-100 shadow-sm">
              {property.images && property.images.length > 0 ? (
                <img
                  src={property.images[activeImageIndex]}
                  alt={property.title}
                  className="h-full w-full object-cover transition-all duration-300"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center text-slate-400">
                  <Maximize className="h-16 w-16 stroke-[1.25]" />
                  <span className="mt-2 text-sm">No image uploaded for this listing</span>
                </div>
              )}
              <span className="absolute top-4 left-4 rounded-full bg-slate-900/80 px-3.5 py-1 text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-sm">
                {property.propertyType.toLowerCase()}
              </span>
            </div>

            {property.images && property.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {property.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImageIndex(index)}
                    className={`relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-xl border-2 transition ${activeImageIndex === index ? 'border-blue-600 shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'}`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-3xl border bg-white p-6 shadow-sm md:p-8 space-y-6">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-blue-600 font-bold uppercase tracking-wider">
                <Shield className="h-4 w-4 text-blue-500" />
                <span>Verified Listing</span>
              </div>
              <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
                {property.title}
              </h1>
              <div className="mt-3 flex items-center gap-1.5 text-sm text-slate-500">
                <MapPin className="h-4 w-4 shrink-0 text-blue-500" />
                <span>{property.location}</span>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 rounded-2xl bg-slate-50 p-5 sm:grid-cols-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Price</p>
                <p className="mt-1 font-display text-xl font-extrabold text-blue-600">₹{property.price?.toLocaleString('en-IN')}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Configuration</p>
                <div className="mt-1.5 flex items-center gap-1.5 font-semibold text-slate-800">
                  <BedDouble className="h-4 w-4 text-blue-500" />
                  <span>{property.bedrooms} BHK</span>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Bathrooms</p>
                <div className="mt-1.5 flex items-center gap-1.5 font-semibold text-slate-800">
                  <Bath className="h-4 w-4 text-blue-500" />
                  <span>{property.bathrooms} Baths</span>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Super Area</p>
                <div className="mt-1.5 flex items-center gap-1.5 font-semibold text-slate-800">
                  <Maximize className="h-4 w-4 text-blue-500" />
                  <span>{property.areaSqft?.toLocaleString('en-IN')} sq.ft</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 border-t pt-6">
              <h3 className="font-display text-lg font-bold text-slate-900">About the Property</h3>
              <p className="text-sm text-slate-650 leading-relaxed whitespace-pre-line">{property.description}</p>
            </div>
          </div>

          <div className="rounded-3xl border bg-white p-6 shadow-sm md:p-8 space-y-4">
            <h3 className="font-display text-lg font-bold text-slate-900">Locality Map</h3>
            <p className="text-xs text-slate-500">Explore surrounding connectivity and road map.</p>
            <SinglePropertyMap
              lat={property.latitude || 28.6139}
              lng={property.longitude || 77.2090}
              title={property.title}
              location={property.location}
            />
          </div>
        </div>

        {/* Right Column */}
        <div>
          <BookingCard propertyId={property._id} />
        </div>

      </div>
    </div>
  );
}
