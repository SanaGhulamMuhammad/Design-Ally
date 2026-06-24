import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const GRID_PROJECTS = [
  { id: "01", title: "NEXUS LABS", tags: "WEBGL / ARCHITECTURE", img: "https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=800", speed: 0.1 },
  { id: "02", title: "KRYPTON UNIVERSE", tags: "BRANDING / 3D", img: "https://images.pexels.com/photos/248533/pexels-photo-248533.jpeg?auto=compress&cs=tinysrgb&w=800", speed: -0.15 },
  { id: "03", title: "AETHERIA REALM", tags: "UI/UX / LUXURY", img: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800", speed: 0.05 },
  { id: "04", title: "CHRONO STUDIO", tags: "DIGITAL STRATEGY", img: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800", speed: -0.1 }
];

export default function PortfolioGrid() {
  const containerRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Har card par subtle speed multiplier apply karenge parallax scroll ke liye
      itemsRef.current.forEach((item, idx) => {
        if (!item) return;
        const speed = GRID_PROJECTS[idx].speed;

        gsap.fromTo(item,
          { y: 0 },
          {
            y: () => speed * window.innerHeight,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full bg-[#0b0b0b] py-32 px-6 md:px-12 relative z-30 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto">
        
        {/* Header Title Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 border-b border-white/10 pb-12 mb-24">
          <h2 className="md:col-span-4 text-xs font-mono uppercase tracking-widest text-neutral-500 mt-2"></h2>
          <h3 className="md:col-span-8 text-4xl sm:text-6xl uppercase font-light tracking-tighter text-neutral-200">
            Selected case studies <br />
            <span className="text-neutral-600">built for the future.</span>
          </h3>
        </div>

        {/* Asymmetric Staggered Grid Container */}
    
<div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8 justify-items-center">
          {GRID_PROJECTS.map((project, idx) => (
<div
  key={project.id}
  ref={el => itemsRef.current[idx] = el}
  className={`w-full max-w-sm mx-auto group cursor-pointer ${idx % 2 === 1 ? 'md:mt-32' : ''}`}
>
              {/* Outer Mask Image Framework */}
           
<div className="w-full aspect-[4/5] bg-neutral-900 overflow-hidden rounded-md relative border border-white/5">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] scale-100 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
              </div>

              {/* Text Meta Descriptions */}
              <div className="mt-8 flex justify-between items-start border-t border-white/5 pt-4">
                <div>
                  <h4 className="text-xl tracking-tight uppercase font-medium text-neutral-200 group-hover:text-white transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-xs font-mono text-neutral-500 uppercase tracking-widest mt-1">
                    {project.tags}
                  </p>
                </div>
                <span className="text-sm font-mono text-neutral-600 group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
                  {project.id} →
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}