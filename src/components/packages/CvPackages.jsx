// src/components/packages/WebPackages.jsx
import { useRef, useEffect } from 'react';

export default function CvPackages() {
  const scrollContainers = useRef([]);

  const data = [
    {
      title: "Basic Package",
      price: "£39.00",
    features: [
        "ATS compliant friendly-CV",
        "Editable & PDF File",
        "Professional CV writing expert",
        "24 to 48 Hours Turn Around Time",
        "Powerful professional summary with an emphasis on achievements and highlights",
        "Unlimited free revisions",
        "Enrich with keywords",
        "Prompt responses",
        "100% satisfaction guarantee",
        "100% money-back guarantee"
      ]
    },
    {
      title: "Professional Package",
      price: "£49.00",
    features: [
        "ATS compliant friendly-CV",
        "Editable & PDF File",
        "Professional CV writing expert",
        "Cover letter",
        "24 to 48 Hours Turn Around Time",
        "Powerful professional summary with an emphasis on achievements and highlights",
        "Unlimited free revisions",
        "Enrich with keywords",
        "Prompt responses",
        "100% satisfaction guarantee",
        "100% money-back guarantee"
      ]
   
    },
    {
      title: "Elite Package",
      price: "£59.00",
     features: [
        "ATS compliant friendly-CV",
        "Editable & PDF File",
        "Professional CV writing expert",
        "Cover letter",
        "LinkedIn Optimisation",
        "24 to 48 Hours Turn Around Time",
        "Powerful professional summary with an emphasis on achievements and highlights",
        "Unlimited free revisions",
        "Enrich with keywords",
        "Prompt responses",
        "100% satisfaction guarantee",
        "100% money-back guarantee"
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

      container.style.touchAction = 'pan-y';
      container.style.webkitOverflowScrolling = 'touch';
      container.style.overflowY = 'auto';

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
    <section className="py-20 px-[5%] bg-[#c7c4c4] text-[#1a1a1a]">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-[3.5vw] font-light tracking-tight text-[#1a1a1a]">
CV Writing Packages          </h2>
          <div className="w-20 h-0.5 bg-black/20 mx-auto mt-2" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {data.map((item, index) => (
            <div 
              key={index} 
              className={`relative bg-white/40 rounded-2xl p-8 border flex flex-col h-[500px] transition-all duration-500 hover:scale-105 ${
                item.popular 
                  ? 'border-black/30 shadow-2xl shadow-black/10' 
                  : 'border-black/10'
              }`}
            >
            

              <h3 className={`text-xl font-light mb-2 ${item.popular ? 'mt-2' : ''}`}>
                {item.title}
              </h3>
              <div className="text-5xl font-light mb-6">{item.price}</div>

              {/* Scrollable Container - Fixed for 2-finger scroll */}
              <div className="flex-1 min-h-[200px]">
                <div 
                  ref={el => {
                    if (el) scrollContainers.current[index] = el;
                  }}
                  className="h-[200px] overflow-y-auto pr-2 scrollbar-thin"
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
                      <li key={i} className="text-sm text-[#4a4a4a] flex items-start gap-2">
                        <span className="text-black/30">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button 
                onClick={handleGetStarted}
                className="mt-6 w-full py-3.5 bg-[#1a1a1a] text-white rounded-lg hover:bg-[#333] transition-all duration-300"
              >
                GET STARTED
              </button>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .scrollbar-thin {
          scrollbar-width: thin;
          scrollbar-color: rgba(0, 0, 0, 0.2) transparent;
          -webkit-overflow-scrolling: touch;
        }
        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
          border-radius: 10px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.2);
          border-radius: 10px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 0, 0, 0.4);
        }
      `}</style>
    </section>
  );
}