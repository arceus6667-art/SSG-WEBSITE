import React from 'react';

interface LogoProps {
  variant?: 'full' | 'compact' | 'iconOnly' | 'horizontal' | 'header';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  inverted?: boolean;
  className?: string;
  with3DEffect?: boolean;
  showEdutech?: boolean;
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  size = 'md',
  inverted = false,
  className = '',
  with3DEffect = true,
  showEdutech = true,
  showTagline = false
}) => {
  // Dimensions based on size
  const sizeConfig = {
    sm: { iconSize: 32, fontSize: 'text-sm sm:text-base', subSize: 'text-[9px]', height: 'h-8' },
    md: { iconSize: 40, fontSize: 'text-lg sm:text-xl', subSize: 'text-[10px]', height: 'h-10' },
    lg: { iconSize: 52, fontSize: 'text-2xl', subSize: 'text-xs', height: 'h-14' },
    xl: { iconSize: 68, fontSize: 'text-3xl sm:text-4xl', subSize: 'text-sm', height: 'h-20' },
  }[size];

  const emblem = (
    <div 
      className={`relative flex items-center justify-center shrink-0 ${with3DEffect ? 'transition-all duration-300 transform group-hover:scale-105' : ''}`}
      style={{ width: sizeConfig.iconSize, height: sizeConfig.iconSize }}
    >
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full drop-shadow-xs"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="ssgOliveGreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2E6238" />
            <stop offset="50%" stopColor="#3F7A4D" />
            <stop offset="100%" stopColor="#679A52" />
          </linearGradient>
          <linearGradient id="ssgArrowGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#2D5A38" />
            <stop offset="60%" stopColor="#417D4C" />
            <stop offset="100%" stopColor="#5E9646" />
          </linearGradient>
          <linearGradient id="ssgDarkShell" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
        </defs>

        {/* Outer Top & Left Charcoal Maze Ribbons */}
        <g>
          {/* Top roof polygon */}
          <path
            d="M200 35 L75 107 L75 185 L105 168 L105 125 L200 70 L295 125 L325 108 Z"
            fill={inverted ? '#F8FAFC' : '#111827'}
          />
          
          {/* Left vertical facet & bottom-left return */}
          <path
            d="M75 215 L75 295 L200 367 L240 344 L240 314 L200 337 L105 282 L105 232 Z"
            fill={inverted ? '#F1F5F9' : '#1F2937'}
          />
          
          {/* Central Inner S-curve / maze path */}
          <path
            d="M125 145 L200 102 L275 145 L275 178 L245 161 L245 140 L200 115 L155 140 L155 240 L200 265 L200 295 L125 252 Z"
            fill={inverted ? '#E2E8F0' : '#111827'}
          />
          
          {/* Middle dark chevron bar */}
          <path
            d="M175 185 L225 156 L225 188 L175 217 Z"
            fill={inverted ? '#CBD5E1' : '#1F2937'}
          />
          <path
            d="M175 235 L225 264 L225 296 L175 267 Z"
            fill={inverted ? '#94A3B8' : '#111827'}
          />

          {/* Forward Right Rising Green Arrow (Central focal point) */}
          <path
            d="M150 230 L275 230 L275 205 L335 242 L275 280 L275 255 L150 255 Z"
            fill="url(#ssgArrowGrad)"
          />

          {/* Lower Right Green Hexagon Facets */}
          <path
            d="M275 270 L305 252 L305 300 L200 360 L200 330 L275 287 Z"
            fill="url(#ssgOliveGreenGrad)"
          />
          <path
            d="M260 170 L288 154 L288 200 L260 200 Z"
            fill="#3B6F45"
          />
        </g>
      </svg>
    </div>
  );

  if (variant === 'iconOnly') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        {emblem}
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {emblem}
      
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`font-black tracking-tight font-sans ${sizeConfig.fontSize} ${inverted ? 'text-white' : 'text-slate-900'}`}>
            SKILL SET
          </span>
          <span className={`font-black tracking-tight font-sans ${sizeConfig.fontSize} text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-green-600 to-lime-600`}>
            GO
          </span>
        </div>
        
        {showEdutech && (
          <span className={`font-extrabold tracking-[0.2em] uppercase text-[10px] leading-tight mt-0.5 ${inverted ? 'text-emerald-400' : 'text-slate-500'}`}>
            EDUTECH
          </span>
        )}

        {showTagline && (
          <span className={`font-bold tracking-[0.25em] text-[9px] uppercase mt-1 ${inverted ? 'text-emerald-300' : 'text-amber-700/80 font-serif'}`}>
            LEARN . BUILD . PROVE
          </span>
        )}
      </div>
    </div>
  );
};

