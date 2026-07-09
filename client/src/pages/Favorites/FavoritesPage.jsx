import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import favoritesService from '../../shared/services/favorites.service';
import { Heart, MapPin, BedDouble, Bath, Maximize, Compass } from 'lucide-react';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await favoritesService.list();
        setFavorites(response?.data || []);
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
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">Your Shortlist</h1>
        <p className="mt-1 text-slate-500">Keep track of properties you have saved to view or enquire about.</p>
      </div>

      {loading ? (
        <div className="grid gap-6 md:grid-cols-2">
          {[1, 2].map((n) => (
            <div key={n} className="h-44 animate-pulse rounded-2xl bg-slate-100" />
          ))}
        </div>
      ) : favorites.length === 0 ? (
        <div className="rounded-3xl border border-dashed bg-white py-16 text-center text-slate-400 space-y-3">
          <Heart className="mx-auto h-12 w-12 text-slate-350" />
          <p className="text-lg font-semibold">Your shortlist is empty</p>
          <p className="text-sm">Browse properties and tap "Save to Shortlist" to add them here.</p>
          <Link to="/properties" className="mt-4 inline-flex rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500">
            Browse Properties
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {favorites.map((favorite) => {
            const property = favorite.property;
            if (!property) return null;
            return (
              <div key={favorite._id} className="group flex overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                {/* Image */}
                <div className="relative aspect-square w-32 shrink-0 overflow-hidden bg-slate-100 sm:w-40">
                  {property.images && property.images.length > 0 ? (
                    <img
                      src={property.images[0]}
                      alt={property.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center text-slate-400">
                      <Compass className="h-8 w-8 stroke-[1.25]" />
                      <span className="mt-1 text-4xs">No image</span>
                    </div>
                  )}
                  <span className="absolute bottom-2 right-2 rounded-full bg-blue-600 px-2.5 py-0.5 text-2xs font-bold text-white shadow-md">
                    ₹{property.price?.toLocaleString('en-IN')}
                  </span>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col p-4 justify-between">
                  <div className="space-y-1">
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-4xs font-bold uppercase tracking-wider text-slate-500">
                      {property.propertyType?.toLowerCase()}
                    </span>
                    <h3 className="font-display font-bold text-sm text-slate-950 group-hover:text-blue-600 transition-colors line-clamp-1">
                      <Link to={`/properties/${property._id}`}>{property.title}</Link>
                    </h3>
                    <div className="flex items-center gap-1 text-slate-400 text-3xs">
                      <MapPin className="h-3 w-3 text-blue-500 shrink-0" />
                      <span className="truncate">{property.location}</span>
                    </div>
                  </div>

                  {/* Specs */}
                  <div className="flex items-center justify-between border-t pt-2 text-4xs font-medium text-slate-500">
                    <div className="flex items-center gap-1">
                      <BedDouble className="h-3 w-3 text-blue-500" />
                      <span>{property.bedrooms} BHK</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bath className="h-3 w-3 text-blue-500" />
                      <span>{property.bathrooms} Bath</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Maximize className="h-3 w-3 text-blue-500" />
                      <span>{property.areaSqft?.toLocaleString('en-IN')} sq.ft</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
