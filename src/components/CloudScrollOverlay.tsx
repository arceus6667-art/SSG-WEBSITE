import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Sparkles, ArrowDown } from 'lucide-react';

interface CloudScrollOverlayProps {
  onScrollPast?: () => void;
  children: React.ReactNode;
}

export const CloudScrollOverlay: React.FC<CloudScrollOverlayProps> = ({ onScrollPast, children }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const updateScroll = useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Snappy, short transition distance: 180px of scrolling completes the entire cloud reveal
    const maxScroll = 220; 
    const scrolledDistance = -rect.top;
    const progress = Math.min(Math.max(scrolledDistance / maxScroll, 0), 1);
    
    setScrollProgress(progress);
  }, []);

  useEffect(() => {
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [updateScroll]);

  // Fast upward motion curves:
  // Layer 1 (Foreground white puffy clouds) sweeps up quickly
  const layer1Y = scrollProgress * -160; 
  const layer1Scale = 1 + scrollProgress * 0.15;

  // Layer 2 (Midground emerald clouds)
  const layer2Y = scrollProgress * -125;
  const layer2Scale = 1 + scrollProgress * 0.1;

  // Layer 3 (Background misty cyan clouds)
  const layer3Y = scrollProgress * -90;

  // Prompt button fades out swiftly (0 to 0.3 progress)
  const promptOpacity = Math.max(1 - scrollProgress * 3.5, 0);
  const promptY = scrollProgress * -30;

  // Clouds vanish fast after 0.5 progress
  const cloudsOpacity = Math.max(1 - scrollProgress * 1.8, 0);

  // Content becomes visible quickly (from 0.15 to 0.6)
  const contentProgress = Math.min(Math.max((scrollProgress - 0.1) / 0.5, 0), 1);
  const contentOpacity = 0.5 + contentProgress * 0.5;
  const contentY = (1 - contentProgress) * 40;
  const isContentInteractable = scrollProgress >= 0.4 || scrollProgress === 0;

  const handleQuickReveal = () => {
    if (containerRef.current) {
      const targetScroll = containerRef.current.offsetTop + 240;
      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth',
      });
    }
    if (onScrollPast) {
      onScrollPast();
    }
  };

  return (
    <div ref={containerRef} className="relative w-full">
      {/* 
        Snappy Scroll Staging Track:
        Only takes a short scroll gesture to pull the clouds up and unveil everything
      */}
      <div className="relative w-full">
        
        {/* Quick Lift Cloud Canopy Banner */}
        <div className="relative w-full overflow-hidden pointer-events-none z-30 pt-4 pb-2">
          
          {/* Interactive Quick Scroll Down Prompt Pill */}
          {scrollProgress < 0.6 && (
            <div
              style={{
                opacity: promptOpacity,
                transform: `translate3d(0, ${promptY}px, 0)`,
                pointerEvents: promptOpacity > 0.2 ? 'auto' : 'none',
              }}
              className="flex flex-col items-center justify-center px-4 z-40 my-2"
            >
              <button
                onClick={handleQuickReveal}
                className="group inline-flex items-center gap-2.5 px-5 sm:px-7 py-2.5 rounded-full bg-white/95 hover:bg-white text-emerald-950 border-2 border-emerald-400 shadow-xl backdrop-blur-md text-xs sm:text-sm font-black transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
                style={{
                  boxShadow: '0 8px 24px rgba(16, 185, 129, 0.2), 0 2px 6px rgba(0,0,0,0.06)',
                }}
              >
                <Sparkles className="w-4 h-4 text-emerald-600 animate-spin" style={{ animationDuration: '6s' }} />
                <span>Scroll to Explore Internship Details</span>
                <div className="w-5 h-5 rounded-full bg-emerald-700 text-white flex items-center justify-center group-hover:translate-y-0.5 transition-transform shadow-xs">
                  <ArrowDown className="w-3 h-3 stroke-[3]" />
                </div>
              </button>
            </div>
          )}

          {/* Multi-layered Animated 3D Clouds (Animated upwards with fast response) */}
          <div
            style={{
              opacity: cloudsOpacity,
              transition: 'opacity 0.12s ease-out',
            }}
            className="relative w-full h-36 sm:h-48 flex-shrink-0 -mb-16 sm:-mb-24"
          >
            
            {/* Layer 3: Background Cyan Mist Canopy */}
            <div
              style={{
                transform: `translate3d(0, ${layer3Y}%, 0)`,
                willChange: 'transform',
              }}
              className="absolute inset-x-0 bottom-0 w-full h-full"
            >
              <svg viewBox="0 0 1440 280" className="w-full h-full filter blur-[2px]" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="cloudMistGradShort" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.7" />
                    <stop offset="60%" stopColor="#e0f2fe" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,120 
                     C160,80 340,160 520,110 
                     C700,70 880,140 1060,100 
                     C1240,60 1360,120 1440,110 
                     L1440,280 L0,280 Z"
                  fill="url(#cloudMistGradShort)"
                />
              </svg>
            </div>

            {/* Layer 2: Midground Emerald-Toned Volumetric Puffs */}
            <div
              style={{
                transform: `translate3d(0, ${layer2Y}%, 0) scale(${layer2Scale})`,
                willChange: 'transform',
              }}
              className="absolute inset-x-0 bottom-0 w-full h-full origin-bottom"
            >
              <svg viewBox="0 0 1440 280" className="w-full h-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="cloudEmeraldGradShort" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#d1fae5" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#ecfdf5" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,140 
                     C110,100 230,170 390,130 
                     C550,90 710,160 890,120 
                     C1070,80 1250,150 1440,130 
                     L1440,280 L0,280 Z"
                  fill="url(#cloudEmeraldGradShort)"
                />
              </svg>
            </div>

            {/* Layer 1: Foreground Crisp Sculpted White Billows with Organic Spheres */}
            <div
              style={{
                transform: `translate3d(0, ${layer1Y}%, 0) scale(${layer1Scale})`,
                willChange: 'transform',
              }}
              className="absolute inset-x-0 bottom-0 w-full h-full drop-shadow-xl origin-bottom"
            >
              <svg viewBox="0 0 1440 280" className="w-full h-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="cloudWhiteGradShort" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="70%" stopColor="#f8fafc" />
                    <stop offset="100%" stopColor="#ffffff" />
                  </linearGradient>
                </defs>
                
                {/* Main baseline wave */}
                <path
                  d="M0,160 
                     C60,130 120,150 170,130 
                     C220,110 280,80 370,100 
                     C460,110 520,150 600,120 
                     C680,100 760,70 860,90 
                     C960,110 1020,150 1120,130 
                     C1220,110 1320,90 1440,120 
                     L1440,280 L0,280 Z"
                  fill="url(#cloudWhiteGradShort)"
                />

                {/* Cloud Dome Puffs */}
                <circle cx="180" cy="130" r="55" fill="#ffffff" />
                <circle cx="350" cy="95" r="65" fill="#ffffff" />
                <circle cx="560" cy="120" r="60" fill="#ffffff" />
                <circle cx="840" cy="90" r="70" fill="#ffffff" />
                <circle cx="1100" cy="125" r="60" fill="#ffffff" />
                <circle cx="1310" cy="100" r="55" fill="#ffffff" />
              </svg>
            </div>

          </div>

        </div>

        {/* 
          Main Page Content Slot:
          Smooth, immediate accessibility with short responsive animation
        */}
        <div
          style={{
            opacity: contentOpacity,
            transform: `translate3d(0, ${contentY}px, 0)`,
            pointerEvents: isContentInteractable ? 'auto' : 'none',
            transition: 'opacity 0.15s ease-out, transform 0.15s ease-out',
          }}
          className="relative z-20"
        >
          {children}
        </div>

      </div>

    </div>
  );
};
