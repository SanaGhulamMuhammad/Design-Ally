import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useNavigate } from 'react-router-dom';
import Magnetic from "../common/Magnetic";

export default function AgencyIntro() {
    const navigate = useNavigate();
  const containerRef = useRef(null);
  const textLinesRef = useRef([]);

  useEffect(() => {
  
    const ctx = gsap.context(() => {
      // Find all paragraph elements inside our refs array
      const targets = textLinesRef.current.filter(Boolean);

      gsap.fromTo(targets,
        { y: "100%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          duration: 1.2,
          ease: "power4.out",
          stagger: 0.15,
          
        }
      );
      
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
     className="w-full h-screen bg-[#0b0b0b] py-32 px-6 md:px-12 flex flex-col justify-center border-b border-white/5 relative z-20"
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
        
        {/* Left Column: Label Indicator */}
        <div className="md:col-span-3">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-6 md:mb-0">
            01  Who We Are
          </span>
        </div>

        {/* Right Column: Premium Staggered Typography Mask */}
        <div className="md:col-span-8 max-w-3xl">
          {[
            "We design and develop custom SaaS platforms, mobile apps, CRM systems, ",
            "ERP dashboards, and automation tools that help businesses operate faster and grow smarter.",
            "help businesses operate faster and grow smarter.",
          
          ].map((line, idx) => (
            <div key={idx} className="overflow-hidden py-2 mb-2">
              <p 
                ref={el => textLinesRef.current[idx] = el}
                className="text-2xl sm:text-4xl md:text-5xl font-thin tracking-tight leading-tight text-white"
>
                {line}
              </p>
            </div>
          ))}

          {/* Interactive Call to Action backed by Magnetic Wrapper */}
          <div className="mt-12 overflow-hidden py-2">
            <Magnetic range={0.4} speed={0.8}>
             <button 
  onClick={() => navigate('/about')} 
  className="inline-flex items-center gap-4 bg-transparent text-white border border-white/20 px-8 py-4 rounded-full text-xs tracking-widest uppercase transition-colors duration-300 hover:bg-white hover:text-black hover:border-white"
>
  <span>Explore More</span>
  <span className="font-mono text-sm">→</span>
</button>
            </Magnetic>
          </div>

        </div>
      </div>
    </section>
  );
}