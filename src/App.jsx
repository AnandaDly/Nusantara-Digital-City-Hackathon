import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Lenis from 'lenis';

import MapIndonesia from './components/MapIndonesia';
import CityShowcase from './components/CityShowcase';

function App() {
  // Inisialisasi Lenis untuk smooth scrolling yang mewah
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Cleanup saat komponen di-unmount
    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<MapIndonesia />} />
        <Route path="/kota/:cityName" element={<CityShowcase />} />
      </Routes>
    </Router>
  );
}

export default App;