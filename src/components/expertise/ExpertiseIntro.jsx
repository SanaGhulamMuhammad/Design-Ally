import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function ExpertiseIntro() {
  const titleRef = useRef(null);
  const dotsRef = useRef([]);
  const statsRef = useRef([]);

  useEffect(() => {
    // Headline animation
    gsap.fromTo(titleRef.current, 
      { y: 50, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1.5, ease: "power4.out" }
    );

    // Floating dots animation - more dots with better movement
    dotsRef.current.forEach((dot, index) => {
      gsap.to(dot, {
        y: `random(-${30 + index * 3}, ${30 + index * 3})`,
        x: `random(-${30 + index * 3}, ${30 + index * 3})`,
        duration: 4 + Math.random() * 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: Math.random() * 3,
        opacity: 0.4 + Math.random() * 0.4
      });
    });

    // Stats animation - each stat fades in from bottom
    statsRef.current.forEach((stat, index) => {
      gsap.fromTo(stat,
        { y: 40, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1,
          delay: 0.8 + index * 0.2,
          ease: "power3.out"
        }
      );
    });

  }, []);

  const stats = [
    { label: "Projects Delivered", value: "150+" },
    { label: "Client Retention", value: "98%" },
    { label: "Global Reach", value: "24+" },
    { label: "Avg. Performance", value: "99/100" },
  ];

  return (
    <section className="panel relative h-screen bg-[#080808] text-white flex flex-col justify-center px-[10%] overflow-hidden">
      
      {/* Floating Background Dots - More dots with better visibility */}
      {[...Array(50)].map((_, i) => (
        <div 
          key={i}
          ref={el => dotsRef.current[i] = el}
          className="absolute rounded-full"
          style={{ 
            width: `${1.5 + Math.random() * 5}px`,
            height: `${1.5 + Math.random() * 5}px`,
            top: `${Math.random() * 100}%`, 
            left: `${Math.random() * 100}%`,
            background: `rgba(255,255,255,${0.1 + Math.random() * 0.3})`,
            pointerEvents: 'none'
          }}
        />
      ))}

      {/* Main Content */}
      <div ref={titleRef} className="max-w-[1000px] z-10">
        <h1 className="text-[5vw] leading-[1.1] tracking-tighter font-light mb-6">
          We don't just build, <br />
          <span className="font-serif opacity-60">we engineer growth</span> through <br />
          modern digital craft.
        </h1>
        
        <p className="text-xl md:text-2xl text-neutral-400 font-light max-w-2xl leading-relaxed mb-12">
          From high-performance web applications to immersive interface designs, 
          our expertise spans the entire digital ecosystem.
        </p>

        {/* Stats Grid with Hover Animation */}
        <div className="flex gap-12 md:gap-20">
          {stats.map((stat, i) => (
            <div 
              key={i} 
              ref={el => statsRef.current[i] = el}
              className="flex flex-col opacity-0 cursor-pointer transition-all duration-300 hover:scale-110 hover:translate-y-[-5px] group"
            >
              <span className="text-3xl md:text-4xl font-light transition-all duration-300 group-hover:text-white/80 group-hover:scale-110">
                {stat.value}
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] opacity-40 mt-1 transition-all duration-300 group-hover:opacity-100 group-hover:tracking-[0.3em]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute right-[10%] bottom-[20%] w-64 h-64 border border-white/10 rounded-full flex items-center justify-center animate-spin-slow z-0">
        <div className="w-2 h-2 bg-white rounded-full"></div>
      </div>

      <style jsx>{`
        .animate-spin-slow { animation: spin 20s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
}