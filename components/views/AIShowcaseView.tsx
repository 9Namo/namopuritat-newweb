'use client';

import React, { useState, useEffect } from 'react';
import { Bot, Cpu, Sparkles, Mic, Volume2, Radio, Zap, Terminal, Code, CheckCircle } from 'lucide-react';

export default function AIShowcaseView() {
  const [isHovered, setIsHovered] = useState(false);
  const [activeSpeech, setActiveSpeech] = useState(
    'สวัสดีครับ! ผมนะโม หน้านี้แสดงความสามารถและทักษะที่ผมใช้ในการทำงานกับ AI ครับ'
  );
  const [selectedTopic, setSelectedTopic] = useState('overview');

  const [equalizerHeights, setEqualizerHeights] = useState<number[]>([
    40, 65, 30, 85, 45, 90, 50, 75, 35, 80, 60, 40, 70, 55, 65, 40, 80, 50
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setEqualizerHeights(
        Array.from({ length: 18 }, () => Math.floor(Math.random() * (isHovered ? 85 : 45)) + 15)
      );
    }, isHovered ? 80 : 180);

    return () => clearInterval(interval);
  }, [isHovered]);

  const speechTopics = [
    {
      id: 'overview',
      label: 'ภาพรวมทักษะ AI',
      speech: 'ผมมีความเชี่ยวชาญในการประยุกต์ใช้ AI ในการทำงาน ทั้ง Prompt Engineering และการนำ AI มาช่วยเขียนโค้ดและสร้างสรรค์ผลงานและอื่นๆครับ',
    },
    {
      id: 'llm',
      label: 'LLM & AI Prompting',
      speech: 'ผมเข้าใจการเขียน Prompt การปรับแต่ง System Instructions สำหรับ Ai ต่างๆ เพื่อให้ได้ผลลัพธ์ที่ตรงตามความต้องการ',
    },
    {
      id: 'generative',
      label: 'Generative AI',
      speech: 'ผมสามารถใช้ AI ช่วยทำได้หลายอย่างครับ เช่น ช่วยสร้างภาพกราฟิก วิดีโอ และสื่อมัลติมีเดีย ด้วยเครื่องมื',
    },
    {
      id: 'agent',
      label: 'AI Automation & Workflow',
      speech: 'ผมประยุกต์ใช้ AI มาช่วยจัดการระบบงานอัตโนมัติ ช่วยค้นหาข้อมูล เขียนโค้ด แปลภาษา และเพิ่มประสิทธิภาพในการทำงานให้เร็วขึ้นครับ',
    },
  ];

  const handleSelectTopic = (topic: typeof speechTopics[0]) => {
    setSelectedTopic(topic.id);
    setActiveSpeech(topic.speech);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">

      {/* Header Title */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 text-xs font-mono">
          <Cpu className="w-3.5 h-3.5 text-[#00ff66]" />
          <span>AI SHOWCASE</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-[#00ff66]">
          ความสามารถด้าน AI
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-light">
          ผมมีความสามารถในการใช้เครื่องมือ AI หลากหลายรูปแบบ ทั้งการสั่งการ LLMs, การทำ Prompt Engineering และ อื่นๆ
        </p>
      </div>

      {/* Main Interactive AI Talking Avatar Window (Centered) */}
      <div className="relative max-w-3xl mx-auto">

        {/* Outer Glow */}
        <div
          className={`absolute -inset-6 rounded-3xl transition-all duration-500 blur-2xl ${isHovered
              ? 'bg-gradient-to-r from-purple-600 via-[#00ff66] to-purple-600 opacity-80 scale-105'
              : 'bg-gradient-to-r from-purple-900/60 to-[#00ff66]/30 opacity-40'
            }`}
        />

        {/* AI Display Window Panel */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative glass-panel rounded-3xl p-6 sm:p-8 border-2 border-purple-500/40 shadow-[0_0_50px_rgba(138,43,226,0.3)] bg-[#0d0d18]/90 overflow-hidden"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-purple-900/40 pb-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-[#00ff66] animate-ping" />
              <span className="font-mono text-xs text-[#00ff66] tracking-widest uppercase flex items-center gap-1 font-bold">
                <Radio className="w-3.5 h-3.5 text-[#00ff66]" /> NMPRT_AI_AVATAR
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-purple-300">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>STATUS: {isHovered ? 'VOICE ACTIVE' : 'READY'}</span>
            </div>
          </div>

          {/* Centered AI Avatar Display */}
          <div className="flex flex-col items-center justify-center my-4 space-y-6">

            {/* Robot Image Container */}
            <div className="relative group cursor-pointer">

              <div
                className={`absolute -inset-4 rounded-full transition-all duration-500 ${isHovered
                    ? 'bg-gradient-to-r from-purple-500 via-[#00ff66] to-purple-500 blur-xl opacity-90'
                    : 'bg-purple-600/40 blur-lg opacity-50'
                  }`}
              />

              <div className="relative w-44 h-44 sm:w-56 sm:h-56 rounded-full p-2 bg-[#0a0a12] border-2 border-[#00ff66]/50 shadow-2xl flex items-center justify-center overflow-hidden transition-transform duration-500 transform hover:scale-105">
                <div className="relative w-full h-full rounded-full bg-gradient-to-b from-purple-950 via-[#121224] to-[#0a0a14] flex flex-col items-center justify-center p-4">
                  <Bot className={`w-24 h-24 sm:w-32 sm:h-32 transition-all duration-300 ${isHovered ? 'text-[#00ff66] scale-110' : 'text-purple-400'
                    }`} />

                  <div className="absolute top-[42%] flex gap-6">
                    <span className={`w-2.5 h-2.5 rounded-full ${isHovered ? 'bg-[#00ff66] animate-ping' : 'bg-purple-400'}`} />
                    <span className={`w-2.5 h-2.5 rounded-full ${isHovered ? 'bg-[#00ff66] animate-ping' : 'bg-purple-400'}`} />
                  </div>
                </div>
              </div>
            </div>

            {/* Audio Equalizer Waveform Display */}
            <div className="w-full max-w-md bg-[#070710] p-4 rounded-2xl border border-purple-800/40 shadow-inner flex flex-col items-center space-y-2">
              <div className="flex items-center justify-between w-full text-[11px] font-mono text-purple-300 px-2">
                <span className="flex items-center gap-1">
                  <Volume2 className="w-3.5 h-3.5 text-[#00ff66]" /> AUDIO EQUALIZER WAVEFORM
                </span>
                <span className={isHovered ? 'text-[#00ff66] font-bold' : 'text-slate-400'}>
                  {isHovered ? 'SPEAKING' : 'STANDBY'}
                </span>
              </div>

              {/* Dynamic Waveform Bars */}
              <div className="flex items-end justify-center gap-1.5 h-16 w-full px-2 pt-2">
                {equalizerHeights.map((height, idx) => (
                  <div
                    key={idx}
                    className={`w-2.5 rounded-t-sm transition-all duration-150 ${isHovered
                        ? 'bg-gradient-to-t from-purple-600 via-purple-400 to-[#00ff66]'
                        : 'bg-gradient-to-t from-purple-950 to-purple-500'
                      }`}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>

            {/* Speech Dialogue Bubble in First Person */}
            <div className="w-full bg-[#121220]/90 border border-purple-500/30 rounded-2xl p-4 text-center sm:text-left relative shadow-lg">
              <div className="flex items-center gap-2 text-xs font-mono text-[#00ff66] mb-1.5">
                <Mic className="w-3.5 h-3.5" />
                <span>คำอธิบายทักษะผม:</span>
              </div>
              <p className="text-slate-200 text-sm sm:text-base font-sans leading-relaxed">
                "{activeSpeech}"
              </p>
            </div>

          </div>

          {/* Interactive Speech Topic Selector */}
          <div className="pt-4 border-t border-purple-900/40">
            <p className="text-xs font-mono text-slate-400 mb-3 text-center">
              [ คลิกเลือกหัวข้อเพื่อฟังรายละเอียดทักษะที่ผมทำได้ ]
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {speechTopics.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => handleSelectTopic(topic)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${selectedTopic === topic.id
                      ? 'bg-gradient-to-r from-purple-700 to-purple-600 text-[#00ff66] font-bold border border-[#00ff66]/40 shadow-[0_0_12px_rgba(0,255,102,0.3)]'
                      : 'bg-[#141424] text-slate-300 hover:bg-purple-900/40 hover:text-white border border-purple-800/30'
                    }`}
                >
                  {topic.label}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* AI Skill Cards Grid in First Person */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        <div className="glass-panel p-6 rounded-2xl border border-purple-500/30 space-y-3">
          <div className="p-3 rounded-xl bg-purple-950/60 w-fit text-[#00ff66] border border-[#00ff66]/30">
            <Terminal className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-100">Prompt Engineering</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            ผมสามารถเขียน Prompt โครงสร้างซับซ้อน ปรับจูน Context และสั่งการ AI ให้ผลิตข้อมูล โค้ด หรือเนื้อหาที่ถูกต้องและตรงตามโจทย์ที่สุด
          </p>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-purple-500/30 space-y-3">
          <div className="p-3 rounded-xl bg-purple-950/60 w-fit text-purple-300 border border-purple-500/30">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-100">Autonomous AI Workflow</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            ผมประยุกต์ใช้ AI Agent มาช่วยงานอัตโนมัติ เช่น การช่วยประมวลผลข้อมูล ค้นหาข้อมูล ช่วยเขียนโค้ด และสรุปเนื้อหาได้อย่างรวดเร็ว
          </p>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-purple-500/30 space-y-3">
          <div className="p-3 rounded-xl bg-purple-950/60 w-fit text-[#00ff66] border border-[#00ff66]/30">
            <Code className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-100">Generative Media AI</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            ผมใช้ AI ในการเจนเนอเรทภาพกราฟิก วิดีโอ และโมเดล 3D ด้วยซอฟต์แวร์ AI ต่างๆ
          </p>
        </div>
      </div>

    </div>
  );
}
