'use client';

import React, { useState } from 'react';
import { 
  Sparkles, 
  Bot, 
  Box, 
  Code2, 
  Video, 
  Palette, 
  Send, 
  Home, 
  Menu, 
  X,
  ExternalLink
} from 'lucide-react';

export type ViewType = 'home' | 'ai' | '3d' | 'code' | 'video' | 'design' | 'contact';

interface NavbarProps {
  currentView: ViewType;
  onSelectView: (view: ViewType) => void;
}

export default function Navbar({ currentView, onSelectView }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: ViewType; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'หน้าแรก', icon: <Home className="w-4 h-4" /> },
    { id: 'ai', label: 'AI Avatar', icon: <Bot className="w-4 h-4" /> },
    { id: '3d', label: '3D Models', icon: <Box className="w-4 h-4" /> },
    { id: 'code', label: 'Coding IDE', icon: <Code2 className="w-4 h-4" /> },
    { id: 'video', label: 'Video Editor', icon: <Video className="w-4 h-4" /> },
    { id: 'design', label: 'Graphic Design', icon: <Palette className="w-4 h-4" /> },
    { id: 'contact', label: 'Contact', icon: <Send className="w-4 h-4" /> },
  ];

  const handleNavClick = (id: ViewType) => {
    onSelectView(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#0a0a0f]/80 border-b border-purple-900/30 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 group text-left focus:outline-none"
        >
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-purple-900 to-[#00ff66] p-[1.5px] transition-transform duration-300 group-hover:scale-105">
            <div className="w-full h-full bg-[#0a0a0f] rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#00ff66]" />
            </div>
          </div>
          <div>
            <span className="font-mono text-2xl font-extrabold tracking-wider text-gradient-purple-green">
              NMPRT
            </span>
            <span className="block text-[10px] text-purple-400 font-mono tracking-widest uppercase">
              NAMOPURITAT.ONLINE
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#12121c]/80 p-1.5 rounded-full border border-purple-500/20 shadow-inner">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-700 to-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)] border border-purple-400/40'
                    : 'text-slate-400 hover:text-white hover:bg-purple-950/40'
                }`}
              >
                <span className={isActive ? 'text-[#00ff66]' : 'text-slate-400'}>
                  {item.icon}
                </span>
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Domain Badge */}
        <div className="flex items-center gap-3">
          <a
            href="https://www.namopuritat.online"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono bg-emerald-950/50 border border-[#00ff66]/30 text-[#00ff66] hover:bg-[#00ff66]/10 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-[#00ff66] animate-ping" />
            <span>namopuritat.online</span>
            <ExternalLink className="w-3 h-3 ml-0.5 opacity-70" />
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-[#141420] border border-purple-500/30 text-purple-400 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0d0d16]/95 border-b border-purple-900/40 px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-4 backdrop-blur-2xl">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-purple-900/50 text-[#00ff66] border border-purple-500/40 font-bold'
                    : 'text-slate-300 hover:bg-purple-950/30 hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
