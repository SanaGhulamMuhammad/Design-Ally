import React from 'react';

// Images Import
import ex from '../../assets/ex.jpg';
import ex1 from '../../assets/ex1.jpg';
import ex2 from '../../assets/ex2.jpg';
import ex3 from '../../assets/ex3.jpg';

const values = [
  { 
    title: "Product strategy", 
    desc: "We map users, roles, revenue paths, operational constraints, and the product shape.", 
    img: ex 
  },
  { 
    title: "Design craft", 
    desc: "We create interfaces that feel premium without slowing down real business workflows.", 
    img: ex1 
  },
  { 
    title: "Engineering discipline", 
    desc: "We build systems with clean architecture, permissions, data integrity, and release control.", 
    img: ex2 
  },
  { 
    title: "Growth support", 
    desc: "We keep improving products through analytics, feedback, automation, and feature iteration.", 
    img: ex3 
  }
];

export default function CoreValues() {
  return (
    <section className="py-32 bg-[#c7c4c4]  text-white px-[10%]">
      <h3 className="text-sm text-black uppercase tracking-[0.2em] opacity-60 mb-14">/ Our Core Values</h3>
      
      {/* Grid container with custom spacing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-24">
        {values.map((v, i) => (
          <div 
            key={i} 
            // Yahan hum 'i % 2 !== 0' ka use karke har dusre card ko neeche shift kar rahe hain
            className={`value-card relative h-[500px] overflow-hidden rounded-lg cursor-pointer group ${i % 2 !== 0 ? 'md:mt-24' : ''}`}
          >
            
            {/* Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110 group-hover:blur-[4px] group-hover:opacity-30" 
              style={{ backgroundImage: `url(${v.img})` }} 
            />

            {/* Content - Description Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-12 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 z-10">
              <h4 className="text-3xl font-light mb-6 text-white">{v.title}</h4>
              <p className="text-center text-brandText leading-relaxed max-w-[80%] font-light">
                {v.desc}
              </p>
            </div>

            {/* Label - Default title */}
            <div className="absolute bottom-10 left-10 z-20 group-hover:opacity-0 transition-opacity duration-300">
              <span className="text-[10px] uppercase tracking-[0.3em] opacity-50 block mb-2">0{i + 1}</span>
              <h4 className="text-3xl font-light">{v.title}</h4>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}