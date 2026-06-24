import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

import image1 from '../../assets/bg.jpg';
import image2 from '../../assets/bg1.jpg';
import image3 from '../../assets/bg2.jpg';

const HERO_SLIDES = [
  {
    id: "01",
   tag: "Our Philosophy",
  title1: "Design",
  title2: "With Purpose",
    img: image3
  },
  {
    id: "02",
    tag: "UI/UX Excellence",
    title1: "Crafting",
    title2: "Digital Flow",
    img: image2
  },
  {
    id: "03",
   tag: "Brand Identity",
    title1: "Elevated",
    title2: "Aesthetics",
    img: image1
  },
  {
    id: "04",
    tag: "Development",
    title1: "Engineered",
    title2: "Precision",
    img: image3
  },
  {
    id: "05",
    tag: "Creative Growth",
    title1: "Scaling",
    title2: "Future Ideas",
    img: image2
  }
];

export default function Hero() {
  const containerRef = useRef(null);
  const titleLines = useRef([]);
  const tagRef = useRef(null);
  const mediaWrapRef = useRef(null);
  
  // Array of image elements for direct DOM control without any state updates flashes
  const imageRefs = useRef([]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    gsap.set(containerRef.current, { opacity: 1 });
    
    // Initial reveal animation
    const tl = gsap.timeline();
    tl.fromTo(titleLines.current,
      { y: '115%', opacity: 0 },
      { y: '0%', opacity: 1, duration: 1.4, ease: 'power4.out', stagger: 0.12, delay: 0.2 }
    );
    tl.fromTo(mediaWrapRef.current,
      { scale: 1.3, clipPath: 'inset(12% 15% 12% 15% rounded 24px)' },
      { scale: 1, clipPath: 'inset(0% 0% 0% 0% rounded 0px)', duration: 1.8, ease: 'power4.inOut' },
      '-=1.3'
    );

    // Initial setup for slides stacking layers visibility
    HERO_SLIDES.forEach((_, idx) => {
      if (idx !== 0) {
        gsap.set(imageRefs.current[idx], { clipPath: 'inset(0% 0% 0% 100%)', zIndex: 10 });
      } else {
        gsap.set(imageRefs.current[idx], { clipPath: 'inset(0% 0% 0% 0%)', zIndex: 11 });
      }
      // Constant background texture breathing loop
      gsap.fromTo(imageRefs.current[idx], { scale: 1 }, { scale: 1.12, duration: 10, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    });
  }, []);

  // 🚀 THE ULTIMATE MOTION LIQUID MASKING ENGINE
  const transitionSlide = (nextIndex, direction) => {
    if (isAnimating) return;
    setIsAnimating(true);

    const currentImage = imageRefs.current[currentIndex];
    const nextImage = imageRefs.current[nextIndex];

    // Reset next image alignment dynamically depending on directions
    // Taake screen par koi overlap break line dikhayi na de
    const startClip = direction === 'next' ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)';
    
    gsap.set(nextImage, { clipPath: startClip, zIndex: 12 });
    gsap.set(currentImage, { zIndex: 11 });

    const tl = gsap.timeline({
      onComplete: () => {
        // Swap core states quietly only after the animation completes completely
        setCurrentIndex(nextIndex);
        gsap.set(currentImage, { clipPath: direction === 'next' ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)', zIndex: 10 });
        gsap.set(nextImage, { zIndex: 11 });

        // Typography text reveals up again elegantly
        gsap.fromTo(titleLines.current,
          { y: '115%', opacity: 0 },
          { y: '0%', opacity: 1, duration: 1.2, ease: 'power4.out', stagger: 0.1 }
        );
        gsap.fromTo(tagRef.current, { opacity: 0, x: direction === 'next' ? -15 : 15 }, { opacity: 1, x: 0, duration: 0.8 });
        setIsAnimating(false);
      }
    });

    // 1. Text fades out smoothly
    tl.to(titleLines.current, { y: '-115%', opacity: 0, duration: 0.5, ease: 'power3.in', stagger: 0.04 });
    tl.to(tagRef.current, { opacity: 0, x: direction === 'next' ? 15 : -15, duration: 0.3 }, "-=0.3");

    // 2. Continuous Organic Sliding Mask (Zero flash, zero overlap visual glitch)
    tl.to(nextImage, {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: 1.4,
      ease: 'power4.inOut'
    }, "-=0.3");

    // 3. Subtle background depth push
    tl.to(currentImage, {
      scale: 1.05,
      duration: 1.4,
      ease: 'power4.inOut'
    }, "-=1.4");
  };

  const nextSlide = () => {
    const nextIdx = (currentIndex + 1) % HERO_SLIDES.length;
    transitionSlide(nextIdx, 'next');
  };

  const prevSlide = () => {
    const prevIdx = (currentIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
    transitionSlide(prevIdx, 'prev');
  };

  const activeSlide = HERO_SLIDES[currentIndex];

  return (
   <section 
  ref={containerRef} 
  className="relative w-full h-screen flex flex-col justify-between pt-32 pb-16 bg-[#080808]"
>
      {/* Structural Stacking Canvas Matrix */}
      <div 
        ref={mediaWrapRef} 
        className="absolute inset-0 w-full h-full z-0 pointer-events-none overflow-hidden select-none"
      >
        {/* Flat Overlays for global uniform aesthetics */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-black/40 z-20" />
        <div className="absolute inset-0 bg-black/10 z-20" />

        {/* Render all 5 asset canvas layers natively to prevent initialization flashes */}
        {HERO_SLIDES.map((slide, idx) => (
          <img 
            key={slide.id}
            ref={el => imageRefs.current[idx] = el}
            src={slide.img} 
            alt={`Slide Layer ${slide.id}`} 
            className="absolute inset-0 w-full h-full object-cover will-change-transform brightness-90 transition-none"
          />
        ))}
      </div>

      {/* Hero Typography Content Layer */}
      <div className="relative z-30 px-6 md:px-12 max-w-7xl w-full mx-auto mt-auto">
        <div className="max-w-6xl select-none">
          <div className="overflow-hidden py-2">
            <h1 
              ref={el => titleLines.current[0] = el} 
              className="text-4xl sm:text-6xl md:text-8xl lg:text-[7.2vw] font-light tracking-[-0.03em] text-[#F4F4F6] leading-[1.05]"
            >
              {activeSlide.title1}
            </h1>
          </div>
          <div className="overflow-hidden py-2">
            <h1 
              ref={el => titleLines.current[1] = el} 
              className="text-4xl sm:text-6xl md:text-8xl lg:text-[7.2vw] font-light tracking-[-0.03em] text-[#F4F4F6] leading-[1.05]"
            >
              {activeSlide.title2}
            </h1>
          </div>
        </div>
      </div>

      {/* Footer Controls / Meta */}
      <div className="relative z-30 px-6 md:px-12 max-w-7xl w-full mx-auto flex flex-row justify-between items-center mt-16 font-sans text-xs tracking-wide text-neutral-400">
        
        {/* Left State Nodes */}
       <div ref={tagRef} className="flex items-center gap-4 text-base md:text-lg will-change-transform">
  <span className="text-neutral-500 font-medium">/ {activeSlide.id}</span>
  <span className="uppercase tracking-[0.18em] text-neutral-300">{activeSlide.tag}</span>
</div>
        
        {/* Right Click Control Engine */}
       <div className="flex items-center gap-4 text-base md:text-lg uppercase tracking-widest font-light select-none">
  <button 
    onClick={prevSlide}
    className="text-neutral-400 hover:text-white transition-colors duration-300 cursor-pointer"
    disabled={isAnimating}
  >
    Previous
  </button>
  <span className="text-neutral-700">/</span>
  <button 
    onClick={nextSlide}
    className="text-neutral-400 hover:text-white transition-colors duration-300 cursor-pointer"
    disabled={isAnimating}
  >
    Next
  </button>
</div>
      </div>
    </section>
  );
}