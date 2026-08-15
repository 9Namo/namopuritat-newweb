'use client';

import React from 'react';
import { Mail, Disc as Discord, Camera as Instagram, Sparkles, Heart } from 'lucide-react';
import { ViewType } from './Navbar';

interface FooterProps {
  onSelectView: (view: ViewType) => void;
}

export default function Footer({ onSelectView }: FooterProps) {
  return (
    <footer className="w-full border-t border-purple-900/30 bg-[#07070c] pt-12 pb-8 text-slate-400 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-slate-800/80">

          {/* Brand & Personal Intro */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#00ff66]" />
              <span className="font-mono text-xl font-bold text-gradient-purple-green">
                NMPRT PORTFOLIO
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              NamopuritatWebsite | เว็บไซต์พอร์ตโฟลิโอแสดงความสามารถของผม  (ภูริทัต คำพมัย Puritat Kampamai)
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-[#00ff66]/80 pt-1">
              <span className="w-2 h-2 rounded-full bg-[#00ff66] animate-pulse" />
              STATUS: ONLINE
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase text-purple-300 tracking-wider">
              ช่องทางการติดต่อ
            </h4>
            <div className="space-y-2 text-xs">
              <a
                href="mailto:namopuritat@gmail.com"
                className="flex items-center gap-2 text-slate-300 hover:text-[#00ff66] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-purple-400" />
                <span>namopuritat@gmail.com</span>
              </a>
              <div className="flex items-center gap-2 text-slate-300">
                <Discord className="w-3.5 h-3.5 text-purple-400" />
                <span>Discord: <strong className="text-purple-300">9zhang_</strong></span>
              </div>
              <a
                href="https://instagram.com/9namo_"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-300 hover:text-[#00ff66] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-purple-400" />
                <span>Instagram: <strong className="text-purple-300">9namo_</strong></span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <p className="text-center sm:text-left">
            © 2026 <span className="text-slate-300">www.namopuritat.online</span> - by <span className="text-[#00ff66] font-bold">9namo</span>
          </p>
          <div className="flex items-center gap-2">
            <span>Puritat Kampamai Portfolio</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
