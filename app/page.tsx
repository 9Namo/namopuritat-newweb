'use client';

import React, { useState, useEffect } from 'react';
import HackerTerminal from '@/components/HackerTerminal';
import Navbar, { ViewType } from '@/components/Navbar';
import Footer from '@/components/Footer';
import HomeView from '@/components/views/HomeView';
import AIShowcaseView from '@/components/views/AIShowcaseView';
import ThreeDShowcaseView from '@/components/views/ThreeDShowcaseView';
import CodingShowcaseView from '@/components/views/CodingShowcaseView';
import VideoEditingView from '@/components/views/VideoEditingView';
import GraphicDesignView from '@/components/views/GraphicDesignView';
import ContactView from '@/components/views/ContactView';

export default function Page() {
  const [showTerminalIntro, setShowTerminalIntro] = useState(true);
  const [currentView, setCurrentView] = useState<ViewType>('home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as ViewType;
      if (['home', 'ai', '3d', 'code', 'video', 'design', 'contact'].includes(hash)) {
        setCurrentView(hash);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectView = (view: ViewType) => {
    setCurrentView(view);
    window.location.hash = view;
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#0a0a0f] text-slate-100 relative">
      {/* 1. Hacker Terminal Intro Screen (Shown only on initial site entry) */}
      {showTerminalIntro && (
        <HackerTerminal onComplete={() => setShowTerminalIntro(false)} />
      )}

      {/* 2. Navigation Bar */}
      <Navbar currentView={currentView} onSelectView={handleSelectView} />

      {/* 3. Main Body View */}
      <div className="flex-1 w-full pt-4">
        {currentView === 'home' && <HomeView onSelectView={handleSelectView} />}
        {currentView === 'ai' && <AIShowcaseView />}
        {currentView === '3d' && <ThreeDShowcaseView />}
        {currentView === 'code' && <CodingShowcaseView />}
        {currentView === 'video' && <VideoEditingView />}
        {currentView === 'design' && <GraphicDesignView />}
        {currentView === 'contact' && <ContactView />}
      </div>

      {/* 4. Footer */}
      <Footer onSelectView={handleSelectView} />
    </main>
  );
}
