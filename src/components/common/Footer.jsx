import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const bgRef = useRef(null);

  useEffect(() => {
    // ============================================
    // SIMPLE ANIMATION - NO GSAP DEPENDENCY
    // ============================================
    let startTime = Date.now();
    let animationId;

    function animate() {
      const elapsed = (Date.now() - startTime) / 1000; // seconds
      
     const scale = 1 + Math.sin(elapsed * 0.15) * 0.04;  // ← 0.08 se 0.15 karein (fast zoom)
const shiftX = Math.sin(elapsed * 0.15) * 15;       // ← 0.06 se 0.12 karein (fast left/right)
const shiftY = Math.cos(elapsed * 0.15) * 10; 
      if (bgRef.current) {
        bgRef.current.style.transform = `scale(${scale}) translate(${shiftX}px, ${shiftY}px)`;
      }
      
      animationId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  return (
    <footer className="w-full min-h-screen flex flex-col justify-end pb-16 px-6 md:px-16 text-white relative overflow-hidden dark-section">
      
      {/* ============================================
          BACKGROUND IMAGE - ANIMATED
          ============================================ */}
      <div 
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url('https://static.vecteezy.com/system/resources/previews/008/555/670/original/abstract-grey-black-shadow-curve-overlap-design-modern-futuristic-background-vector.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          willChange: 'transform',
        }}
      />

      {/* ============================================
          DARK OVERLAY
          ============================================ */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 40%, rgba(0,0,0,0.95) 80%, rgba(0,0,0,1) 100%)'
        }}
      />

      {/* ============================================
          MAIN CONTENT
          ============================================ */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        
        <div className="mb-16">
          <h2 className="text-7xl md:text-8xl lg:text-9xl leading-[1.1] tracking-wider font-thin text-white">
            Let's Connect.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 text-[12px] uppercase tracking-widest text-neutral-400">
          
          <div className="space-y-4 md:col-span-1">
            <p className="text-white font-medium text-sm">Design Ally</p>
            <p className="leading-relaxed text-[11px] font-normal tracking-normal text-neutral-500">
              The Design Ally is a leading IT services company, offering innovative solutions tailored to meet the unique needs of businesses.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-white font-medium text-sm">Useful Links</p>
            <Link to="/" className="block hover:text-white transition-colors text-[11px]">Home</Link>
            <Link to="/about" className="block hover:text-white transition-colors text-[11px]">About</Link>
            <Link to="/expertise" className="block hover:text-white transition-colors text-[11px]">Our Expertise</Link>
            <Link to="/packages" className="block hover:text-white transition-colors text-[11px]">Packages</Link>
            <Link to="/blogs" className="block hover:text-white transition-colors text-[11px]">Blogs</Link>
            <Link to="/contact" className="block hover:text-white transition-colors text-[11px]">Contact Us</Link>
          </div>

          <div className="space-y-3 md:col-span-1">
            <p className="text-white font-medium text-sm">Contact Us</p>
            <p className="text-[11px] font-normal tracking-normal leading-relaxed text-neutral-400">
              1 Dufferin St, London, EC1Y 8NA
            </p>
            <p className="text-[11px] font-normal tracking-normal leading-relaxed text-neutral-400">
              27 Old Gloucester Street, London, England, WC1N 3AX
            </p>
            <p className="text-[11px] font-normal tracking-normal text-neutral-500">
              <span>Company Number:</span> 16011766
            </p>
            <p className="text-[11px] font-normal tracking-normal">
              <a href="mailto:Info@designally.com" className="text-neutral-400 hover:text-white transition-colors">Info@designally.com</a>
            </p>
            <p className="text-[11px] font-normal tracking-normal">
              <a href="tel:+442081233482" className="text-neutral-400 hover:text-white transition-colors">+44 208 123 3482</a>
            </p>
            <p className="text-[11px] font-normal tracking-normal">
              <a href="tel:+442038552064" className="text-neutral-400 hover:text-white transition-colors">+44 203 855 2064</a>
            </p>
          </div>

          <div className="space-y-4 md:col-span-2">
            <p className="text-white font-medium text-sm">Subscribe Us</p>
            <p className="text-[11px] font-normal tracking-normal leading-relaxed text-neutral-400">
              Subscribe our newsletter for future updates. don't worry we don't spam your email address
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors"
              />
              <button className="px-6 py-3 bg-white text-black text-[11px] uppercase tracking-[0.2em] rounded-lg hover:bg-white/90 transition-all duration-300 font-medium whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-neutral-500">
          <p>© 2026 Design Ally. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}