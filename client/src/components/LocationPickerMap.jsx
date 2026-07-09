import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix default marker icon issues in Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

export default function LocationPickerMap({ lat, lng, onChange }) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);

  // Maintain references to latest props to prevent map re-init loop
  const latRef = useRef(lat);
  const lngRef = useRef(lng);
  
  useEffect(() => {
    latRef.current = lat;
    lngRef.current = lng;
  }, [lat, lng]);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize map
    mapRef.current = L.map(mapContainerRef.current).setView([latRef.current, lngRef.current], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(mapRef.current);

    // Create marker
    markerRef.current = L.marker([latRef.current, lngRef.current], {
      draggable: true,
    }).addTo(mapRef.current);

    // Marker drag handler
    markerRef.current.on('dragend', () => {
      const pos = markerRef.current.getLatLng();
      onChange(pos.lat, pos.lng);
    });

    // Map click handler
    mapRef.current.on('click', (e) => {
      const { lat: clickLat, lng: clickLng } = e.latlng;
      markerRef.current.setLatLng([clickLat, clickLng]);
      onChange(clickLat, clickLng);
    });

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [onChange]);

  // Handle external updates to coordinates (e.g. from typing in inputs)
  useEffect(() => {
    if (mapRef.current && markerRef.current) {
      const markerLatLng = markerRef.current.getLatLng();
      if (markerLatLng.lat !== lat || markerLatLng.lng !== lng) {
        markerRef.current.setLatLng([lat, lng]);
        mapRef.current.panTo([lat, lng]);
      }
    }
  }, [lat, lng]);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-inner">
      <div ref={mapContainerRef} className="h-64 w-full" />
    </div>
  );
}
