import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const projects = [
  { 
    id: 1, 
    title: "Vold", 
    description: "Next generation Web Management System.",
    tags: ["Branding", "UI/UX Design", "Website", "Digital Marketing"],
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
    
    expertise: "Web Development"
  },
  { 
    id: 2, 
    title: "Clorova", 
    description: "Award-winning interactive Portfolio for Clorova.",
    tags: ["Branding", "UI/UX Design", "Website", "Digital Marketing"],
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
    
    expertise: "UI/UX Design"
  },
  { 
    id: 3, 
    title: "The RelationShift®", 
    description: "Rediscover positive elements of relationships.",
    tags: ["Branding", "UI/UX Design", "Website", "Web App", "Mobile App"],
    img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800",
    expertise: "Digital Experience"
  },
  { 
    id: 4, 
    title: "Nexus", 
    description: "AI-powered collaboration platform for modern teams.",
    tags: ["Branding", "UI/UX Design", "Website", "Web App"],
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800",
    
    expertise: "Web Development"
  },
  { 
    id: 5, 
    title: "Aurum", 
    description: "Luxury watch brand with timeless elegance.",
    tags: ["Branding", "UI/UX Design", "Website", "Digital Marketing"],
    img: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800",

    expertise: "Branding"
  },
  { 
    id: 6, 
    title: "EcoSense", 
    description: "Smart home automation for sustainable living.",
    tags: ["Branding", "UI/UX Design", "Mobile App", "IoT"],
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800",
    
    expertise: "Web Development"
  },
  { 
    id: 7, 
    title: "Verve", 
    description: "Next-gen event management and ticketing platform.",
    tags: ["Branding", "UI/UX Design", "Website", "Web App", "Mobile App"],
    img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800",
    
    expertise: "UI/UX Design"
  },
  { 
    id: 8, 
    title: "Soleil", 
    description: "Premium skincare brand inspired by sunlight.",
    tags: ["Branding", "UI/UX Design", "Website", "Digital Marketing"],
    img: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=800",
    
    expertise: "Branding"
  },
  { 
    id: 9, 
    title: "OmniTech", 
    description: "B2B SaaS solution for enterprise automation.",
    tags: ["Branding", "UI/UX Design", "Website", "Web App"],
    img: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800",
    
    expertise: "Web Development"
  },
  { 
    id: 10, 
    title: "Zenith", 
    description: "Co-working spaces reimagined for the future.",
    tags: ["Branding", "UI/UX Design", "Website", "Digital Marketing"],
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
    
    expertise: "Digital Experience"
  },
  { 
    id: 11, 
    title: "Lumina", 
    description: "Smart lighting solutions for modern living spaces.",
    tags: ["Branding", "UI/UX Design", "Website", "Mobile App"],
    img: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800",

    expertise: "UI/UX Design"
  },
  { 
    id: 12, 
    title: "Apex", 
    description: "Next-gen fitness tracking and wellness platform.",
    tags: ["Branding", "UI/UX Design", "Website", "Web App", "Mobile App"],
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800",
  
    expertise: "Digital Experience"
  },
];

const expertiseOptions = [
  "All Projects",
  "Web Development",
  "UI/UX Design",
  "Digital Experience",
  "Branding"
];

export default function ProjectList() {
  const [hovered, setHovered] = useState(null);
  const [selectedExpertise, setSelectedExpertise] = useState("All Projects");
  const imageRef = useRef(null);
  const navigate = useNavigate();

  const filteredProjects = selectedExpertise === "All Projects" 
    ? projects 
    : projects.filter(p => p.expertise === selectedExpertise);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleMouseMove = (e) => {
    if (imageRef.current && hovered) {
      imageRef.current.style.left = (e.clientX + 25) + 'px';
      imageRef.current.style.top = (e.clientY - 220) + 'px';
    }
  };

  const handleItemClick = (project) => {
    setTimeout(() => {
      navigate(`/project/${project.id}`);
    }, 200);
  };

  const getNumberWithLeadingZero = (num) => {
    return num.toString().padStart(2, '0');
  };

  return (
    <section 
      className="bg-black min-h-screen py-20 px-[8%] relative overflow-hidden" 
      onMouseMove={handleMouseMove}
    >
      {/* Background decorative elements */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-b from-white/5 to-transparent rounded-full blur-3xl pointer-events-none"></div>
      
      {/* Header - Left side expertise options */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-start mb-8 border-b border-white/10 pb-8 relative gap-6">
        
        {/* Left side - Expertise Filters */}
        <div className="flex flex-wrap gap-2 md:w-48 flex-shrink-0">
          {expertiseOptions.map((expertise) => (
            <button
              key={expertise}
              onClick={() => setSelectedExpertise(expertise)}
              className={`px-3 py-1.5 text-[9px] uppercase tracking-[0.15em] rounded-full transition-all duration-300 ${
                selectedExpertise === expertise
                  ? 'bg-white text-black'
                  : 'bg-white/5 text-white/40 hover:bg-white/10 hover:text-white/70'
              }`}
            >
              {expertise}
            </button>
          ))}
        </div>

        {/* Right side - Header title */}
        <div className="flex-1">
         
          <p className="text-white/10 text-[8px] uppercase tracking-[0.2em] mt-2">
            Selected Projects • {filteredProjects.length} Total
          </p>
        </div>
      </div>
      
      {/* Projects List */}
      <div className="flex flex-col gap-2 max-w-5xl mx-auto">
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-white/40 text-sm">No projects found in this category.</p>
          </div>
        ) : (
          filteredProjects.map((p, index) => (
            <div 
              key={p.id}
              className={`project-item group relative flex items-center p-5 rounded-xl cursor-pointer transition-all duration-500 hover:bg-white/[0.06] animate-fadeIn`}
              onMouseEnter={() => setHovered(p)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => handleItemClick(p)}
              style={{ 
                transformOrigin: 'left center',
                animationDelay: `${index * 0.05}s`
              }}
            >
              {/* Hover background glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
              
              {/* ID Number - Left side */}
              <div className="w-16 flex-shrink-0 relative z-10">
                <span className="text-white/30 text-sm font-light transition-all duration-500 group-hover:text-white/70 group-hover:scale-110 group-hover:translate-x-2 inline-block font-mono">
                  /{getNumberWithLeadingZero(p.id)}
                </span>
              </div>

              {/* Category & Expertise - Left side (next to ID) */}
              <div className="w-36 flex-shrink-0 relative z-10 ml-2">
                <div className="flex flex-col gap-1">
                  <span className="text-white/60 text-[10px] uppercase tracking-[0.15em] font-medium group-hover:text-white/80 transition-all duration-300">
                    {p.category}
                  </span>
                  <span className="text-white/20 text-[8px] uppercase tracking-[0.1em] group-hover:text-white/40 transition-all duration-300">
                    {p.expertise}
                  </span>
                </div>
              </div>

              {/* Content - Title & Description */}
              <div className="flex-1 flex flex-col relative z-10 ml-4">
                {/* Title */}
                <h2 className="text-xl md:text-2xl lg:text-3xl font-light text-white group-hover:text-white transition-all duration-500 group-hover:translate-x-2 tracking-wide">
                  {p.title}
                </h2>
                
                {/* Description */}
                <div className="flex flex-wrap items-center gap-3 mt-1">
                  <p className="text-white/50 text-xs md:text-sm group-hover:text-white/70 transition-all duration-500 group-hover:translate-x-2 leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </div>

              {/* Arrow indicator */}
              <div className="relative z-10 opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:translate-x-2 group-hover:scale-110">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-white/50">
                  <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>

              {/* Bottom border */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:via-white/20 transition-all duration-500"></div>
              
              {/* Left border highlight */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-0 bg-white/40 group-hover:h-8 transition-all duration-500 rounded-full"></div>
            </div>
          ))
        )}
      </div>

      {/* Hover Image Reveal */}
      <div 
        ref={imageRef}
        className={`fixed pointer-events-none w-[400px] h-[270px] z-50 overflow-hidden transition-opacity duration-300 ${
          hovered ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          borderRadius: '16px',
          boxShadow: '0 30px 60px -15px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.1)',
          transformOrigin: 'center center',
          left: '50%',
          top: '50%',
          transform: hovered ? 'scale(1)' : 'scale(0.9)',
          transition: 'transform 0.3s ease, opacity 0.3s ease'
        }}
      >
        {hovered && (
          <>
            <img 
              src={hovered.img} 
              className="w-full h-full object-cover" 
              alt={hovered.title} 
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
              <div className="flex items-center gap-3 mb-1.5">
                <span className="text-white/60 text-[8px] uppercase tracking-[0.2em] font-mono">
                  /{getNumberWithLeadingZero(hovered.id)}
                </span>
                <div className="w-px h-3 bg-white/20"></div>
                <span className="text-white/60 text-[8px] uppercase tracking-[0.2em]">
                  {hovered.category}
                </span>
              </div>
              <p className="text-white text-xl font-light tracking-wide">{hovered.title}</p>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {hovered.tags.slice(0, 3).map((tag, idx) => (
                  <span key={idx} className="text-white/40 text-[7px] uppercase tracking-[0.1em] border border-white/10 px-2 py-0.5 rounded-full">
                    {tag}
                  </span>
                ))}
                {hovered.tags.length > 3 && (
                  <span className="text-white/20 text-[7px]">+{hovered.tags.length - 3}</span>
                )}
              </div>
            </div>

            <div className="absolute inset-0 border border-white/10 rounded-[16px] pointer-events-none"></div>
          </>
        )}
      </div>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-fadeIn {
          opacity: 0;
          animation: fadeInUp 0.6s ease forwards;
        }
      `}</style>
    </section>
  );
}