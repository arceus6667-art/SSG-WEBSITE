import React, { useState, useEffect } from 'react';
import { ChevronDown, Sparkles, Cloud } from 'lucide-react';

interface CloudScrollTransitionProps {
  onExploreClick?: () => void;
}

export const CloudScrollTransition: React.FC<CloudScrollTransitionProps> = ({ onExploreClick }) => {
  const [scrollY, setScrollY] = useState(0);
  const [windowHeight, setWindowHeight] = useState(800);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    const handleResize = () => {
      setWindowHeight(window.innerHeight);
    };

    handleResize();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Calculate normalized scroll progress between 0 and 1 over the transition zone (0 to 600px)
  const transitionRange = Math.max(windowHeight * 0.7, 450);
  const progress = Math.min(Math.max(scrollY / transitionRange, 0), 1);

  // Cloud translations: as progress goes from 0 to 1, clouds translate upwards
  // Layer 1 (foreground) moves upwards by up to -450px
  // Layer 2 (midground) moves upwards by up to -320px
  // Layer 3 (background) moves upwards by up to -220px
  const layer1Y = progress * -480;
  const layer2Y = progress * -360;
  const layer3Y = progress * -240;

  // Cloud opacity fades out slightly as they reach the top so the screen is crystal clear
  const cloudFade = Math.max(1 - (progress > 0.6 ? (progress - 0.6) / 0.4 : 0), 0);

  return (
    <div className="relative w-full z-30 pointer-events-none -mt-12 sm:-mt-20 overflow-hidden">
      
      {/* Interactive Scroll Down Indicator Pill */}
      <div className="relative z-40 flex flex-col items-center justify-center pt-2 pb-8 pointer-events-auto">
        <button
          onClick={onExploreClick}
          className="group inline-flex items-center gap-3 px-6 sm:px-8 py-3 rounded-full bg-white/95 hover:bg-white text-emerald-950 border-2 border-emerald-300 shadow-xl backdrop-blur-md text-xs sm:text-sm font-black transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
          style={{
            boxShadow: '0 8px 20px rgba(16, 185, 129, 0.2), 0 4px 6px rgba(0,0,0,0.05)'
          }}
        >
          <Sparkles className="w-4 h-4 text-emerald-600 animate-spin" style={{ animationDuration: '6s' }} />
          <span>Scroll to Discover Complete Program</span>
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-600 to-green-700 text-white flex items-center justify-center group-hover:translate-y-1 transition-transform shadow-xs">
            <ChevronDown className="w-3.5 h-3.5 stroke-[3]" />
          </div>
        </button>
      </div>

      {/* Parallax Multi-tier Cloud Canopy (Moving Upwards on Scroll) */}
      <div className="relative h-64 sm:h-80 w-full overflow-hidden">
        
        {/* Cloud Layer 3 (Background Deep Mist / Soft Cyan-Blue) */}
        <div
          className="absolute inset-x-0 bottom-0 transition-transform duration-75 ease-out will-change-transform"
          style={{ 
            transform: `translate3d(0, ${layer3Y}px, 0)`,
            opacity: cloudFade * 0.7
          }}
        >
          <svg viewBox="0 0 1440 360" className="w-full h-56 sm:h-72 filter blur-[2px]" preserveAspectRatio="none">
            <defs>
              <linearGradient id="cloudMistGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.8" />
                <stop offset="60%" stopColor="#e0f2fe" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
              </linearGradient>
            </defs>
            <path
              d="M0,160 
                 C180,100 360,220 540,160 
                 C720,100 900,200 1080,140 
                 C1260,80 1380,170 1440,150 
                 L1440,360 L0,360 Z"
              fill="url(#cloudMistGrad)"
            />
          </svg>
        </div>

        {/* Cloud Layer 2 (Midground Emerald-Tinted Volumetric Puffs) */}
        <div
          className="absolute inset-x-0 bottom-0 transition-transform duration-100 ease-out will-change-transform"
          style={{ 
            transform: `translate3d(0, ${layer2Y}px, 0)`,
            opacity: cloudFade * 0.9
          }}
        >
          <svg viewBox="0 0 1440 360" className="w-full h-64 sm:h-80" preserveAspectRatio="none">
            <defs>
              <linearGradient id="cloudEmeraldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#d1fae5" stopOpacity="0.85" />
                <stop offset="40%" stopColor="#ecfdf5" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
              </linearGradient>
            </defs>
            <path
              d="M0,200 
                 C120,140 240,240 400,180 
                 C560,120 720,230 900,170 
                 C1080,110 1260,220 1440,180 
                 L1440,360 L0,360 Z"
              fill="url(#cloudEmeraldGrad)"
            />
          </svg>
        </div>

        {/* Cloud Layer 1 (Foreground Crisp Volumetric White Billows) */}
        <div
          className="absolute inset-x-0 bottom-0 transition-transform duration-150 ease-out will-change-transform"
          style={{ 
            transform: `translate3d(0, ${layer1Y}px, 0)`,
            opacity: cloudFade
          }}
        >
          <svg viewBox="0 0 1440 360" className="w-full h-64 sm:h-80 drop-shadow-lg" preserveAspectRatio="none">
            <defs>
              <linearGradient id="cloudCrispWhiteGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="70%" stopColor="#f8fafc" />
                <stop offset="100%" stopColor="#ffffff" />
              </linearGradient>
            </defs>
            
            {/* Puffy Cloud Billows */}
            <path
              d="M0,220 
                 C60,180 120,200 170,180 
                 C220,160 280,110 370,130 
                 C460,150 520,200 600,170 
                 C680,140 760,90 860,120 
                 C960,150 1020,210 1120,180 
                 C1220,150 1320,120 1440,160 
                 L1440,360 L0,360 Z"
              fill="url(#cloudCrispWhiteGrad)"
            />

            {/* Additional Round Cloud Puffs on Top Rim */}
            <circle cx="200" cy="180" r="70" fill="#ffffff" />
            <circle cx="360" cy="130" r="85" fill="#ffffff" />
            <circle cx="580" cy="170" r="75" fill="#ffffff" />
            <circle cx="860" cy="120" r="95" fill="#ffffff" />
            <circle cx="1120" cy="175" r="80" fill="#ffffff" />
            <circle cx="1320" cy="135" r="70" fill="#ffffff" />
          </svg>
        </div>

      </div>

    </div>
  );
};
