import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';

// Images import - Apne sahi path ke mutabiq adjust karein
import ex from '../../assets/ex.jpg';
import ex1 from '../../assets/ex1.jpg';
import ex2 from '../../assets/ex2.jpg';
import ex3 from '../../assets/ex3.jpg';
import ex4 from '../../assets/ex4.jpg';

gsap.registerPlugin(Draggable);

export default function ExpertiseSection() {
  const containerRef = useRef(null);
  const cursorRef = useRef(null);

  const expertiseData = [
    { title: "Digital Strategy", desc: "Insights & Trends", img: ex },
    { title: "Branding", desc: "Identity Design", img: ex1 },
    { title: "Web Development", desc: "Architecture", img: ex2 },
    { title: "User Experience", desc: "Interface Design", img: ex3 },
    { title: "Motion Design", desc: "Fluid Animations", img: ex4 },
    { title: "SEO Strategy", desc: "Search Performance", img: ex2 },
    { title: "Cloud Services", desc: "Scalable Solutions", img: ex1 },
    { title: "Content Creation", desc: "Brand Storytelling", img: ex3 }
  ];

  useEffect(() => {
    Draggable.create(containerRef.current, {
      type: "x",
      bounds: { minX: -1600, maxX: 0 },
      inertia: true,
      edgeResistance: 0.65,
    });
  }, []);

  return (
    <section 
className="py-32 overflow-hidden bg-[#0b0b0b] text-white cursor-none"
      onMouseMove={(e) => {
        // Cursor follow logic
        gsap.to(cursorRef.current, { x: e.clientX, y: e.clientY, duration: 0.3, ease: "power2.out" });
      }}
      onMouseEnter={() => {
        // 1. Global cursor ko hatane ke liye uska visibility zero kar dein
        const globalCursor = document.querySelector('.fixed.top-0.left-0.w-8.h-8'); // Yeh aapke custom cursor ki class/structure hai
        if (globalCursor) globalCursor.style.opacity = '0';
        
        gsap.to(cursorRef.current, { scale: 1, duration: 0.3 });
      }}
      onMouseLeave={() => {
        // 2. Global cursor ko wapas le aayein
        const globalCursor = document.querySelector('.fixed.top-0.left-0.w-8.h-8');
        if (globalCursor) globalCursor.style.opacity = '1';
        
        gsap.to(cursorRef.current, { scale: 0, duration: 0.3 });
      }}>
      <h3 className="px-[10%] text-sm uppercase tracking-[0.2em] opacity-60 mb-12">/ Expertise</h3>
      
      {/* Draggable Container - Note: Yahan koi Magnetic wrapper nahi hai */}
      <div ref={containerRef} className="flex gap-8 px-[10%] w-max">
        {expertiseData.map((item, i) => (
          <div key={i} className="w-[320px] group cursor-pointer select-none">
            <div className="h-[450px] bg-neutral-800 rounded-lg overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 ease-out">
               <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                  style={{ backgroundImage: `url(${item.img})` }} 
               />
            </div>
            
            <div className="mt-6 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
              <h4 className="text-2xl font-light">{item.title}</h4>
              <p className="text-sm mt-1">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Drag Cursor */}
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-24 h-24 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center pointer-events-none scale-0 z-50 mix-blend-difference"
      >
        <span className="text-xs font-bold uppercase tracking-widest text-white">Drag</span>
      </div>
    </section>
  );
}