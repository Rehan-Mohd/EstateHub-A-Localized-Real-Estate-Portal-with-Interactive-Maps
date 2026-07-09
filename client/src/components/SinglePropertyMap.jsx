import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix default icons in Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

export default function SinglePropertyMap({ lat, lng, title, location }) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize map
    mapRef.current = L.map(mapContainerRef.current, {
      zoomControl: false,
      scrollWheelZoom: false, // disable scrolling zoom on details page for better scroll feel
    }).setView([lat, lng], 14);

    L.control.zoom({ position: 'bottomright' }).addTo(mapRef.current);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(mapRef.current);

    // Create marker
    L.marker([lat, lng])
      .addTo(mapRef.current)
      .bindPopup(`
        <div style="font-family: sans-serif; padding: 2px;">
          <p style="font-weight: 700; margin: 0 0 2px 0; font-size: 13px;">${title}</p>
          <p style="color: #64748b; font-size: 11px; margin: 0;">${location}</p>
        </div>
      `)
      .openPopup();

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [lat, lng, title, location]);

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-md">
      <div ref={mapContainerRef} className="h-72 w-full" />
    </div>
  );
}
