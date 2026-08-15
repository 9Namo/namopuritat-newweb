'use client';

import React, { useState, useEffect } from 'react';
import { Code2, Play, Terminal, FileCode, Copy, Check, RefreshCw, Folder } from 'lucide-react';

export default function CodingShowcaseView() {
  const [typedCode, setTypedCode] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [consoleOutput, setConsoleOutput] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const fullCodeText = `// ============================================
// DEVELOPER: NmprtDeveloper
// DOMAIN: www.namopuritat.online
// FILE: precode.nmprt
// ============================================

interface DeveloperProfile {
  name: string;
  nickname: string;
  birthYear: number;
  skills: string[];
  status: string;
}

const myProfile: DeveloperProfile = {
  name: "Puritat Kampamai",
  nickname: "Namo (นะโม)",
  birthYear: 2012,
  skills: ["Noob"],
  status: "READY_TO_BUILD"
};

export async function runMySkills() {
  console.log("[NMPRT] Initializing Code Execution...");
  console.log(\`Profile Loaded: \${myProfile.name} (\${myProfile.nickname})\`);
  
  const myCapabilities = [
    "Web & Interactive UI Development",
    "Modern Responsive Frontend",
    "3D WebGL Graphics Integration",
    "AI Prompting & Workflow Automation"
  ];

  myCapabilities.forEach((cap, index) => {
    console.log(\`  - [\${index + 1}] \${cap}\`);
  });

  return {
    success: true,
    domain: "www.namopuritat.online",
    message: "พร้อมสร้างสรรค์ผลงาน!"
  };
}`;

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullCodeText.length) {
        setTypedCode(fullCodeText.substring(0, index + 1));
        index += 2;
      } else {
        clearInterval(timer);
      }
    }, 15);

    return () => clearInterval(timer);
  }, []);

  const handleRunCode = () => {
    setIsRunning(true);
    setConsoleOutput(["[EXEC] npx ts-node precode.nmprt"]);

    setTimeout(() => {
      setConsoleOutput((prev) => [
        ...prev,
        "[NMPRT] Initializing Code Execution...",
        "Profile Loaded: Puritat Kampamai (Namo)",
        "  - [1] Web & Interactive UI Development",
        "  - [2] Modern Responsive Frontend",
        "  - [3] 3D WebGL Graphics Integration",
        "  - [4] AI Prompting & Workflow Automation",
        "[SUCCESS] Code executed cleanly (42ms) -> www.namopuritat.online"
      ]);
      setIsRunning(false);
    }, 600);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(fullCodeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRestartTyping = () => {
    setTypedCode('');
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullCodeText.length) {
        setTypedCode(fullCodeText.substring(0, index + 1));
        index += 3;
      } else {
        clearInterval(timer);
      }
    }, 12);
  };

  const renderHighlightedCode = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, lineIdx) => {
      if (line.trim().startsWith('//')) {
        return (
          <div key={lineIdx} className="text-slate-500 italic font-mono">
            {line}
          </div>
        );
      }

      return (
        <div key={lineIdx} className="font-mono leading-relaxed flex">
          <span className="w-10 text-slate-600 select-none text-right pr-4 text-xs">
            {lineIdx + 1}
          </span>
          <span className="flex-1 text-slate-200">
            {line.split(/(\b(?:const|let|var|interface|export|async|function|return|import|type)\b|"[^"]*"|`[^`]*`|\/\/.*)/g).map((part, partIdx) => {
              if (['const', 'let', 'var', 'interface', 'export', 'async', 'function', 'return', 'import', 'type'].includes(part)) {
                return <span key={partIdx} className="text-purple-400 font-bold">{part}</span>;
              }
              if (part.startsWith('"') || part.startsWith('`')) {
                return <span key={partIdx} className="text-[#00ff66]">{part}</span>;
              }
              if (part.startsWith('//')) {
                return <span key={partIdx} className="text-slate-500 italic">{part}</span>;
              }
              if (['string', 'number', 'boolean', 'true', 'false', 'DeveloperProfile'].includes(part)) {
                return <span key={partIdx} className="text-cyan-400">{part}</span>;
              }
              return part;
            })}
          </span>
        </div>
      );
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

      {/* Title */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 text-xs font-mono">
          <Code2 className="w-3.5 h-3.5 text-[#00ff66]" />
          <span>WEB DEVELOPMENT & CODING</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-[#00ff66]">
          ความสามารถในการเขียนโค้ด
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-light">
          ผมสามารถเขียนโค้ดหรือโมดิฟายโค้ดได้ ด้านล่างนี้คือตัวอย่าง IDE จำลองพิมพ์โค้ดไฟล์ <code className="text-[#00ff66] font-mono bg-[#141424] px-2 py-0.5 rounded">precode.nmprt</code>
        </p>
      </div>

      {/* VS Code IDE Container */}
      <div className="glass-panel rounded-2xl border-2 border-purple-500/40 overflow-hidden shadow-[0_0_50px_rgba(138,43,226,0.3)] bg-[#0c0d16]">

        {/* MacOS Top Window Header */}
        <div className="flex items-center justify-between bg-[#111220] px-4 py-3 border-b border-purple-900/40">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-[#00ff66]/80" />
          </div>

          {/* Active File Tab */}
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-t-lg bg-[#0c0d16] border-t-2 border-purple-500 text-xs font-mono text-[#00ff66]">
            <FileCode className="w-3.5 h-3.5 text-[#00ff66]" />
            <span className="font-semibold">precode.nmprt</span>
          </div>

          {/* Actions Toolbar */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleRestartTyping}
              title="พิมพ์โค้ดใหม่อีกครั้ง"
              className="p-1.5 rounded-lg bg-[#18192a] hover:bg-purple-900/40 text-purple-300 hover:text-white transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleCopyCode}
              className="flex items-center gap-1 px-3 py-1 rounded-lg bg-[#18192a] hover:bg-purple-900/40 text-xs font-mono text-slate-300 hover:text-white transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#00ff66]" /> : <Copy className="w-3.5 h-3.5 text-purple-400" />}
              <span>{copied ? 'COPIED' : 'COPY'}</span>
            </button>
            <button
              onClick={handleRunCode}
              disabled={isRunning}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gradient-to-r from-purple-700 to-purple-600 hover:from-purple-600 hover:to-purple-500 text-white text-xs font-mono font-bold shadow-[0_0_15px_rgba(168,85,247,0.5)] transition-all"
            >
              <Play className="w-3.5 h-3.5 text-[#00ff66] fill-[#00ff66]" />
              <span>RUN CODE</span>
            </button>
          </div>
        </div>

        {/* IDE Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px]">

          {/* File Explorer Sidebar */}
          <div className="hidden lg:block lg:col-span-3 bg-[#0a0b12] border-r border-purple-900/40 p-4 space-y-3 font-mono text-xs text-slate-400">
            <div className="text-purple-300 font-bold uppercase tracking-wider text-[11px]">
              EXPLORER: NMPRT-SRC
            </div>
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center gap-1.5 text-slate-300">
                <Folder className="w-3.5 h-3.5 text-purple-400" />
                <span>src</span>
              </div>
              <div className="pl-4 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[#00ff66] font-bold bg-purple-950/40 px-2 py-1 rounded border border-purple-500/30">
                  <FileCode className="w-3.5 h-3.5" />
                  <span>precode.nmprt</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-400 hover:text-slate-200">
                  <FileCode className="w-3.5 h-3.5 text-slate-500" />
                  <span>myProfile.ts</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-400 hover:text-slate-200">
                  <FileCode className="w-3.5 h-3.5 text-slate-500" />
                  <span>styles.css</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Code Editor Panel */}
          <div className="lg:col-span-9 p-4 sm:p-6 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed bg-[#0c0d16] text-slate-200">
            {renderHighlightedCode(typedCode)}
            {typedCode.length < fullCodeText.length && (
              <span className="inline-block w-2 h-4 bg-[#00ff66] animate-cursor ml-1" />
            )}
          </div>

        </div>

        {/* Bottom Console Terminal */}
        <div className="border-t border-purple-900/40 bg-[#080910] p-4 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between text-purple-400 pb-1 border-b border-purple-900/30">
            <span className="flex items-center gap-1.5 font-bold">
              <Terminal className="w-3.5 h-3.5 text-[#00ff66]" /> CONSOLE OUTPUT
            </span>
            <span className="text-[11px] text-slate-500">Node v20.11.0</span>
          </div>

          <div className="space-y-1 min-h-[60px] pt-1">
            {consoleOutput.length === 0 ? (
              <div className="text-slate-600 italic">
                [ กดปุ่ม "RUN CODE" เพื่อรันสคริปต์ precode.nmprt ]
              </div>
            ) : (
              consoleOutput.map((out, idx) => (
                <div
                  key={idx}
                  className={
                    out.startsWith('[SUCCESS]')
                      ? 'text-[#00ff66] font-bold glow-text-green'
                      : out.startsWith('[NMPRT]')
                        ? 'text-purple-300 font-semibold'
                        : 'text-slate-300'
                  }
                >
                  {out}
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
