import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Calendar, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import appointmentsService from '../shared/services/appointments.service';

export default function BookingCard({ propertyId }) {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [scheduledAt, setScheduledAt] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState('');
  const [errorNotice, setErrorNotice] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setNotice('');
    setErrorNotice('');

    if (!isAuthenticated) {
      setErrorNotice('Please sign in to schedule a property viewing.');
      return;
    }

    setSubmitting(true);
    try {
      await appointmentsService.create({ property: propertyId, scheduledAt, message });
      setNotice('Viewing request submitted successfully! The agent will contact you soon.');
      setScheduledAt('');
      setMessage('');
    } catch (error) {
      setErrorNotice(error?.response?.data?.message || 'Unable to submit your viewing request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="sticky top-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-lg">
      <h2 className="font-display text-xl font-bold text-slate-900">Schedule a Viewing</h2>
      <p className="mt-1 text-xs text-slate-500">Pick a convenient date and time to visit this property with an agent.</p>
      
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">Preferred Date & Time</label>
          <div className="relative">
            <Calendar className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="datetime-local"
              value={scheduledAt}
              onChange={(event) => setScheduledAt(event.target.value)}
              required
              className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-10 text-xs focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">Additional Notes</label>
          <div className="relative">
            <FileText className="absolute top-3.5 left-3.5 h-4 w-4 text-slate-400" />
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              rows="3"
              placeholder="Tell us if you have any questions or specific requirements..."
              className="w-full rounded-xl border border-slate-200 py-3 pr-4 pl-10 text-xs focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-blue-600 py-3 text-xs font-semibold text-white shadow-md transition hover:bg-blue-500 active:scale-95 disabled:opacity-60"
        >
          {submitting ? 'Requesting Appointment…' : 'Book Viewing Appointment'}
        </button>
      </form>

      {notice && (
        <div className="mt-4 flex gap-2 rounded-xl bg-green-50 p-3 text-xs text-green-700">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-green-500" />
          <span>{notice}</span>
        </div>
      )}

      {errorNotice && (
        <div className="mt-4 flex gap-2 rounded-xl bg-red-50 p-3 text-xs text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-500" />
          <span>{errorNotice}</span>
        </div>
      )}
    </div>
  );
}
