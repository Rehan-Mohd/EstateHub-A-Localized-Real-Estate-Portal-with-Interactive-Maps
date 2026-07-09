import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix default marker icons in Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const activeIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [32, 48],
  iconAnchor: [16, 48],
  popupAnchor: [0, -48],
  shadowSize: [51, 48]
});

export default function PropertiesMap({ properties, selectedPropertyId, onMarkerClick }) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersGroupRef = useRef(null);
  const markerMapRef = useRef({});

  useEffect(() => {
    if (!mapContainerRef.current) return;

    let center = [28.6139, 77.2090]; // Delhi
    if (properties.length > 0) {
      const first = properties[0];
      if (first.latitude && first.longitude) {
        center = [first.latitude, first.longitude];
      }
    }

    mapRef.current = L.map(mapContainerRef.current, {
      zoomControl: false
    }).setView(center, 11);

    L.control.zoom({ position: 'bottomright' }).addTo(mapRef.current);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(mapRef.current);

    markersGroupRef.current = L.layerGroup().addTo(mapRef.current);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current || !markersGroupRef.current) return;

    markersGroupRef.current.clearLayers();
    markerMapRef.current = {};

    if (properties.length === 0) return;

    const bounds = [];

    properties.forEach((property) => {
      const lat = property.latitude || 28.6139;
      const lng = property.longitude || 77.2090;

      const marker = L.marker([lat, lng])
        .addTo(markersGroupRef.current)
        .bindPopup(`
          <div style="font-family: sans-serif; padding: 4px; max-width: 200px;">
            <p style="font-weight: 700; margin: 0 0 4px 0; font-size: 14px; color: #1e293b;">${property.title}</p>
            <p style="color: #64748b; font-size: 12px; margin: 0 0 6px 0;">${property.location}</p>
            <p style="font-weight: 700; color: #026fc7; margin: 0; font-size: 14px;">₹${property.price?.toLocaleString('en-IN')}</p>
            <a href="/properties/${property._id}" style="display: inline-block; margin-top: 8px; font-size: 11px; font-weight: 600; text-decoration: none; color: #fff; background: #026fc7; padding: 4px 8px; border-radius: 4px;">View Details</a>
          </div>
        `);

      marker.on('click', () => {
        if (onMarkerClick) {
          onMarkerClick(property._id);
        }
      });

      markerMapRef.current[property._id] = marker;
      bounds.push([lat, lng]);
    });

    if (bounds.length > 0) {
      mapRef.current.fitBounds(bounds, { padding: [50, 50], maxZoom: 14 });
    }
  }, [properties, onMarkerClick]);

  useEffect(() => {
    if (!mapRef.current) return;

    const marker = markerMapRef.current[selectedPropertyId];
    if (marker) {
      const latLng = marker.getLatLng();
      mapRef.current.panTo(latLng);
      marker.openPopup();
      
      marker.setIcon(activeIcon);

      Object.keys(markerMapRef.current).forEach((id) => {
        if (id !== selectedPropertyId) {
          markerMapRef.current[id].setIcon(new L.Icon.Default());
        }
      });
    } else {
      Object.keys(markerMapRef.current).forEach((id) => {
        markerMapRef.current[id].setIcon(new L.Icon.Default());
      });
    }
  }, [selectedPropertyId]);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-3xl border shadow-md">
      <div ref={mapContainerRef} className="h-full w-full" />
    </div>
  );
}
