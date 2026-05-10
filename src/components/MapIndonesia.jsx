import React, { useState } from "react";
import { MapContainer, GeoJSON } from "react-leaflet";
import { useNavigate } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import mapData from "../assets/gadm41_IDN_2 (1).json"; 

const MapIndonesia = () => {
  const navigate = useNavigate();
  const [hoveredCity, setHoveredCity] = useState("");

  const onEachFeature = (feature, layer) => {
    // 1. GAYA DEFAULT: Daratan putih, garis batas abu-abu terang
    layer.setStyle({
      fillColor: "#FFFFFF", 
      weight: 0.8,
      color: "#CBD5E1", // Setara dengan slate-300 di Tailwind
      fillOpacity: 1
    });

    layer.on({
      mouseover: (e) => {
        const l = e.target;
        // 2. EFEK HOVER: Daratan berubah menjadi merah, garis batas merah tua
        l.setStyle({ 
          fillColor: "#E52B2D", 
          weight: 1.5,
          color: "#991B1B" 
        });
        l.bringToFront(); // Mendorong daratan yang sedang di-hover ke atas layer lain
        setHoveredCity(feature.properties.NAME_2);
      },
      mouseout: (e) => {
        const l = e.target;
        // 3. EFEK MOUSEOUT: Kembali ke gaya default putih
        l.setStyle({ 
          fillColor: "#FFFFFF", 
          weight: 0.8,
          color: "#CBD5E1"
        });
        setHoveredCity("");
      },
      click: () => {
        const cityName = feature.properties.NAME_2;
        if (cityName) {
          const formattedName = cityName.toLowerCase().replace(/\s+/g, '-');
          navigate(`/kota/${formattedName}`);
        }
      }
    });
  };

  return (
    // Latar belakang diubah dari gelap menjadi terang (bg-slate-50)
    <div className="relative w-full h-screen bg-slate-50 overflow-hidden">
      
      <div className="absolute top-[8%] left-[5%] z-[1000] pointer-events-none">
        {/* Teks diubah menjadi warna gelap */}
        <h1 className="text-5xl md:text-6xl font-bold tracking-wider leading-tight text-slate-900">
          Nusantara<br/>
          <span className="text-merah-nasional">Digital City</span>
        </h1>
        <p className="text-slate-600 text-lg mt-4 max-w-md">
          Eksplorasi potensi sejarah, budaya, kuliner, dan masa depan teknologi di setiap sudut Indonesia.
        </p>
      </div>

      <div className="w-full h-full">
        <MapContainer 
          center={[-2.5, 118]} 
          zoom={5}             
          zoomControl={false}  
          scrollWheelZoom={true} 
          className="w-full h-full drop-shadow-xl" // Tambahan drop-shadow agar pulau terlihat menonjol
        >
          <GeoJSON data={mapData} onEachFeature={onEachFeature} />
        </MapContainer>
      </div>

      {hoveredCity && (
        // Indikator nama kota diubah teksnya menjadi gelap
        <div className="absolute bottom-[8%] right-[5%] text-slate-900 text-4xl md:text-5xl font-light z-[1000] pointer-events-none">
          {hoveredCity}
        </div>
      )}
    </div>
  );
};

export default MapIndonesia;