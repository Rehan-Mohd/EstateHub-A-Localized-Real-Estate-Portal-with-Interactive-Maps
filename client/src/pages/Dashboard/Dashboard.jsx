import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import propertiesService from '../../shared/services/properties.service';
import appointmentsService from '../../shared/services/appointments.service';
import favoritesService from '../../shared/services/favorites.service';
import { Calendar, Heart, FileText, PlusCircle, Compass, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';

export default function Dashboard() {
  const { user } = useSelector((state) => state.auth);
  const [appointments, setAppointments] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [apptsRes, favsRes, propsRes] = await Promise.all([
          appointmentsService.list(),
          favoritesService.list(),
          propertiesService.list(),
        ]);
        
        setAppointments(apptsRes?.data || []);
        setFavorites(favsRes?.data || []);
        setProperties((propsRes?.data || []).slice(0, 3));
      } catch (error) {
        console.error('Failed to load dashboard statistics:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'CONFIRMED':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-xs font-bold text-green-700">
            <CheckCircle2 className="h-3 w-3" /> Confirmed
          </span>
        );
      case 'CANCELLED':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-xs font-bold text-red-700">
            <AlertTriangle className="h-3 w-3" /> Cancelled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-bold text-amber-700">
            <Clock className="h-3 w-3" /> Pending
          </span>
        );
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900">Welcome back, {user?.firstName || 'User'}!</h1>
        <p className="text-sm text-slate-500">Manage your scheduled property viewings, saved listings, and submissions from one unified panel.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Viewings Scheduled</span>
            <Calendar className="h-5 w-5 text-blue-500" />
          </div>
          <p className="font-display text-2xl font-extrabold text-slate-900">{appointments.length}</p>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Shortlisted Properties</span>
            <Heart className="h-5 w-5 text-red-500" />
          </div>
          <p className="font-display text-2xl font-extrabold text-slate-900">{favorites.length}</p>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-5 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Quick Action</span>
            <PlusCircle className="h-5 w-5 text-green-500" />
          </div>
          <Link to="/properties/new" className="inline-flex text-xs font-semibold text-blue-600 hover:text-blue-700">
            List a new property &rarr;
          </Link>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Appointments Section */}
        <div className="space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-950 flex items-center gap-1.5">
            <Calendar className="h-5 w-5 text-blue-500" />
            <span>Your Scheduled Viewings</span>
          </h2>

          {loading ? (
            <p className="text-xs text-slate-400">Loading appointments...</p>
          ) : appointments.length === 0 ? (
            <div className="rounded-2xl border border-dashed p-8 text-center text-slate-400 space-y-2">
              <Clock className="mx-auto h-8 w-8 text-slate-300" />
              <p className="text-sm font-semibold">No viewing appointments yet</p>
              <Link to="/properties" className="text-xs font-bold text-blue-600 hover:underline">
                Browse properties to book &rarr;
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {appointments.map((appt) => (
                <div key={appt._id} className="rounded-2xl border p-4 shadow-sm space-y-3 bg-white">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-sm text-slate-950 hover:text-blue-600">
                        <Link to={`/properties/${appt.property?._id || appt.property}`}>{appt.property?.title || 'Unknown Property'}</Link>
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">{appt.property?.location || 'Unknown Location'}</p>
                    </div>
                    {getStatusBadge(appt.status)}
                  </div>
                  <div className="flex flex-col gap-1.5 border-t pt-2.5 text-xs text-slate-500">
                    <p className="font-medium text-slate-700">Scheduled: {formatDate(appt.scheduledAt)}</p>
                    {appt.message && <p className="italic bg-slate-50 p-2 rounded-lg text-slate-600 mt-1">"{appt.message}"</p>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Listings Section */}
        <div className="space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-950 flex items-center gap-1.5">
            <Compass className="h-5 w-5 text-blue-500" />
            <span>Recent Platform Additions</span>
          </h2>

          {loading ? (
            <p className="text-xs text-slate-400">Loading listings...</p>
          ) : properties.length === 0 ? (
            <div className="rounded-2xl border border-dashed p-8 text-center text-slate-400 space-y-2">
              <FileText className="mx-auto h-8 w-8 text-slate-300" />
              <p className="text-sm font-semibold">No properties listed yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {properties.map((prop) => (
                <div key={prop._id} className="flex items-center justify-between rounded-2xl border p-4 shadow-sm bg-white hover:border-blue-300 transition">
                  <div className="space-y-1">
                    <p className="font-bold text-sm text-slate-950 hover:text-blue-600">
                      <Link to={`/properties/${prop._id}`}>{prop.title}</Link>
                    </p>
                    <p className="text-xs text-slate-400">{prop.location}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-display text-sm font-bold text-blue-600">₹{prop.price?.toLocaleString('en-IN')}</span>
                    <p className="text-2xs text-slate-400 uppercase mt-0.5 tracking-wider font-semibold">{prop.propertyType.toLowerCase()}</p>
                  </div>
                </div>
              ))}
              <Link to="/properties" className="inline-flex text-xs font-semibold text-blue-600 hover:text-blue-700 pt-1">
                Explore all listings &rarr;
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
