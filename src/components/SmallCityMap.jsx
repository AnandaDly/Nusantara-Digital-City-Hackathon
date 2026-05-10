import React from 'react';
import { MapContainer, TileLayer, Marker, Circle } from 'react-leaflet';
import "leaflet/dist/leaflet.css";

const SmallCityMap = ({ coords }) => {
  if (!coords) return null;

  return (
    <div className="w-full h-64 md:h-96 rounded-3xl overflow-hidden border border-neutral-800 grayscale">
      <MapContainer 
        center={coords} 
        zoom={12} 
        zoomControl={false} 
        dragging={false} 
        scrollWheelZoom={false}
        className="w-full h-full"
      >
        {/* Menggunakan TileLayer gelap yang minimalis */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        {/* Indikator lokasi kota */}
        <Circle 
          center={coords} 
          radius={1000} 
          pathOptions={{ fillColor: '#00FFaa', color: '#00FFaa', weight: 1, fillOpacity: 0.4 }} 
        />
        <Marker position={coords} />
      </MapContainer>
    </div>
  );
};

export default SmallCityMap;