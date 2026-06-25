// src/components/packages/LogoPackages.jsx
import { useRef, useEffect } from 'react';

export default function LogoPackages() {
  const scrollContainers = useRef([]);

  const data = [
    {
      title: "Basic Logo Package",
      price: "£39.99",
      features: [
        "2 Custom Logo Design Concepts by 2 Designers",
        "2 Revisions",
        "48 to 72 hours TAT",
        "100% Satisfaction Guarantee",
        "100% Unique Design Guarantee",
        "100% Money Back Guarantee*"
      ]
    },
    {
      title: "Startup Logo Package",
      price: "£59.99",
      features: [
        "4 Custom Logo Design Concepts",
        "By 2 Designers",
        "Unlimited Revisions",
        "48 to 72 hours TAT",
        "100% Satisfaction Guarantee",
        "100% Unique Design Guarantee",
        "100% Money Back Guarantee*"
      ],
      popular: true
    },
    {
      title: "Professional Logo Package",
      price: "£79.99",
      features: [
        "Unlimited Logo Design Concepts",
        "By 4 Industry Based Designers",
        "UNLIMITED Revisions",
        "FREE MS Electronic Letterhead",
        "FREE Custom Stationery Design (Letterhead, Business Card, Envelope)",
        "48 to 72 hours TAT",
        "FREE File Formats (EPS, Ai, GIF, JPEG, PSD)",
        "100% Satisfaction Guarantee",
        "100% Unique Design Guarantee",
        "100% Money Back Guarantee"
      ]
    }
  ];

  const handleGetStarted = () => {
    window.location.href = '/contact';
  };

  // Fix: Enable 2-finger scroll on all containers
  useEffect(() => {
    scrollContainers.current.forEach((container) => {
      if (!container) return;

      // Ensure the container can scroll with 2 fingers
      container.style.touchAction = 'pan-y';
      container.style.webkitOverflowScrolling = 'touch';
      container.style.overflowY = 'auto';
      
      // Add wheel event for smoother scrolling
      const onWheel = (e) => {
        e.stopPropagation();
        container.scrollTop += e.deltaY * 1.5;
      };

      container.addEventListener('wheel', onWheel, { passive: true });

      return () => {
        container.removeEventListener('wheel', onWheel);
      };
    });
  }, []);

  return (
    <section className="py-20 px-[10%] bg-[#0b0b0b] text-white">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-[3.5vw] font-light text-white tracking-tight">
            LOGO PACKAGES
          </h2>
          <div className="w-20 h-0.5 bg-white/20 mx-auto mt-2" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {data.map((item, index) => (
            <div 
              key={index}
              className={`relative bg-white/5 rounded-2xl p-8 transition-all duration-500 hover:scale-105 hover:bg-white/10 border flex flex-col ${
                item.popular 
                  ? 'border-white/30 shadow-2xl shadow-white/5' 
                  : 'border-white/10'
              }`}
            >
             

              <h3 className={`text-xl font-light text-white/80 mb-2 ${item.popular ? 'mt-2' : ''}`}>
                {item.title}
              </h3>

              <div className="mb-6">
                <span className="text-5xl font-light text-white">
                  {item.price}
                </span>
              </div>

              {/* Scrollable Container - Fixed for 2-finger scroll */}
              <div className="flex-1 min-h-[200px]">
                <div 
                  ref={el => {
                    if (el) scrollContainers.current[index] = el;
                  }}
                  className="h-[200px] overflow-y-auto pr-2 scrollbar-thin scrollbar-track-white/5 scrollbar-thumb-white/20 hover:scrollbar-thumb-white/40"
                  style={{
                    touchAction: 'pan-y',
                    WebkitOverflowScrolling: 'touch',
                    overflowY: 'auto',
                    overscrollBehavior: 'contain',
                    scrollBehavior: 'smooth'
                  }}
                >
                  <ul className="space-y-3">
                    {item.features.map((feature, i) => (
                      <li key={i} className="text-sm text-white/80 flex items-start gap-2">
                        <span className="text-white/60 mt-1 flex-shrink-0">•</span>
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5">
                <button 
                  onClick={handleGetStarted}
                  className="w-full py-3.5 bg-white/5 border border-white/20 hover:bg-white hover:text-black transition-all duration-300 text-sm uppercase tracking-[0.2em] rounded-lg font-medium"
                >
                  GET STARTED
                </button>
              </div>
            </div>
          ))}
        </div>

       
      </div>

      <style jsx>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 10px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.4);
        }
        .scrollbar-thin {
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 255, 255, 0.2) rgba(255, 255, 255, 0.05);
          -webkit-overflow-scrolling: touch;
        }
      `}</style>
    </section>
  );
}