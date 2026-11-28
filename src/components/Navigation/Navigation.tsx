import React from 'react';
import { Home, User, Briefcase, Code, FileText, Mail, Settings, Sparkles } from 'lucide-react';

interface NavigationProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onResetLayout: () => void;
  onOpenAdmin: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentPath,
  onNavigate,
  onResetLayout,
  onOpenAdmin
}) => {
  const navItems = [
    { label: 'Desk', path: '/', icon: Home },
    { label: 'About', path: '/about', icon: User },
    { label: 'Projects', path: '/projects', icon: Briefcase },
    { label: 'Skills', path: '/skills', icon: Code },
    { label: 'Experience', path: '/experience', icon: Briefcase },
    { label: 'Resume', path: '/resume', icon: FileText },
    { label: 'Contact', path: '/contact', icon: Mail }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#F4F1E2]/95 backdrop-blur-md border-b border-[#D7D4B1] px-4 py-2.5 transition-all shadow-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand / Title */}
        <div 
          onClick={() => onNavigate('/')} 
          className="flex items-center gap-2.5 cursor-pointer group select-none"
        >
          <div className="w-8 h-8 rounded-lg bg-[#513229] flex items-center justify-center text-[#F4F1E2] font-bold text-sm shadow-md group-hover:scale-105 transition-transform">
            K
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight text-[#513229] flex items-center gap-1.5">
              <span>Kunal</span>
            </div>
            <p className="text-[11px] text-[#513229]/75 hidden sm:block">Kunal Jain · Software & AI/ML Engineer</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex items-center gap-1 sm:gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path || (item.path !== '/' && currentPath.startsWith(item.path));
            return (
              <button
                key={item.path}
                onClick={() => onNavigate(item.path)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-[#FCE6B7] text-[#513229] border border-[#513229]/30 shadow-xs'
                    : 'text-[#513229]/75 hover:text-[#513229] hover:bg-[#D7D4B1]/40'
                }`}
                title={item.label}
              >
                <Icon size={14} className={isActive ? 'text-[#513229]' : 'text-[#513229]/70'} />
                <span className="hidden md:inline">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {currentPath === '/' && (
            <button
              onClick={onResetLayout}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#D8EBF9] hover:bg-[#c2e2fa] text-[#513229] text-xs font-semibold border border-[#513229]/20 transition-all shadow-xs"
              title="Shuffle Sticky Notes on Board"
            >
              <Sparkles size={13} className="text-[#513229]" />
              <span className="hidden sm:inline">Shuffle Board</span>
            </button>
          )}

          <button
            onClick={onOpenAdmin}
            className="p-1.5 rounded-lg bg-[#D7D4B1]/50 hover:bg-[#D7D4B1] text-[#513229] border border-[#513229]/20 transition-colors"
            title="Owner Admin Panel"
          >
            <Settings size={15} />
          </button>
        </div>
      </div>
    </header>
  );
};
