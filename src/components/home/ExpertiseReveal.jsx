import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const EXPERTISE_DATA = [
  { id: "01", title: "Digital Strategy", image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: "02", title: "Branding & Identity", image: "https://images.pexels.com/photos/2194261/pexels-photo-2194261.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: "03", title: "Web + App Development", image: "https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: "04", title: "User Experience (UI/UX)", image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600" },
  { id: "05", title: "Digital Marketing", image: "https://images.pexels.com/photos/905163/pexels-photo-905163.jpeg?auto=compress&cs=tinysrgb&w=600" }
];

export default function ExpertiseReveal() {
  const containerRef = useRef(null);
  const rowsRef = useRef([]);

  useEffect(() => {
    const context = gsap.context(() => {
      rowsRef.current.forEach((row) => {
        if (!row) return;
        const img = row.querySelector('.hover-image');
        gsap.set(img, { opacity: 0, scale: 0.6, xPercent: -50, yPercent: -50 });
        const xTo = gsap.quickTo(img, "x", { duration: 0.4, ease: "power3.out" });
        const yTo = gsap.quickTo(img, "y", { duration: 0.4, ease: "power3.out" });

        const handleMouseMove = (e) => {
          const bounds = row.getBoundingClientRect();
          xTo(e.clientX - bounds.left);
          yTo(e.clientY - bounds.top);
        };

        const handleMouseEnter = () => {
          gsap.to(img, { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" });
        };

        const handleMouseLeave = () => {
          gsap.to(img, { opacity: 0, scale: 0.6, duration: 0.3, ease: "power2.in" });
        };

        row.addEventListener("mousemove", handleMouseMove);
        row.addEventListener("mouseenter", handleMouseEnter);
        row.addEventListener("mouseleave", handleMouseLeave);
      });
    }, containerRef);

    return () => context.revert();
  }, []);

 return (
    <section 
      ref={containerRef} 
      className="w-full h-screen bg-[#c7c4c4] py-20 px-6 md:px-12 flex flex-col justify-center relative overflow-hidden z-30"
    >
      <div className="max-w-7xl w-full mx-auto relative">
        
        {/* Section Top Header - Slightly tighter spacing */}
        <div className="flex justify-between items-baseline border-b border-black/10 pb-6 mb-10">
          <h2 className="text-[12px] uppercase tracking-[0.2em] text-neutral-800">Our Expertise</h2>
          <span className="text-[10px] font-mono text-neutral-600">Provoking Possibilities</span>
        </div>

        {/* Headings List - py-8 instead of py-10 */}
        <div className="flex flex-col relative">
          {EXPERTISE_DATA.map((item, index) => (
            <div
              key={item.id}
              ref={el => rowsRef.current[index] = el}
              className="relative border-b border-black/10 py-8 flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-baseline gap-6 md:gap-10 pointer-events-none z-10">
                <span className="text-[10px] font-mono text-neutral-500">{item.id}</span>
                <h3 className="text-2xl sm:text-4xl md:text-5xl font-light tracking-tight uppercase text-neutral-800 group-hover:text-black transition-colors">
                  {item.title}
                </h3>
              </div>
              
              <span className="text-lg text-neutral-500 group-hover:translate-x-2 transition-transform duration-300">
                ↗
              </span>

              {/* Image Size slightly reduced for better flow */}
              <div className="hover-image absolute top-0 left-0 w-[220px] h-[280px] pointer-events-none rounded-lg overflow-hidden shadow-xl hidden md:block">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}