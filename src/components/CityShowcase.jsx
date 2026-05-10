import React, { useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { citiesData } from '../data/citiesData';
import SmallCityMap from './SmallCityMap';

gsap.registerPlugin(ScrollTrigger);

const CityShowcase = () => {
  const { cityName } = useParams();
  const navigate = useNavigate();
  
  // Mengambil data berdasarkan cityName dari URL
  const data = citiesData[cityName.replace(/-/g, '')];

  const heroRef = useRef(null);
  const sectionRefs = useRef([]);
  sectionRefs.current = [];

  const addToRefs = (el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  useEffect(() => {
    if (!data) return;

    // Animasi Hero
    gsap.fromTo(heroRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.2 });

    // Animasi Scroll untuk setiap seksi
    sectionRefs.current.forEach((section) => {
      gsap.fromTo(section, 
        { opacity: 0, y: 50 }, 
        { 
          opacity: 1, y: 0, duration: 0.8, 
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
          }
        }
      );
    });
  }, [data]);

  if (!data) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-neutral-950 text-white">
        <h1 className="text-4xl font-bold mb-4">Kota Belum Tersedia</h1>
        <button onClick={() => navigate('/')} className="text-neon underline">Kembali ke Peta Utama</button>
      </div>
    );
  }

  return (
    <div className="bg-neutral-950 text-white selection:bg-neon selection:text-black">
      
      {/* Navigation */}
      <button 
        onClick={() => navigate('/')} 
        className="fixed top-6 left-6 z-[100] bg-neutral-900/80 border border-neutral-800 backdrop-blur-md px-6 py-2 rounded-full hover:border-neon transition-all"
      >
        ← Kembali
      </button>

      {/* 1. Hero Section */}
      <div ref={heroRef} className="h-[90vh] flex flex-col justify-center px-[10%] border-b border-neutral-900">
        <h1 className="text-7xl md:text-9xl font-black text-neon uppercase leading-none">{data.name}</h1>
        <p className="text-xl md:text-2xl text-neutral-500 mt-6 tracking-widest">{data.hero}</p>
      </div>

      {/* 2. Sejarah & Budaya (Guidebook: Sejarah, Budaya & Tradisi) */}
      <div ref={addToRefs} className="px-[10%] py-24 grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-neon text-sm tracking-[0.3em] uppercase mb-4">Sejarah Kota</h2>
          <p className="text-lg text-neutral-400 leading-relaxed">{data.history}</p>
        </div>
        <div>
          <h2 className="text-neon text-sm tracking-[0.3em] uppercase mb-4">Budaya & Tradisi</h2>
          <h3 className="text-3xl font-bold mb-4">{data.culture.title}</h3>
          <p className="text-lg text-neutral-400 leading-relaxed">{data.culture.desc}</p>
        </div>
      </div>

      {/* 3. Kuliner & Wisata (Guidebook: Kuliner Khas, Destinasi Wisata) */}
      <div ref={addToRefs} className="px-[10%] py-24 bg-neutral-900/50">
        <h2 className="text-4xl font-bold mb-12">Eksplorasi Lokal</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {data.culinary.map(item => (
            <div key={item.id} className="p-10 bg-neutral-950 border border-neutral-800 rounded-3xl">
              <h4 className="text-2xl font-bold mb-3">{item.title}</h4>
              <p className="text-neutral-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Teknologi (Guidebook: Perkembangan Teknologi & Potensi) */}
      <div ref={addToRefs} className="px-[10%] py-24">
        <div className="p-12 bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neon/20 rounded-[3rem]">
          <h2 className="text-neon text-sm tracking-[0.3em] uppercase mb-4">Teknologi & Potensi</h2>
          <h3 className="text-4xl font-bold mb-6">{data.tech.title}</h3>
          <p className="text-xl text-neutral-400 leading-relaxed mb-10 max-w-3xl">{data.tech.desc}</p>
          <button className="bg-neon text-black px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform">
            Lihat Dashboard Digital
          </button>
        </div>
      </div>

      {/* 5. Peta Kecil (Guidebook Requirement: Peta Kecil) */}
      <div ref={addToRefs} className="px-[10%] py-24 mb-20">
        <h2 className="text-2xl font-bold mb-8">Lokasi Digital</h2>
        <SmallCityMap coords={data.coords} />
        <p className="text-neutral-600 mt-4 text-center italic">Representasi Geografis {data.name} dalam Nusantara Digital City</p>
      </div>

    </div>
  );
};

export default CityShowcase;