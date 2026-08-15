'use client';

import React, { useState } from 'react';
import { Mail, Disc as Discord, Camera as Instagram, Globe, Send, Copy, Check, Sparkles, Terminal, User } from 'lucide-react';

export default function ContactView() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const contactInfo = [
    {
      key: 'email',
      title: 'Email Address',
      value: 'namopuritat@gmail.com',
      actionUrl: 'mailto:namopuritat@gmail.com',
      icon: <Mail className="w-6 h-6 text-[#00ff66]" />,
      badge: 'Official Email',
    },
    {
      key: 'discord',
      title: 'Discord Username',
      value: '9zhang_',
      actionUrl: null,
      icon: <Discord className="w-6 h-6 text-purple-400" />,
      badge: 'Discord Handle',
    },
    {
      key: 'instagram',
      title: 'Instagram Profile',
      value: '9namo_',
      actionUrl: 'https://instagram.com/9namo_',
      icon: <Instagram className="w-6 h-6 text-[#00ff66]" />,
      badge: 'IG Account',
    },
    {
      key: 'domain',
      title: 'Official Website Domain',
      value: 'www.namopuritat.online',
      actionUrl: 'https://www.namopuritat.online',
      icon: <Globe className="w-6 h-6 text-purple-400" />,
      badge: 'Primary Domain',
    },
  ];

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formMessage) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormName('');
      setFormEmail('');
      setFormMessage('');
      setFormSubmitted(false);
    }, 4000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">

      {/* Title */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 text-xs font-mono">
          <Send className="w-3.5 h-3.5 text-[#00ff66]" />
          <span>CONTACT & INFORMATION</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-100">
          ช่องทางการติดต่อผม
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-light">
          ติดต่อผม (ภูริทัต คำพมัย / นะโม) ผ่านช่องทาง Email, Discord, Instagram หรือแบบฟอร์มส่งข้อความด้านล่างได้เลยครับ
        </p>
      </div>

      {/* Developer Profile Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border-2 border-purple-500/40 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_0_40px_rgba(138,43,226,0.3)] bg-[#0c0d18]">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 bg-gradient-to-tr from-purple-600 to-[#00ff66] shadow-lg flex-shrink-0">
            <img
              src="https://img2.pic.in.th/IMG_20260506_215331.png"
              alt="Puritat Kampamai"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-black text-gradient-purple-green">
              ภูริทัต คำพมัย (Puritat Kampamai)
            </h3>
            <p className="text-sm font-mono text-purple-300 font-bold">
              ชื่อเล่น: นะโม (Namo) | Alias: <span className="text-[#00ff66]">9namo</span>
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1">
                <User className="w-3 h-3 text-purple-400" /> เกิด: ตุลาคม 2555 (Oct 2012)
              </span>
              <span>•</span>
              <span className="text-[#00ff66]">www.namopuritat.online</span>
            </div>
          </div>
        </div>

        <div className="px-4 py-2 rounded-xl bg-purple-950/60 border border-purple-500/40 text-center font-mono text-xs text-purple-200">
          <div className="text-[#00ff66] font-bold text-sm">STATUS : ONLINE</div>
          <div>สถานะ : ออนไลน์</div>
        </div>
      </div>

      {/* Contact Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {contactInfo.map((info) => (
          <div
            key={info.key}
            className="glass-panel p-6 rounded-2xl border border-purple-500/30 hover:border-[#00ff66]/40 transition-all duration-300 flex items-center justify-between gap-4 group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-[#141424] border border-purple-500/20 group-hover:border-[#00ff66]/40 transition-colors">
                {info.icon}
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-purple-300">
                  {info.badge}
                </span>
                <h4 className="text-base font-bold text-slate-100 font-mono">
                  {info.value}
                </h4>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleCopy(info.key, info.value)}
                className="p-2 rounded-lg bg-[#18192a] hover:bg-purple-900/50 text-slate-300 hover:text-white transition-colors text-xs font-mono flex items-center gap-1"
                title="คัดลอกข้อความ"
              >
                {copiedKey === info.key ? <Check className="w-4 h-4 text-[#00ff66]" /> : <Copy className="w-4 h-4 text-purple-400" />}
              </button>

              {info.actionUrl && (
                <a
                  href={info.actionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-lg bg-gradient-to-r from-purple-700 to-purple-600 hover:from-purple-600 hover:to-purple-500 text-white text-xs font-mono font-bold transition-all shadow-[0_0_10px_rgba(168,85,247,0.4)]"
                >
                  OPEN
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Contact Form */}
      <div className="glass-panel rounded-3xl border-2 border-purple-500/40 p-6 sm:p-8 bg-[#0c0d16] space-y-6 shadow-[0_0_50px_rgba(138,43,226,0.25)]">
        <div className="flex items-center gap-2 border-b border-purple-900/40 pb-4">
          <Terminal className="w-5 h-5 text-[#00ff66]" />
          <h3 className="text-xl font-bold font-mono text-slate-100">
            แบบฟอร์มส่งข้อความถึงผม
          </h3>
        </div>

        {formSubmitted ? (
          <div className="p-6 rounded-2xl bg-emerald-950/60 border border-[#00ff66]/50 text-center space-y-2 animate-in fade-in">
            <Sparkles className="w-8 h-8 text-[#00ff66] mx-auto" />
            <h4 className="text-lg font-bold text-[#00ff66] font-mono">
              [ส่งข้อความสำเร็จ]
            </h4>
            <p className="text-xs text-slate-200">
              ข้อความของคุณถูกส่งถึงผมเรียบร้อยแล้ว ขอบคุณสำหรับการติดต่อครับ!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmitForm} className="space-y-4 font-mono">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-purple-300">ชื่อของคุณ *</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="กรอกชื่อของคุณ"
                  className="w-full bg-[#121220] border border-purple-800/40 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-[#00ff66] transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-purple-300">อีเมลสำหรับติดต่อกลับ</label>
                <input
                  type="email"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  placeholder="your.email@domain.com"
                  className="w-full bg-[#121220] border border-purple-800/40 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-[#00ff66] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-purple-300">ข้อความรายละเอียด *</label>
              <textarea
                required
                rows={4}
                value={formMessage}
                onChange={(e) => setFormMessage(e.target.value)}
                placeholder="พิมพ์ข้อความที่ต้องการติดต่อ..."
                className="w-full bg-[#121220] border border-purple-800/40 rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-[#00ff66] transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-purple-500 to-[#00ff66] text-slate-950 font-black text-sm tracking-wider hover:opacity-90 shadow-[0_0_20px_rgba(0,255,102,0.4)] transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4 fill-slate-950" />
              <span>ส่งข้อความถึงนะโม</span>
            </button>
          </form>
        )}
      </div>

    </div>
  );
}
