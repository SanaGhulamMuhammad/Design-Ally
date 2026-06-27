import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function WelcomeSection() {
  const bgRef = useRef(null);

  useEffect(() => {
    // ============================================
    // BACKGROUND IMAGE SLOW MOVEMENT
    // ============================================
    let startTime = Date.now();
    let animationId;

    function animateBg() {
      const elapsed = (Date.now() - startTime) / 1000;
      
      const scale = 1 + Math.sin(elapsed * 0.15) * 0.04;
      const shiftX = Math.sin(elapsed * 0.15) * 15;
      const shiftY = Math.cos(elapsed * 0.15) * 10;
      
      if (bgRef.current) {
        bgRef.current.style.transform = `scale(${scale}) translate(${shiftX}px, ${shiftY}px)`;
      }
      
      animationId = requestAnimationFrame(animateBg);
    }

    animateBg();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  return (
    <section className="relative h-[100vh] flex flex-col justify-center px-[10%] text-white overflow-hidden dark-section">
      
      {/* ============================================
          FULL BACKGROUND IMAGE - MOVING
          ============================================ */}
      <div 
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url('https://img.freepik.com/premium-photo/abstract-grey-wave-background-design_1032986-183923.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          willChange: 'transform',
        }}
      />

      {/* ============================================
          DARK OVERLAY - Text readable rakhne ke liye
          ============================================ */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'rgba(0, 0, 0, 0.65)',
        }}
      />

      {/* ============================================
          MAIN CONTENT
          ============================================ */}
      <div className="relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-[10vw] md:text-[8vw] font-light leading-[1.2] tracking-tighter">
            Welcome <br />
            to <span className="font-serif opacity-60">Design Ally</span>
          </h2>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-8 flex gap-8 opacity-50"
        >
          <span className="text-sm uppercase tracking-[0.2em]">Crafting Digital Excellence</span>
        </motion.div>
      </div>
    </section>
  );
}