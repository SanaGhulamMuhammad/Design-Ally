import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SHOWCASE_ITEMS = [
  { id: 1, title: 'Elementis', category: 'Branding / UI/UX', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80' },
  { id: 2, title: 'Vold System', category: 'Web Architecture', image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80' },
  { id: 3, title: 'Kevala Space', category: 'Creative Frontend', image: 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80' },
  { id: 4, title: 'Karma Resort', category: 'Digital Identity', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80' },
  { id: 4, title: 'Karma Resort', category: 'Digital Identity', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80' },
  { id: 3, title: 'Kevala Space', category: 'Creative Frontend', image: 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80' },
   { id: 1, title: 'Elementis', category: 'Branding / UI/UX', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80' },
  { id: 2, title: 'Vold System', category: 'Web Architecture', image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80' },
];

export default function FeaturedWorks() {
  const scrollWrapperRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const ctx = gsap.context(() => {
      const getScrollAmount = () => track.scrollWidth - window.innerWidth;
      const scrollTween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: scrollWrapperRef.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${getScrollAmount() + 1000}`,
          invalidateOnRefresh: true,
        }
      });

      // Ab hum 'card-container' ko target kar rahe hain animation ke liye
    const cards = track.querySelectorAll('.card-container');
      cards.forEach((card, i) => {
        // y values ko 60 se hata kar 20 kar diya hai taake sway minimal aur elegant rahe
        // rotate ko bhi 2 se hata kar 1 kar diya hai
        gsap.fromTo(card, 
          { y: i % 2 === 0 ? 20 : -20, rotate: -1 }, 
          { 
            y: i % 2 === 0 ? -20 : 20, 
            rotate: 1,
            ease: "sine.inOut", // sine.inOut zyada smooth wave deta hai
            scrollTrigger: {
              trigger: card,
              containerAnimation: scrollTween,
              start: "left right",
              end: "right left",
              scrub: 1,
            }
          }
        );
      });
    }, scrollWrapperRef);

    return () => ctx.revert();
  }, []);

  return (
<div ref={scrollWrapperRef} className="relative bg-[#080808] overflow-hidden min-h-screen pb--10">
      <div className="absolute top-0 left-10 pt-24 px-16 z-20 w-full">
        <h2 className="text-xs uppercase tracking-widest text-neutral-400 mb-8">Featured Works</h2>
        <div className="w-full h-[1px] bg-white/10 mb-12"></div>
      </div>

    <div ref={trackRef} className="flex flex-nowrap items-center pl-24 gap-16 w-max min-h-[40vh] py-40">
        {SHOWCASE_ITEMS.map((project) => (
          <div key={project.id} className="card-container w-[25vw] shrink-0 cursor-pointer group">
            
            {/* Parallax Image Wrapper */}
          {/* Pehle 'aspect-[3/4]' tha, ab ise 'aspect-square' ya 'aspect-[4/3]' karein */}
<div className="relative aspect-[5/6] w-full overflow-hidden bg-neutral-900 rounded-sm">
  <img 
    src={project.image} 
    alt={project.title} 
    className="w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-110 group-hover:rotate-1 will-change-transform"
  />
  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
</div>
            
            {/* Project Details */}
            <div className="mt-6">
              <h3 className="text-xl font-normal text-white uppercase">{project.title}</h3>
              <p className="text-[10px] tracking-widest text-neutral-500 uppercase mt-1">{project.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}