import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import statueImage from '../../assets/bg3.jpg'; 

gsap.registerPlugin(ScrollTrigger);

export default function AboutIntroSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(sectionRef.current.querySelector('.statue-img'),
      { scale: 1.1, opacity: 0 },
      {
        scale: 1, 
        opacity: 1, 
        duration: 2, 
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        }
      }
    );
  }, []);

  return (
    // Background light gray, text dark slate/black ke liye
    <section ref={sectionRef} className="py-32 px-[10%] bg-[#c7c4c4] text-[#1a1a1a]">
      <div className="max-w-[1600px] mx-auto">
        
        {/* Header - Editorial Style */}
        <div className="mb-24">
          <h3 className="text-sm uppercase tracking-[0.2em] opacity-60 mb-8 ">/ About Design Ally</h3>
          <h2 className="text-[5vw] leading-[1.2] tracking-tighter font-light">
           A software studio  <br /> 
            <span className="font-serif opacity-60">for businesses </span><br></br>
            <span className="text-black font-sans">that need better systems.</span>
          </h2>
        </div>

       <div className="flex flex-col md:flex-row gap-16 items-center">
  {/* Detailed Story - Left side */}
  <div className="md:w-5/12 space-y-9">
    <p className="text-2xl font-light leading-relaxed opacity-90">
      1. Custom software should match how the business really works.
    </p>
    <p className="text-2xl font-light leading-relaxed opacity-90">
      2. Design is not decoration. It is how teams understand what to do next.
    </p>
    <p className="text-2xl font-light leading-relaxed opacity-90">
      3. Design is not decoration. It is how teams understand what to do next.
    </p>
    <div className="pt-8">
      <button className="border-b border-[#1a1a1a] pb-2 uppercase text-sm tracking-[0.2em] hover:opacity-50 transition-opacity">
        Learn our process
      </button>
    </div>
  </div>

          {/* Cinematic Image - Right side */}
          <div className="md:w-7/12">
            <div className="overflow-hidden rounded-lg h-[600px]">
              <img 
                src={statueImage} 
                alt="Design Ally Agency" 
                className="statue-img w-full h-full object-cover will-change-transform grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="mt-6 flex justify-between text-[12px] opacity-60 uppercase tracking-[0.2em]">
              <span>Studio Infrastructure</span>
              <span>Karachi, Pakistan</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}