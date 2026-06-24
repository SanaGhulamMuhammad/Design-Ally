import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const expertiseData = [
  { 
    title: "Digital Strategy", 
    desc: "We analyze market trends to define your brand's roadmap. Our approach combines data-driven insights with creative foresight, ensuring that your digital presence is not just aligned with current market standards but is also future-proofed for long-term sustainable growth and competitive advantage.",
    stats: "92%",
    statLabel: "Success Rate"
  },
  { 
    title: "Branding", 
    desc: "Creating timeless visual identities is our core. We craft complete brand systems, from logo design to comprehensive visual guidelines, establishing deep emotional connections that resonate with your target audience and build lasting trust and recognition.",
    stats: "150+",
    statLabel: "Brands Created"
  },
  { 
    title: "Web Development", 
    desc: "High-performance architecture is the backbone of our development process. We build robust, scalable, and lightning-fast applications using cutting-edge technologies, ensuring your platform remains secure, responsive, and perfectly optimized for the modern web environment.",
    stats: "99.9%",
    statLabel: "Uptime"
  },
  { 
    title: "User Experience", 
    desc: "Designing intuitive interfaces that simplify complexity is our specialty. Our focus is on creating frictionless, human-centric journeys that turn casual visitors into loyal brand advocates through strategic user research and meticulous interaction design.",
    stats: "4.8★",
    statLabel: "Avg. Rating"
  },
  { 
    title: "Motion Design", 
    desc: "We bring static concepts to life through sophisticated motion design. Our fluid animations and interactive elements add a layer of premium polish, guiding users through your brand narrative with elegance and visual flair that captivates and delights.",
    stats: "300+",
    statLabel: "Projects Delivered"
  },
  { 
    title: "SEO Strategy", 
    desc: "Visibility is nothing without authority. We implement comprehensive SEO strategies that go beyond keywords, focusing on technical health, content value, and user intent to drive high-quality traffic that actually converts into measurable business success.",
    stats: "250%",
    statLabel: "Avg. Growth"
  }
];

export default function ExpertiseDetails() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const indicatorRef = useRef(null);
  const statsRef = useRef(null);
  const titleRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, { opacity: 0, y: 50, duration: 1, scrollTrigger: { trigger: sectionRef.current, start: "top bottom-=100" } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
   <section 
      ref={sectionRef} 
      className="relative min-h-screen bg-[#c7c4c4] text-neutral-900 flex items-center px-[8%] py-20 overflow-hidden font-sans"
    >
      
      {/* Background Grid - Darkened for visibility on beige */}
      <div 
        className="absolute inset-0 opacity-[0.05]" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M60 0 H0 V60' fill='none' stroke='black' stroke-width='1'/%3E%3C/svg%3E")` }} 
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
        
        {/* Left: Titles */}
        <div ref={leftRef} className="flex-1">
          <span className="text-[13px] tracking-[0.2em] uppercase opacity-60 mb-12 block text-neutral-900/90">
            / Technical Scope
          </span>
        
          <div className="flex flex-col gap-6">
            {expertiseData.map((item, i) => (
              <button key={i} onClick={() => setActive(i)} className="text-left group py-2">
                <h2 className={`text-4xl lg:text-5xl font-light transition-colors duration-300 ${active === i ? 'text-black' : 'text-neutral-900/40 group-hover:text-neutral-900/60'}`}>
                  {item.title}
                </h2>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Details */}
        <div className="flex-1 flex items-center">
          <div ref={rightRef} className="border-l border-black/20 pl-10">
            <h4 className="text-[10px] uppercase tracking-[0.3em] opacity-60 mb-6 font-semibold">
              0{active + 1} // Detail
            </h4>
            <p className="text-lg font-light leading-relaxed text-neutral-900 max-w-md mb-10">
              {expertiseData[active].desc}
            </p>
            
            <div ref={statsRef} className="border-t border-black/10 pt-8">
              <div className="text-4xl font-light mb-2 text-black">{expertiseData[active].stats}</div>
              <div className="text-[10px] uppercase tracking-[0.2em] opacity-60 font-semibold">{expertiseData[active].statLabel}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}