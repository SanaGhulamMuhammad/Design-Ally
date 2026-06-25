import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full h-screen bg-[#0a0a0a] flex flex-col justify-end pb-16 px-6 md:px-16 text-white relative z-70 overflow-hidden">
      
      {/* Subtle background dots */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDQwIDQwIj48cGF0aCBkPSJNMzAuNSAxMC41Yy0xLjEgMC0yIC45LTIgMnMuOSAyIDIgMiAyLS45IDItMi0uOS0yLTItMnoiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L3N2Zz4=')] opacity-50 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        
        {/* "Let's Connect" Section */}
        <div className="mb-16">
          <h2 className="text-7xl md:text-8xl lg:text-9xl leading-[1.1] tracking-wider font-thin text-left">
            Let's Connect.
          </h2>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 text-[12px] uppercase tracking-widest text-neutral-300">
          
          {/* Company Info */}
          <div className="space-y-4 md:col-span-1">
            <p className="text-white font-medium text-sm">Design Ally</p>
            <p className="leading-relaxed text-[11px] font-normal tracking-normal uppercase">
              The Design Ally is a leading IT services company, offering innovative solutions tailored to meet the unique needs of businesses.
            </p>
          </div>

          {/* Useful Links */}
               <div className="space-y-3">
            <p className="text-white font-medium text-sm">Useful Links</p>
              <Link to="/" className="block hover:text-white transition-colors text-[11px]">Home</Link>
            <Link to="/about" className="block hover:text-white transition-colors text-[11px]">About</Link>
              <Link to="/expertise" className="block hover:text-white transition-colors text-[11px]">Our Expertise</Link>
            <Link to="/packages" className="block hover:text-white transition-colors text-[11px]">Packages</Link>
          
          
            <Link to="/blogs" className="block hover:text-white transition-colors text-[11px]">Blogs</Link>
            <Link to="/contact" className="block hover:text-white transition-colors text-[11px]">Contact Us</Link>
          </div>

          {/* Contact Us */}
          <div className="space-y-3 md:col-span-1">
            <p className="text-white font-medium text-sm">Contact Us</p>
            <p className="text-[11px] font-normal tracking-normal leading-relaxed">
              1 Dufferin St, London, EC1Y 8NA
            </p>
            <p className="text-[11px] font-normal tracking-normal leading-relaxed">
              27 Old Gloucester Street, London, England, WC1N 3AX
            </p>
            <p className="text-[11px] font-normal tracking-normal">
              <span className="text-white/60">Company Number:</span> 16011766
            </p>
            <p className="text-[11px] font-normal tracking-normal">
              <a href="mailto:Info@designally.com" className="hover:text-white transition-colors">Info@designally.com</a>
            </p>
            <p className="text-[11px] font-normal tracking-normal">
              <a href="tel:+442081233482" className="hover:text-white transition-colors">+44 208 123 3482</a>
            </p>
            <p className="text-[11px] font-normal tracking-normal">
              <a href="tel:+442038552064" className="hover:text-white transition-colors">+44 203 855 2064</a>
            </p>
          </div>

          {/* Subscribe Us */}
          <div className="space-y-4 md:col-span-2">
            <p className="text-white font-medium text-sm">Subscribe Us</p>
            <p className="text-[11px] font-normal tracking-normal leading-relaxed">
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

        {/* Footer Bottom */}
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