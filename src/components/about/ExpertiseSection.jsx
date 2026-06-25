import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';

// Images import - Apne sahi path ke mutabiq adjust karein
import ex from '../../assets/ex.jpg';
import ex1 from '../../assets/ex1.jpg';
import ex2 from '../../assets/ex2.jpg';
import ex3 from '../../assets/ex3.jpg';
import ex4 from '../../assets/ex4.jpg';

gsap.registerPlugin(Draggable);

export default function ExpertiseSection() {
  const containerRef = useRef(null);
  const cursorRef = useRef(null);
  const sectionRef = useRef(null);

  const expertiseData = [
    { title: "Digital Strategy", desc: "Insights & Trends", img: ex },
    { title: "Branding", desc: "Identity Design", img: ex1 },
    { title: "Web Development", desc: "Architecture", img: ex2 },
    { title: "User Experience", desc: "Interface Design", img: ex3 },
    { title: "Motion Design", desc: "Fluid Animations", img: ex4 },
    { title: "SEO Strategy", desc: "Search Performance", img: ex2 },
    { title: "Cloud Services", desc: "Scalable Solutions", img: ex1 },
    { title: "Content Creation", desc: "Brand Storytelling", img: ex3 }
  ];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Get the total width to calculate bounds
    const totalWidth = container.scrollWidth;
    const viewportWidth = window.innerWidth;
    const maxScroll = totalWidth - viewportWidth + 160; // Add padding

    // Initialize Draggable
    const draggable = Draggable.create(container, {
      type: "x",
      bounds: { minX: -maxScroll, maxX: 0 },
      inertia: true,
      edgeResistance: 0.65,
      allowEventDefault: true,
      zIndexBoost: false,
      onPress: function() {
        container.style.cursor = 'grabbing';
      },
      onRelease: function() {
        container.style.cursor = 'grab';
      }
    });

    // ===== IMPORTANT: WHEEL EVENT FOR 2-FINGER SCROLL =====
    let isWheeling = false;
    let wheelTimeout = null;

    const onWheel = (e) => {
      e.preventDefault();
      
      // Get current x position
      const currentX = gsap.getProperty(container, "x") || 0;
      
      // Use deltaX (horizontal) OR deltaY (vertical) - both work!
      let scrollAmount = 0;
      
      // If user scrolls horizontally (2 fingers left/right)
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        scrollAmount = -e.deltaX * 1.2;
      } 
      // If user scrolls vertically (2 fingers up/down) - convert to horizontal
      else {
        scrollAmount = -e.deltaY * 1.2;
      }

      const newX = currentX + scrollAmount;
      
      // Clamp the value
      const clampedX = Math.max(-maxScroll, Math.min(0, newX));
      
      // Smooth animation
      gsap.to(container, {
        x: clampedX,
        duration: 0.6,
        ease: "power2.out",
        overwrite: 'auto'
      });

      // Update cursor
      if (!isWheeling) {
        isWheeling = true;
        container.style.cursor = 'grabbing';
      }
      
      clearTimeout(wheelTimeout);
      wheelTimeout = setTimeout(() => {
        isWheeling = false;
        container.style.cursor = 'grab';
      }, 300);
    };

    // ===== TOUCH EVENTS FOR TOUCHPAD =====
    let touchStartX = 0;
    let touchStartY = 0;
    let touchCurrentX = 0;
    let isTouching = false;

    const onTouchStart = (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchCurrentX = gsap.getProperty(container, "x") || 0;
        isTouching = true;
        container.style.cursor = 'grabbing';
      }
    };

    const onTouchMove = (e) => {
      if (!isTouching || e.touches.length !== 1) return;
      e.preventDefault();
      
      const deltaX = e.touches[0].clientX - touchStartX;
      const deltaY = e.touches[0].clientY - touchStartY;
      
      // Use whichever has more movement (horizontal or vertical)
      let moveAmount = 0;
      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        moveAmount = deltaX;
      } else {
        moveAmount = deltaY * 0.8; // Slightly reduce vertical sensitivity
      }
      
      const newX = touchCurrentX + moveAmount;
      const clampedX = Math.max(-maxScroll, Math.min(0, newX));
      
      gsap.set(container, { x: clampedX });
    };

    const onTouchEnd = () => {
      isTouching = false;
      container.style.cursor = 'grab';
    };

    // ===== ADD ALL EVENT LISTENERS =====
    container.addEventListener('wheel', onWheel, { passive: false });
    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: false });
    container.addEventListener('touchend', onTouchEnd, { passive: true });
    
    // Also add mouse wheel for regular scrolling
    sectionRef.current?.addEventListener('wheel', onWheel, { passive: false });

    // ===== CLEANUP =====
    return () => {
      container.removeEventListener('wheel', onWheel);
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchmove', onTouchMove);
      container.removeEventListener('touchend', onTouchEnd);
      sectionRef.current?.removeEventListener('wheel', onWheel);
      
      if (draggable && draggable[0]) {
        draggable[0].kill();
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-32 overflow-hidden bg-[#0b0b0b] text-white cursor-grab"
      style={{
        touchAction: 'none', // Prevents browser from hijacking touch events
        WebkitUserSelect: 'none',
        userSelect: 'none'
      }}
      onMouseMove={(e) => {
        gsap.to(cursorRef.current, { x: e.clientX, y: e.clientY, duration: 0.3, ease: "power2.out" });
      }}
      onMouseEnter={() => {
        const globalCursor = document.querySelector('.fixed.top-0.left-0.w-8.h-8');
        if (globalCursor) globalCursor.style.opacity = '0';
        gsap.to(cursorRef.current, { scale: 1, duration: 0.3 });
      }}
      onMouseLeave={() => {
        const globalCursor = document.querySelector('.fixed.top-0.left-0.w-8.h-8');
        if (globalCursor) globalCursor.style.opacity = '1';
        gsap.to(cursorRef.current, { scale: 0, duration: 0.3 });
      }}>
      
      <h3 className="px-[10%] text-sm uppercase tracking-[0.2em] opacity-60 mb-12">/ Expertise</h3>
      
      {/* Draggable Container */}
      <div 
        ref={containerRef} 
        className="flex gap-8 px-[10%] w-max cursor-grab active:cursor-grabbing"
        style={{
          touchAction: 'none',
          WebkitOverflowScrolling: 'touch',
          userSelect: 'none',
          willChange: 'transform'
        }}
      >
        {expertiseData.map((item, i) => (
          <div key={i} className="w-[320px] group cursor-pointer select-none">
            <div className="h-[450px] bg-neutral-800 rounded-lg overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 ease-out">
               <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                  style={{ backgroundImage: `url(${item.img})` }} 
               />
            </div>
            
            <div className="mt-6 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
              <h4 className="text-2xl font-light">{item.title}</h4>
              <p className="text-sm mt-1">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Drag Cursor */}
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-24 h-24 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center pointer-events-none scale-0 z-50 mix-blend-difference"
      >
        <span className="text-xs font-bold uppercase tracking-widest text-white">Drag</span>
      </div>
    </section>
  );
}