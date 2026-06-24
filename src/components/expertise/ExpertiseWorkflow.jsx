import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const workflowSteps = [
  { step: "01", title: "Discovery", desc: "We begin by immersing ourselves in your brand's DNA, conducting deep-dive sessions to align on vision, business objectives, and technical constraints." },
  { step: "02", title: "Strategy", desc: "We craft a bespoke roadmap. This involves architectural planning, aesthetic direction, and defining the logic required to scale your digital presence effectively." },
  { step: "03", title: "Execution", desc: "Our craft happens here. We enter an iterative development cycle, blending design with robust code to build high-performance, human-centric solutions." },
  { step: "04", title: "Deployment", desc: "The final stretch. We perform rigorous quality assurance, performance audits, and seamless integration, ensuring a flawless launch and long-term stability." }
];

export default function ExpertiseWorkflow() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        }
      });

      tl.fromTo(".step-card", 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="panel min-h-screen bg-[#080808] text-white py-32 px-[10%] flex flex-col justify-center">
      <div className="max-w-7xl mx-auto w-full">
                 <span className="text-[13px] tracking-[0.2em] uppercase opacity-60 mb-12 block ">/ Our Workflow</span>

        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {workflowSteps.map((item, i) => (
            <div key={i} className="step-card group relative p-6 border border-white/5 hover:border-white/20 transition-colors duration-500 bg-white/[0.02]">
              <div className="text-4xl font-light opacity-20 mb-12 group-hover:opacity-40 transition-opacity">
                {item.step}
              </div>
              <h4 className="text-lg font-light mb-4">{item.title}</h4>
              <p className="text-sm text-white/50 leading-relaxed font-light group-hover:text-white/70 transition-colors">
                {item.desc}
              </p>
              
              {/* Subtle hover indicator */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-white group-hover:w-full transition-all duration-700 ease-out" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}