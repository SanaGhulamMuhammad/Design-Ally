import React from 'react';

const ARTICLES = [
  { date: "JUNE 2026", cat: "INSIGHT", title: "The Next Decade of Digital Craftsmanship & Motion" },
  { date: "MAY 2026", cat: "AWARDS", title: "Honoring Radical Simplification in Web Architectures" },
  { date: "APRIL 2026", cat: "OPINION", title: "Why WebGL and Canvas Interactivity is Luxury's New Frontier" }
];

export default function Journal() {
  return (
    <section className="w-full h-screen bg-[#c7c4c4]  flex flex-col justify-center px-6 md:px-12 relative z-40 border-t border-black/10">
      <div className="max-w-7xl w-full mx-auto">
        
        {/* Section Identifier */}
        <div className="flex justify-between items-baseline border-b border-black/10 pb-8 mb-16">
          <h2 className="text-xs uppercase tracking-widest text-black/60">Publications</h2>
          
          <span className="text-xs font-mono text-black/60">Journal & Thoughts</span>
        </div>

        {/* Minimal Layout Rows Structure */}
        <div className="flex flex-col">
          {ARTICLES.map((art, idx) => (
            <div 
              key={idx}
              className="relative py-12 border-b border-black/10 flex flex-col md:flex-row md:items-center justify-between group cursor-pointer overflow-hidden"
            >
              {/* Dynamic Hover Background */}
              <div className="absolute inset-0 bg-[#121212] -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] z-0" />

              {/* Data Row Layout */}
              <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-16 z-10 relative pointer-events-none">
                <div className="flex gap-6 text-xs font-mono text-black/50 group-hover:text-neutral-400 transition-colors">
                  <span>{art.date}</span>
                  <span>//</span>
                  <span className="text-black/40 group-hover:text-neutral-500">{art.cat}</span>
                </div>
                
                <h3 className="text-xl sm:text-2xl md:text-3xl font-light text-black/80 group-hover:text-white transition-colors duration-300 tracking-tight">
                  {art.title}
                </h3>
              </div>

              {/* Arrow Key Indicator */}
              <div className="mt-4 md:mt-0 z-10 relative pointer-events-none text-black/50 group-hover:text-white group-hover:translate-x-2 transition-transform duration-300 text-lg">
                Read ↗
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}