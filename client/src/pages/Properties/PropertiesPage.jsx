import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import propertiesService from '../../shared/services/properties.service';
import PropertiesMap from '../../components/PropertiesMap';
import { Search, SlidersHorizontal, BedDouble, Bath, Maximize, MapPin, Grid, Map } from 'lucide-react';

export default function PropertiesPage() {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  const [viewMode, setViewMode] = useState('list');

  const [filters, setFilters] = useState({
    search: initialSearch,
    propertyType: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
  });

  const loadProperties = async (query = {}) => {
    setLoading(true);
    try {
      const response = await propertiesService.list(query);
      setProperties(response?.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProperties({ search: initialSearch });
  }, [initialSearch]);

  const activeFilters = useMemo(() => ({
    search: filters.search,
    propertyType: filters.propertyType,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    bedrooms: filters.bedrooms,
  }), [filters]);

  const applyFilters = () => {
    loadProperties(activeFilters);
  };

  const resetFilters = () => {
    const cleared = { search: '', propertyType: '', minPrice: '', maxPrice: '', bedrooms: '' };
    setFilters(cleared);
    loadProperties(cleared);
  };

  return (
    <div className="flex flex-col gap-6 lg:h-[calc(100vh-140px)] lg:flex-row">
      
      {/* Left Column */}
      <div className="flex flex-1 flex-col overflow-hidden space-y-6 lg:pr-2">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold text-slate-900">Search Properties</h1>
            <p className="text-sm text-slate-500">Discover verified residential homes and properties in major cities.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex rounded-xl bg-slate-200 p-1 lg:hidden">
              <button
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${viewMode === 'list' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-650'}`}
              >
                <Grid className="h-3.5 w-3.5" /> List
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${viewMode === 'map' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-650'}`}
              >
                <Map className="h-3.5 w-3.5" /> Map
              </button>
            </div>
            
            <Link to="/properties/new" className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-500 active:scale-95">
              Add Listing
            </Link>
          </div>
        </div>

        {/* Filters */}
        <div className="rounded-2xl border bg-white p-4 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800 border-b pb-2">
            <SlidersHorizontal className="h-4 w-4 text-blue-500" />
            <span>Refine Search</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
            <div className="relative">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={filters.search}
                onChange={(event) => setFilters({ ...filters, search: event.target.value })}
                placeholder="Locality, sector, city..."
                className="w-full rounded-xl border border-slate-200 py-2 pr-3 pl-9 text-xs focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <select
                value={filters.propertyType}
                onChange={(event) => setFilters({ ...filters, propertyType: event.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
              >
                <option value="">Any Property Type</option>
                <option value="HOUSE">House</option>
                <option value="APARTMENT">Apartment</option>
                <option value="VILLA">Villa</option>
                <option value="TOWNHOUSE">Townhouse</option>
              </select>
            </div>

            <div>
              <select
                value={filters.bedrooms}
                onChange={(event) => setFilters({ ...filters, bedrooms: event.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
              >
                <option value="">Any Size (BHK)</option>
                <option value="1">1 BHK</option>
                <option value="2">2 BHK</option>
                <option value="3">3 BHK</option>
                <option value="4">4+ BHK</option>
              </select>
            </div>

            <div>
              <input
                value={filters.minPrice}
                onChange={(event) => setFilters({ ...filters, minPrice: event.target.value })}
                type="number"
                placeholder="Min Price (₹)"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <input
                value={filters.maxPrice}
                onChange={(event) => setFilters({ ...filters, maxPrice: event.target.value })}
                type="number"
                placeholder="Max Price (₹)"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex gap-2">
              <button onClick={applyFilters} className="flex-1 rounded-xl bg-slate-900 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 active:scale-95">
                Apply
              </button>
              <button onClick={resetFilters} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 active:scale-95">
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Listings List */}
        <div className={`flex-1 overflow-y-auto pr-1 ${viewMode === 'map' ? 'hidden lg:block' : 'block'}`}>
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-44 w-full animate-pulse rounded-2xl bg-slate-100" />
              ))}
            </div>
          ) : properties.length === 0 ? (
            <div className="rounded-2xl border border-dashed bg-white py-16 text-center text-slate-500">
              <SlidersHorizontal className="mx-auto h-12 w-12 text-slate-350" />
              <p className="mt-4 text-lg font-semibold">No Properties Match Your Criteria</p>
              <p className="text-sm">Try clearing search filters.</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {properties.map((property) => (
                <div
                  key={property._id}
                  onMouseEnter={() => setSelectedId(property._id)}
                  onMouseLeave={() => setSelectedId(null)}
                  className={`group flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-300 hover:shadow-md ${selectedId === property._id ? 'border-blue-500 ring-1 ring-blue-500/30' : 'border-slate-100'}`}
                >
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-slate-100 lg:aspect-[16/10]">
                    {property.images && property.images.length > 0 ? (
                      <img
                        src={property.images[0]}
                        alt={property.title}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-103"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center text-slate-400">
                        <MapPin className="h-10 w-10 stroke-[1.25]" />
                        <span className="mt-2 text-xxs">No image uploaded</span>
                      </div>
                    )}
                    <span className="absolute top-3 left-3 rounded-full bg-slate-900/80 px-2.5 py-0.5 text-2xs font-semibold tracking-wider text-white uppercase backdrop-blur-sm">
                      {property.propertyType.toLowerCase()}
                    </span>
                    <span className="absolute bottom-3 right-3 rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white shadow-md">
                      ₹{property.price?.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-1 text-slate-400 text-xs">
                      <MapPin className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                      <span className="truncate">{property.location}</span>
                    </div>
                    
                    <h3 className="mt-2 font-display font-bold text-base text-slate-950 truncate group-hover:text-blue-600 transition-colors">
                      <Link to={`/properties/${property._id}`}>{property.title}</Link>
                    </h3>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-50 pt-3 text-2xs font-medium text-slate-500">
                      <div className="flex items-center gap-1">
                        <BedDouble className="h-3.5 w-3.5 text-blue-500" />
                        <span>{property.bedrooms} BHK</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Bath className="h-3.5 w-3.5 text-blue-500" />
                        <span>{property.bathrooms} Baths</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Maximize className="h-3.5 w-3.5 text-blue-500" />
                        <span>{property.areaSqft?.toLocaleString('en-IN')} sq.ft</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Map Column */}
      <div className={`h-[50vh] lg:h-full lg:flex-1 ${viewMode === 'list' ? 'hidden lg:block' : 'block'}`}>
        <PropertiesMap
          properties={properties}
          selectedPropertyId={selectedId}
          onMarkerClick={(id) => setSelectedId(id)}
        />
      </div>

    </div>
  );
}
