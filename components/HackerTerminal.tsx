'use client';

import React, { useState, useEffect } from 'react';
import { Terminal, ShieldCheck } from 'lucide-react';

interface HackerTerminalProps {
  onComplete: () => void;
}

export default function HackerTerminal({ onComplete }: HackerTerminalProps) {
  const [line1, setLine1] = useState('');
  const [line2, setLine2] = useState('');
  const [isFading, setIsFading] = useState(false);
  const [progress, setProgress] = useState(0);

  const fullLine1 = '> INITIALIZING NAMOPURITAT WEBSITE..';
  const fullLine2 = '> STATUS: ACCESS GRANTED. WELCOME TO MY WORLD.';

  useEffect(() => {
    let index1 = 0;
    let index2 = 0;

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 5;
      });
    }, 35);

    const timer1 = setInterval(() => {
      if (index1 < fullLine1.length) {
        setLine1(fullLine1.substring(0, index1 + 1));
        index1++;
      } else {
        clearInterval(timer1);
        
        setTimeout(() => {
          const timer2 = setInterval(() => {
            if (index2 < fullLine2.length) {
              setLine2(fullLine2.substring(0, index2 + 1));
              index2++;
            } else {
              clearInterval(timer2);
              setTimeout(() => {
                setIsFading(true);
                setTimeout(onComplete, 700);
              }, 1000);
            }
          }, 30);
        }, 250);
      }
    }, 35);

    return () => {
      clearInterval(progressInterval);
      clearInterval(timer1);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setIsFading(true);
    setTimeout(onComplete, 300);
  };

  return (
    <div
      onClick={handleSkip}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07070a] font-mono text-[#00ff66] transition-opacity duration-700 cursor-pointer ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00ff6608_1px,transparent_1px),linear-gradient(to_bottom,#00ff6608_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      
      {/* Terminal Container */}
      <div className="relative w-11/12 max-w-2xl bg-[#0d0e15]/95 border border-[#00ff66]/40 rounded-xl p-6 sm:p-8 shadow-[0_0_50px_rgba(0,255,102,0.15)] backdrop-blur-md">
        {/* Terminal Header Bar */}
        <div className="flex items-center justify-between border-b border-[#00ff66]/20 pb-3 mb-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-[#00ff66]/80" />
            <span className="ml-2 text-xs text-[#00ff66]/80 tracking-widest uppercase flex items-center gap-1 font-semibold">
              <Terminal className="w-3.5 h-3.5 text-[#00ff66]" /> TERMINAL BOOT SEQUENCE
            </span>
          </div>
          <span className="text-xs text-purple-400 font-mono">NAMOPURITAT</span>
        </div>

        {/* Console Screen Output */}
        <div className="space-y-4 min-h-[140px] text-sm sm:text-base leading-relaxed">
          <div className="text-[#00ff66] flex items-start gap-2 font-mono glow-text-green">
            <span>{line1}</span>
            {line1.length < fullLine1.length && (
              <span className="inline-block w-2.5 h-5 bg-[#00ff66] animate-cursor" />
            )}
          </div>

          {line1.length >= fullLine1.length && (
            <div className="text-purple-400 flex items-start gap-2 font-mono glow-text-purple">
              <span>{line2}</span>
              <span className="inline-block w-2.5 h-5 bg-purple-400 animate-cursor" />
            </div>
          )}

          {/* Progress Bar */}
          <div className="mt-6 pt-4 border-t border-[#00ff66]/10">
            <div className="flex justify-between text-xs text-[#00ff66]/70 mb-1">
              <span>LOADING SYSTEM</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-[#121620] h-2 rounded-full overflow-hidden border border-[#00ff66]/20">
              <div
                className="h-full bg-gradient-to-r from-purple-600 via-purple-400 to-[#00ff66] transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Footer Hint */}
        <div className="mt-6 flex justify-between items-center text-xs text-slate-400 font-sans border-t border-purple-900/30 pt-4">
          <span className="flex items-center gap-1 text-[#00ff66]/80 font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-[#00ff66]" /> www.namopuritat.online
          </span>
          <span className="text-purple-300 hover:text-[#00ff66] transition-colors font-mono">
            คลิกที่ไหนก็ได้เพื่อเข้าสู่เว็บ →
          </span>
        </div>
      </div>
    </div>
  );
}
