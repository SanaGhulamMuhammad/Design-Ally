import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Transition() {
  const curtainRef = useRef(null);

  useEffect(() => {
    // Animation: Screen ko top se niche scale 0 karna
    gsap.to(curtainRef.current, {
      scaleY: 0,
      duration: 1.5,
      ease: "power4.inOut",
      transformOrigin: "top",
      onComplete: () => {
        if (curtainRef.current) {
          curtainRef.current.style.display = "none";
        }
      }
    });
  }, []);

  return (
    <div 
      ref={curtainRef} 
      className="fixed inset-0 z-[9999] bg-[#0b0b0b] origin-top w-full h-screen" 
    />
  );
}