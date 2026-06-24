import React, { useState } from 'react';

const SERVICES = [
  { id: "01", title: "Digital Strategy & Branding", details: "Market positioning, visual identities, product blueprints, and user research models engineered for elite performance indices." },
  { id: "02", title: "Creative Web Engineering", refinement: "High-fidelity interactive frontend, customized headless configurations, WebGL layouts, and fluid motion design parameters." },
  { id: "03", title: "UI/UX Experience Design", details: "Immersive interaction pipelines, wireframes, structural digital mapping, and user testing interfaces built with luxury aesthetics." }
];

export default function Capabilities() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    // Background updated to Beige
    <section className="w-full h-screen bg-[#c7c4c4] py-32 px-6 md:px-12 flex flex-col justify-center relative z-60">
      <div className="max-w-7xl w-full mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-baseline border-b border-black/20 pb-8 mb-12">
          <h2 className="text-xs uppercase tracking-widest text-black/60">Core Expertise // Capabilities</h2>
          <span className="text-xs font-mono text-black/60">(What We Build)</span>
        </div>

        <div className="flex flex-col">
          {SERVICES.map((service, idx) => (
            <div 
              key={service.id}
              className="border-b border-black/20 py-8 md:py-12 cursor-pointer transition-colors duration-300 group hover:border-black"
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-4">
                <span className="md:col-span-1 text-xs font-mono text-black/40 group-hover:text-black transition-colors">{service.id}</span>
                
                <h3 className="md:col-span-7 text-2xl sm:text-4xl uppercase tracking-tight text-black/60 group-hover:text-black transition-colors">
                  {service.title}
                </h3>
                
                <span className="md:col-span-4 text-right hidden md:block text-2xl font-light text-black/40 group-hover:text-black transition-colors">
                  {activeIndex === idx ? '−' : '+'}
                </span>
              </div>

              {/* Expandable Panel */}
              <div className={`grid grid-cols-1 md:grid-cols-12 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] overflow-hidden ${activeIndex === idx ? 'max-h-40 mt-6 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="md:col-start-2 md:col-span-8">
                  <p className="text-black/70 text-sm md:text-base leading-relaxed">
                    {service.details || service.refinement}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}