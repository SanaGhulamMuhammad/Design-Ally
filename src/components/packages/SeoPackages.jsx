// src/components/packages/WebPackages.jsx
import { useRef, useEffect } from 'react';

export default function SeoPackages() {
  const scrollContainers = useRef([]);

  const data = [
    {
      title: "Startup Plan Simple Start",
      price: "£350.00",
      features: [
        "Campaign Setup And Optimization",
        "Website Audit",
        "Pages Optimized (10 pages)",
        "15 Selected Keywords Targeting",
        "Keyword Research",
        "Keyword Grouping",
        "Keyword Mapping",
        "On-Page Optimization",
        "SEO Road Map",
        "Blog Creation",
        "Webpage Copywriting (3 pages, 350 words per page)",
        "Title Tag Optimization (10 titles)",
        "Meta Description Optimization (10 meta description)",
        "Meta Keyword Optimization (10 meta keywords)",
        "Domain Redirect Optimization (10 domain redirects)",
        "xml Sitemap Optimization",
        "Robots.txt Check",
        "URL Rewrites (10 URL rewrites)",
        "Broken Link Report",
        "Rich Snippet Recommendations",
        "Breadcrumbs",
        "Initial Off-Page SEO",
        "Social Bookmarking",
        "Slide Share Marketing",
        "Forums/FAQ's",
        "Link Building",
        "Directory Submission",
        "Local Business Listings"
      ]
    },
    {
      title: "Scaling Plan Essentials",
      price: "£700.00",
 features: [
        "Business Analysis",
        "Consumer Analysis",
        "Competitor Analysis",
        "35 Selected Keywords Targeting",
        "15 Pages Keyword Targeted",
        "Webpage Optimization",
        "Meta Tags Creation",
        "Keyword Optimization",
        "Image Optimization",
        "Inclusion of anchors",
        "Tracking & Analysis",
        "Google Analytics Installation",
        "Google Webmaster Installation",
        "Call To Action Plan",
        "Creation of Sitemaps",
        "Reporting",
        "Monthly Reporting",
        "Recommendation",
        "Email Support",
        "Phone Support",
        "Off Page Optimization",
        "Social Bookmarking",
        "Slide Share Marketing",
        "Forums/FAQ's",
        "Link Building",
        "Directory Submission",
        "Local Business Listings"
      ]
      
    },
    {
      title: "Venture Plan Business Plus",
      price: "£1,200.00",
     features: [
        "Prior Analysis",
        "Business Analysis",
        "Consumer Analysis",
        "Competitor Analysis",
        "60+ Selected Keywords Targeting",
        "30 Pages Keyword Targeted",
        "Webpage Optimization",
        "Meta Tags Creation",
        "Keyword Optimization",
        "Image Optimization",
        "Inclusion of anchors Tags",
        "Inclusion of anchors Indexing Modifications",
        "Tracking & Analysis",
        "Google Places Inclusions",
        "Google Analytics Installation",
        "Google Webmaster Installation",
        "Call To Action Plan",
        "Creation of Sitemaps",
        "Reporting",
        "Monthly Reporting",
        "Recommendation",
        "Email Support",
        "Phone Support",
        "Off Page Optimization",
        "Social Bookmarking",
        "Slide Share Marketing",
        "Forums/FAQ's",
        "Link Building",
        "Directory Submission",
        "Local Business Listings"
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
          <h2 className="text-[3.5svw] font-light tracking-tight text-[#1a1a1a]">
        SEO Packages
          </h2>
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