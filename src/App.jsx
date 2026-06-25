import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollToTop from './components/common/ScrollToTop'; // Path check kar lein
// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ExpertisePage from './pages/ExpertisePage';
import PackagesPage from './pages/PackagesPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';



// Common Components
import Transition from './components/common/Transition';
import CustomCursor from './components/common/CustomCursor';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    // 1. Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    const updateRaf = (time) => { lenis.raf(time * 1000); };
    gsap.ticker.add(updateRaf);

    // 2. Stacking Scroll Logic
    const sections = gsap.utils.toArray(".panel");
    sections.forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        pin: true,
        pinSpacing: false,
      });
    });

    return () => {
      lenis.destroy();
      gsap.ticker.remove(updateRaf);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="bg-[#0b0b0b] text-[#f5f5f7] font-sans antialiased overflow-x-hidden">
        <Transition />
        <CustomCursor />
        <Navbar />
        
        {/* Yahan routing handle hogi */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/expertise" element={<ExpertisePage />} />
           <Route path="/packages" element={<PackagesPage />} />
                <Route path="/blogs" element={<BlogPage />} />
               
             
                   <Route path="/contact" element={<ContactPage />} />
        </Routes>
        
        <Footer />
      </div>
    </Router>
  );
}