import React, { useState } from 'react';
import heroSceneImg from '../assets/images/hero_3d_student_scene_1788281145867.jpg';
import studentBeanbagImg from '../assets/images/student_in_beanbag_1788281164500.jpg';
import { Sparkles, Code2, Lightbulb, GraduationCap, Laptop, CheckCircle2 } from 'lucide-react';

export const Hero3DScene: React.FC = () => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <div 
      className="relative w-full max-w-[640px] mx-auto select-none"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '1000px',
      }}
    >
      {/* Ambient background soft glow */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-200/40 via-cyan-100/30 to-yellow-100/30 rounded-3xl blur-2xl -z-10 pointer-events-none transform -rotate-1"></div>
      
      {/* 3D Container with gentle tilt */}
      <div 
        className="relative rounded-3xl overflow-visible transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) ${isHovered ? 'scale(1.02)' : 'scale(1)'}`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Main 3D Render Image Artwork */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/90 bg-white">
          <img
            src={heroSceneImg}
            alt="Skillset Go 3D Student Learning Illustration"
            className="w-full h-auto object-cover object-center transform transition-transform duration-700 hover:scale-105"
            referrerPolicy="no-referrer"
          />

          {/* Glossy Overlay Reflection */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/30 pointer-events-none"></div>

          {/* Inset Brand Watermark Tag on the laptop in 3D scene */}
          <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 px-3.5 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md text-white border border-white/20 text-[11px] font-extrabold flex items-center gap-2 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>SKILL SET GO &bull; 2026 COHORT</span>
          </div>
        </div>

        {/* --- FLOATING 3D INTERACTIVE BADGES --- */}
        
        {/* 1. Top-Left: 3D Floating Code Cube </ > */}
        <div 
          className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 p-3 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-xl border-2 border-white transform transition-transform duration-500 hover:scale-110 cursor-default animate-bounce"
          style={{ 
            animationDuration: '3.5s',
            transform: 'translateZ(40px)' 
          }}
        >
          <div className="flex items-center gap-1.5 font-black text-xs sm:text-sm tracking-wider font-mono">
            <Code2 className="w-4 h-4 stroke-[3]" />
            <span>&lt;/&gt;</span>
          </div>
        </div>

        {/* 2. Top-Right: Floating Ideas & Lightbulb Spark */}
        <div 
          className="absolute -top-3 -right-3 sm:-top-5 sm:-right-5 px-3 py-2 rounded-2xl bg-gradient-to-br from-yellow-400 to-amber-500 text-slate-950 shadow-xl border-2 border-white flex items-center gap-2 transform transition-transform duration-300 hover:scale-110 cursor-default"
          style={{ transform: 'translateZ(35px)' }}
        >
          <Lightbulb className="w-4 h-4 text-slate-950 stroke-[2.5]" />
          <span className="text-[11px] sm:text-xs font-black uppercase">Innovation</span>
        </div>

        {/* 3. Bottom-Right: 100% Practical Exposure Floating Pill */}
        <div 
          className="absolute -bottom-4 -right-3 sm:-bottom-5 sm:-right-4 px-4 py-2.5 rounded-2xl bg-white text-emerald-950 shadow-2xl border-2 border-emerald-300/80 flex items-center gap-2.5 transform transition-transform duration-300 hover:scale-105 cursor-default"
          style={{ transform: 'translateZ(50px)' }}
        >
          <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-black block leading-none text-slate-900">Industry Ready</span>
            <span className="text-[10px] text-slate-500 font-semibold">Real-World Projects</span>
          </div>
        </div>

      </div>

      {/* Ground Floor Shadow */}
      <div className="w-4/5 mx-auto h-5 bg-slate-900/15 rounded-[100%] blur-md mt-4"></div>
    </div>
  );
};
