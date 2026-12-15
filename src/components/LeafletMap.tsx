import React, { useEffect, useRef } from 'react';
import type { Destination } from '../types';
import { resolveAssetPath } from '../utils/helpers';

declare global {
  interface Window {
    L: any;
  }
}

interface LeafletMapProps {
  destinations: Destination[];
  center?: [number, number];
  zoom?: number;
  height?: string;
  id?: string;
}

export const LeafletMap: React.FC<LeafletMapProps> = ({
  destinations,
  center = [7.8731, 80.7718],
  zoom = 7,
  height = '500px',
  id = 'sl-leaflet-map',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    const L = window.L;
    if (!L || !containerRef.current) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const map = L.map(containerRef.current).setView(center, zoom);
    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    destinations.forEach((d) => {
      if (typeof d.latitude !== 'number' || typeof d.longitude !== 'number') return;

      const customIcon = L.divIcon({
        className: 'custom-leaflet-marker',
        html: '<i class="fa fa-map-marker"></i>',
        iconSize: [32, 32],
        iconAnchor: [16, 32],
      });

      const imgSrc = d.images && d.images[0] ? resolveAssetPath(d.images[0].imageUrl) : '/img/destinations/sigiriya-rock-fortress.jpg';
      const popupHtml = `
        <div style="min-width: 220px; font-family: inherit;">
          <img src="${imgSrc}" style="width: 100%; height: 110px; object-fit: cover; border-radius: 6px; margin-bottom: 8px;" referrerpolicy="no-referrer" />
          <h6 style="margin: 0 0 4px 0; font-weight: 700; color: #0f172a;">${d.name}</h6>
          <p style="margin: 0 0 8px 0; font-size: 12px; color: #64748b;">${d.shortDescription ? d.shortDescription.slice(0, 85) + '...' : ''}</p>
          <a href="/places/${d.slug}" style="display: inline-block; background: #0f766e; color: #fff; padding: 4px 10px; border-radius: 4px; font-size: 12px; font-weight: 600; text-decoration: none;">Explore Guide &rarr;</a>
        </div>
      `;

      L.marker([d.latitude, d.longitude], { icon: customIcon }).addTo(map).bindPopup(popupHtml);
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [destinations, center[0], center[1], zoom]);

  return <div id={id} ref={containerRef} style={{ width: '100%', height, borderRadius: '14px' }} />;
};
