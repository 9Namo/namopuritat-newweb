'use client';

import React from 'react';
import { Palette, CheckCircle2, Image as ImageIcon, Layout, Sparkles, Layers, ShieldCheck, PenTool, Tv, FileText, Component } from 'lucide-react';

export default function GraphicDesignView() {
  const capabilities = [
    {
      title: 'การออกแบบงานกราฟิกดีไซน์ทุกรูปแบบ (Graphic Design Services)',
      desc: 'ผมสามารถออกแบบและดีไซน์งานกราฟิกทุกชนิด ไม่ว่าจะเป็น ปกคลิป YouTube, ภาพคอนเทนต์โซเชียลมีเดีย, โปสเตอร์โปสเตอร์โปรโมต, โลโก้แบรนด์ และสื่อโฆษณาออนไลน์/สิ่งพิมพ์ทุกประเภท เน้นงานสวย สะดุดตา เท่ และเข้ากับสไตล์งานที่ต้องการ และอื่นๆ',
      icon: <Palette className="w-6 h-6 text-[#00ff66]" />,
      items: [
        'ปกคลิป YouTube & สื่อ Social Media (FB / TikTok / IG)',
        'ออกแบบโปสเตอร์ / แบนเนอร์โฆษณา / Key Visual',
        'ออกแบบโลโก้ & CI Brand Identity',
        'งานไดคัท รีทัช ตกแต่งภาพระดับสูง'
      ],
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">

      {/* Header Title */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 text-xs font-mono">
          <Palette className="w-3.5 h-3.5 text-[#00ff66]" />
          <span>GRAPHIC DESIGN SERVICES</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-[#00ff66]">
          ความสามารถด้านกราฟิกดีไซน์
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-3xl mx-auto font-light leading-relaxed">
          ผมสามารถทำงานออกแบบกราฟิกได้ทุกรูปแบบ เช่น โปสเตอร์, โลโก้, ป้ายแบนเนอร์, ปกคลิปสื่อโซเชียล และทุกอย่างที่เกี่ยวเนื่องกับงาน Graphic Design
        </p>
      </div>

      {/* Feature Highlights Grid */}
      <div className="glass-panel p-6 rounded-2xl border border-purple-500/30 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        <div className="space-y-1">
          <div className="text-[#00ff66] font-mono text-lg font-bold">100% Custom Design</div>
          <div className="text-xs text-slate-300">ออกแบบใหม่หมด</div>
        </div>
        <div className="space-y-1">
          <div className="text-purple-300 font-mono text-lg font-bold">High Resolution Print Ready</div>
          <div className="text-xs text-slate-300">ความคมชัดสูง รองรับทั้งงานดิจิทัลและงานพิมพ์</div>
        </div>
        <div className="space-y-1">
          <div className="text-[#00ff66] font-mono text-lg font-bold">All Mediums & Format</div>
          <div className="text-xs text-slate-300">รองรับไฟล์หลายนามสกุล</div>
        </div>
      </div>

      {/* Capabilities Category List (No preview cards, clean structured text details) */}
      <div className="space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-100 font-mono text-center sm:text-left">
          รายละเอียดขอบเขตงานกราฟิกที่ผมสามารถทำได้
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilities.map((item, idx) => (
            <div
              key={idx}
              className="glass-panel p-6 rounded-2xl border border-purple-500/30 hover:border-[#00ff66]/40 transition-all space-y-4 bg-[#0d0d18]"
            >
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-[#141424] border border-purple-500/20">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-100">
                  {item.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {item.desc}
              </p>

              <div className="pt-2 border-t border-purple-900/30 space-y-1.5">
                {item.items.map((subItem, sIdx) => (
                  <div key={sIdx} className="flex items-center gap-2 text-xs font-mono text-[#00ff66]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00ff66]" />
                    <span>{subItem}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
