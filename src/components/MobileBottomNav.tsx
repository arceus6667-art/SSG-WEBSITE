import React from 'react';
import { Home, Compass, ShieldCheck, HelpCircle, User, Sparkles } from 'lucide-react';
import { PageRoute } from '../types';

interface MobileBottomNavProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, slug?: string) => void;
  onOpenLogin: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentRoute,
  onNavigate,
  onOpenLogin,
}) => {
  const isDashboard = currentRoute.startsWith('dashboard');

  const navItems = [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      action: () => onNavigate('home'),
      isActive: currentRoute === 'home',
    },
    {
      id: 'internships',
      label: 'Internships',
      icon: Compass,
      action: () => onNavigate('internships'),
      isActive: currentRoute === 'internships' || currentRoute === 'internship-detail' || currentRoute === 'apply',
    },
    {
      id: 'verify',
      label: 'Verify',
      icon: ShieldCheck,
      action: () => onNavigate('verify'),
      isActive: currentRoute === 'verify',
    },
    {
      id: 'how-it-works',
      label: 'How It Works',
      icon: HelpCircle,
      action: () => onNavigate('how-it-works'),
      isActive: currentRoute === 'how-it-works' || currentRoute === 'about' || currentRoute === 'contact',
    },
    {
      id: 'account',
      label: isDashboard ? 'Dashboard' : 'Login',
      icon: User,
      action: () => {
        if (isDashboard) {
          onNavigate('dashboard');
        } else {
          onOpenLogin();
        }
      },
      isActive: isDashboard,
    },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200/80 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] pb-safe">
      <div className="grid grid-cols-5 h-16 max-w-lg mx-auto items-center px-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={item.action}
              className={`flex flex-col items-center justify-center h-full w-full relative transition-all duration-200 cursor-pointer active:scale-95 ${
                item.isActive ? 'text-[#14472d]' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {/* Active top indicator pill */}
              {item.isActive && (
                <span className="absolute top-0 w-8 h-1 bg-[#14472d] rounded-full shadow-xs"></span>
              )}
              
              <div className={`relative p-1 rounded-xl transition-all ${item.isActive ? 'bg-emerald-50 text-[#14472d]' : ''}`}>
                <Icon className={`w-5 h-5 ${item.isActive ? 'stroke-[2.5]' : 'stroke-[1.75]'}`} />
                {item.id === 'internships' && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white"></span>
                )}
              </div>
              <span className={`text-[10px] tracking-tight truncate max-w-full px-0.5 mt-0.5 ${item.isActive ? 'font-black text-[#14472d]' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
