'use client';

import React from 'react';
import {
  Bot,
  Box,
  Code2,
  Video,
  Palette,
  Send,
  Sparkles,
  ArrowRight,
  Terminal,
  User,
  Globe,
  CheckCircle2
} from 'lucide-react';
import { ViewType } from '../Navbar';

interface HomeViewProps {
  onSelectView: (view: ViewType) => void;
}

export default function HomeView({ onSelectView }: HomeViewProps) {
  const profileImageUrl = 'https://img2.pic.in.th/IMG_20260506_215331.png';

  const skillCards = [
    {
      id: 'ai' as ViewType,
      title: 'ความสามารถด้านการใช้ AI',
      desc: 'ผมสามารถประยุกต์ใช้ AI ในการทำงาน ทั้ง Prompt Engineering และ สามารถใช้ AI ทำหลายๆอย่างได้',
      icon: <Bot className="w-8 h-8 text-[#00ff66]" />,
      badge: 'AI Skills',
      accentColor: 'border-[#00ff66]/40 hover:shadow-[0_0_30px_rgba(0,255,102,0.2)]',
    },
    {
      id: '3d' as ViewType,
      title: 'ความสามารถด้าน 3D Modeling',
      desc: 'ผมพอมีสามารถสร้างโมเดล 3D ได้',
      icon: <Box className="w-8 h-8 text-purple-400" />,
      badge: '3D Viewer',
      accentColor: 'border-purple-500/40 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]',
    },
    {
      id: 'code' as ViewType,
      title: 'ความสามารถด้านการเขียนโค้ด',
      desc: 'ผมพอมีความรู้ด้านการเขียนโค้ดพอสมควรอยู่บ้าง',
      icon: <Code2 className="w-8 h-8 text-[#00ff66]" />,
      badge: 'Coding IDE',
      accentColor: 'border-[#00ff66]/40 hover:shadow-[0_0_30px_rgba(0,255,102,0.2)]',
    },
    {
      id: 'video' as ViewType,
      title: 'ความสามารถด้านการตัดต่อวิดีโอ',
      desc: 'ผมสามารถตัดต่อวิดีโอ ใส่เอฟเฟกต์ จัดการ Timeline, Keyframe, ซาวด์เอฟเฟกต์ และคุม Mood & Tone ของวิดีโอได้',
      icon: <Video className="w-8 h-8 text-purple-400" />,
      badge: 'Video Editing',
      accentColor: 'border-purple-500/40 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]',
    },
    {
      id: 'design' as ViewType,
      title: 'ความสามารถด้านกราฟิกดีไซน์',
      desc: 'ผมสามารถออกแบบงานกราฟิกได้ทุกรูปแบบ เช่น โปสเตอร์, โลโก้, ป้ายแบนเนอร์, ปกคลิปโซเชียล และสื่อโฆษณา และ อื่นๆ',
      icon: <Palette className="w-8 h-8 text-[#00ff66]" />,
      badge: 'Graphic Design',
      accentColor: 'border-[#00ff66]/40 hover:shadow-[0_0_30px_rgba(0,255,102,0.2)]',
    },
    {
      id: 'contact' as ViewType,
      title: 'ช่องทางการติดต่อ',
      desc: 'ช่องทางติดต่อผมผ่าน Email: namopuritat@gmail.com, Discord: 9zhang_ และ Instagram: 9namo_',
      icon: <Send className="w-8 h-8 text-purple-400" />,
      badge: 'Contact Info',
      accentColor: 'border-purple-500/40 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]',
    },
  ];

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center pt-6 overflow-hidden">

        {/* Animated Background Lights */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl animate-pulse pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00ff66]/10 rounded-full blur-3xl animate-pulse pointer-events-none delay-1000" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left: Bio & Slogan in First Person ("ผม") */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/60 border border-purple-500/40 text-purple-300 text-xs font-mono tracking-widest uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#00ff66]" />
                <span>MY PORTFOLIO</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                สวัสดีครับ ผม <br />
                <span className="text-gradient-purple-green">ภูริทัต คำพมัย</span>
                <br />
                <span className="text-gradient-green-purple">Puritat Kampamai</span>
              </h1>

              <div className="space-y-2">
                <p className="text-xl sm:text-2xl font-mono text-purple-300 font-bold flex items-center justify-center lg:justify-start gap-2">
                  <span>(นะโม / Namo)</span>
                  <span className="text-[#00ff66]">@9namo</span>
                </p>
                <p className="text-slate-300 text-base sm:text-lg max-w-2xl font-light leading-relaxed">
                  ผมเป็นคนธรรมดาที่มีความหลงไหลในด้าน Information Technology
                </p>
              </div>

              {/* Bio Highlights Pills */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-2">
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#141422] border border-purple-800/40 text-xs font-mono text-slate-300">
                  <User className="w-3.5 h-3.5 text-purple-400" />
                  <span>เกิด: ตุลาคม 2555 (Oct 2012)</span>
                </div>
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#141422] border border-[#00ff66]/30 text-xs font-mono text-[#00ff66]">
                  <Globe className="w-3.5 h-3.5" />
                  <span>www.namopuritat.online</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
                <button
                  onClick={() => onSelectView('ai')}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-[#8a2be2] text-white font-semibold text-sm shadow-[0_0_25px_rgba(168,85,247,0.4)] hover:scale-105 transition-all duration-300 flex items-center gap-2 border border-purple-400/50"
                >
                  <span>สำรวจความสามารถของผม</span>
                  <ArrowRight className="w-4 h-4 text-[#00ff66]" />
                </button>

                <button
                  onClick={() => onSelectView('contact')}
                  className="px-6 py-3.5 rounded-xl bg-[#12121e] hover:bg-[#1a1a2e] text-slate-200 font-semibold text-sm border border-purple-500/30 hover:border-[#00ff66]/50 transition-all duration-300 flex items-center gap-2"
                >
                  <Terminal className="w-4 h-4 text-[#00ff66]" />
                  <span>ติดต่อผม</span>
                </button>
              </div>

            </div>

            {/* Right: Avatar Profile */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group">

                {/* Glow Ring */}
                <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-purple-600 via-[#00ff66] to-purple-600 opacity-60 blur-xl group-hover:opacity-90 transition duration-500" />

                {/* Circular Container Frame */}
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full p-2 bg-[#0d0d16] border-2 border-purple-500/50 shadow-[0_0_40px_rgba(138,43,226,0.4)] overflow-hidden">
                  <img
                    src={profileImageUrl}
                    alt="ภูริทัต คำพมัย (นะโม)"
                    className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#0a0a0f]/90 border border-[#00ff66]/50 text-[11px] font-mono text-[#00ff66] backdrop-blur-md shadow-lg whitespace-nowrap">
                    NAMO PURITAT
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Navigation Hub to Separate Sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10">
          <h2 className="text-2xl sm:text-3xl font-mono font-bold tracking-wider text-slate-100">
            เลือกดูความสามารถของผมในแต่ละด้าน
          </h2>
          <p className="text-sm text-slate-400 max-w-xl mx-auto">
            (คลิกการ์ดด้านล่างเพื่อเข้าชมรายละเอียดในแต่ละหมวดหมู่)
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCards.map((card) => (
            <div
              key={card.id}
              onClick={() => onSelectView(card.id)}
              className={`glass-panel p-6 rounded-2xl cursor-pointer border transition-all duration-300 group hover:-translate-y-1.5 ${card.accentColor}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-[#141422] border border-purple-500/20 group-hover:border-[#00ff66]/40 transition-colors">
                  {card.icon}
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-purple-950/80 text-purple-300 border border-purple-500/30">
                  {card.badge}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-100 group-hover:text-[#00ff66] transition-colors mb-2">
                {card.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                {card.desc}
              </p>

              <div className="flex items-center text-xs font-semibold text-purple-400 group-hover:text-[#00ff66] transition-colors">
                <span>เข้าชมหน้านี้</span>
                <ArrowRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
