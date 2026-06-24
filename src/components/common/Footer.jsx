import React from 'react';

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
          
          <div className="space-y-4">
            <p className="text-white font-medium">UK</p>
            <p className="leading-relaxed">DESIGN ALLY.LTD.<br />Lorem ipsum dolor, sit amet consectetur</p>
          </div>

          <div className="space-y-4">
            <p className="text-white font-medium">US</p>
            <p className="leading-relaxed">DESIGN ALLY.LTD.<br />Lorem ipsum dolor, sit amet consectetur</p>
          </div>

          <div className="space-y-2">
            <a href="#" className="block hover:text-white transition-colors">Home</a>
            <a href="#" className="block hover:text-white transition-colors">About <span className="text-[9px]">17</span></a>
            <a href="#" className="block hover:text-white transition-colors">Expertise <span className="text-[9px]">06</span></a>
            <a href="#" className="block hover:text-white transition-colors">Works</a>
            <a href="#" className="block hover:text-white transition-colors">Contact<span className="text-[9px]">33</span></a>
          </div>

          <div className="space-y-2">
            <a href="#" className="block hover:text-white transition-colors">Brands <span className="text-[9px]">141</span></a>
            <a href="#" className="block hover:text-white transition-colors">Careers <span className="text-[9px]">04</span></a>
            <a href="#" className="block hover:text-white transition-colors">Inquiries</a>
          </div>

          <div className="space-y-4">
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">Fb</a>
              <a href="#" className="hover:text-white transition-colors">Ig</a>
              <a href="#" className="hover:text-white transition-colors">In</a>
              <a href="#" className="hover:text-white transition-colors">Bē</a>
            </div>
            <p className="mt-4">© 2026 Design Ally.</p>
            <div className="flex gap-4 underline underline-offset-4">
              <a href="#" className="hover:text-white transition-colors">Terms.</a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}