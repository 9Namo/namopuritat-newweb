'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Video, Play, Pause, SkipBack, SkipForward, Film, Music, Layers, Sparkles } from 'lucide-react';

export default function VideoEditingView() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playheadPercent, setPlayheadPercent] = useState(35);
  const isDraggingRef = useRef(false);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animationFrameId: number;
    if (isPlaying) {
      const update = () => {
        setPlayheadPercent((prev) => {
          if (prev >= 100) return 0;
          return prev + 0.15;
        });
        animationFrameId = requestAnimationFrame(update);
      };
      animationFrameId = requestAnimationFrame(update);
    }
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPlaying]);

  const handleTimelineScrub = (e: React.MouseEvent<HTMLDivElement> | MouseEvent) => {
    if (!timelineRef.current) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newPercent = Math.max(0, Math.min(100, (clickX / rect.width) * 100));
    setPlayheadPercent(newPercent);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsPlaying(false);
    isDraggingRef.current = true;
    handleTimelineScrub(e);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDraggingRef.current) {
        handleTimelineScrub(e);
      }
    };
    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const totalDurationSeconds = 30;
  const currentSeconds = (playheadPercent / 100) * totalDurationSeconds;
  const minutes = Math.floor(currentSeconds / 60);
  const secs = Math.floor(currentSeconds % 60);
  const frames = Math.floor((currentSeconds % 1) * 30);
  const formattedTimecode = `00:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;

  const getSceneDetails = (pct: number) => {
    if (pct < 25) {
      return {
        title: 'SCENE 1: INTRO LOGO ANIMATION',
        color: 'from-purple-950 via-[#180a29] to-[#070710]',
        textColor: 'text-purple-400',
        effectName: 'Motion Graphic & Glow Burst',
        scale: 1 + pct * 0.005,
        badge: 'V1: INTRO SEQUENCE',
      };
    } else if (pct < 60) {
      return {
        title: 'SCENE 2: AI AVATAR & OVERLAY',
        color: 'from-[#0a1e16] via-[#101428] to-[#090b14]',
        textColor: 'text-[#00ff66]',
        effectName: 'Audio Equalizer Waveform',
        scale: 1.1 + (pct - 25) * 0.004,
        badge: 'V2: AI AVATAR OVERLAY',
      };
    } else if (pct < 85) {
      return {
        title: 'SCENE 3: LIVE CODING & UI SHOT',
        color: 'from-[#190c2a] via-[#091a14] to-[#0a0a14]',
        textColor: 'text-cyan-400',
        effectName: 'Screen Record Compositing',
        scale: 1.05 + (pct - 60) * 0.006,
        badge: 'V1 + V2: DUAL TRACK',
      };
    } else {
      return {
        title: 'SCENE 4: OUTRO & CONTACT BANNER',
        color: 'from-purple-900 via-emerald-950 to-[#07070a]',
        textColor: 'text-gradient-purple-green',
        effectName: 'Smooth Fade Out',
        scale: 1.2 - (pct - 85) * 0.005,
        badge: 'V1: OUTRO SHOT',
      };
    }
  };

  const activeScene = getSceneDetails(playheadPercent);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

      {/* Title */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 text-xs font-mono">
          <Film className="w-3.5 h-3.5 text-[#00ff66]" />
          <span>VIDEO EDITING SUITE</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-100">
          ความสามารถในการตัดต่อวิดีโอ
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-light">
          ผมมีความสามารถในการตัดต่อวิดีโอ การจัดการ Timeline, Keyframe, สี จังหวะภาพ และ Sound Effect ด้านล่างนี้คือหน้าต่างจำลองซอฟต์แวร์ตัดต่อวิดีโอที่ผมใช้ (ผมไม่ใช่มืออาชีพในด้านนี้)
        </p>
      </div>

      {/* Main Studio NLE Interface Container */}
      <div className="glass-panel rounded-3xl border-2 border-purple-500/40 overflow-hidden shadow-[0_0_50px_rgba(138,43,226,0.35)] bg-[#090912]">

        {/* NLE Toolbar Header */}
        <div className="flex items-center justify-between bg-[#111220] px-4 py-3 border-b border-purple-900/40 text-xs font-mono">
          <div className="flex items-center gap-2">
            <Video className="w-4 h-4 text-[#00ff66]" />
            <span className="text-slate-100 font-bold tracking-wider">
              NMPRT STUDIO // VIDEO_PROJECT.PROJ
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded bg-[#070710] border border-purple-500/40 text-[#00ff66] font-bold text-sm tracking-widest shadow-inner">
              {formattedTimecode}
            </span>
            <span className="text-slate-400 hidden sm:inline">30 FPS // 4K PRORES</span>
          </div>
        </div>

        {/* Video Preview Viewport Panel */}
        <div className="relative w-full h-[280px] sm:h-[360px] bg-black flex items-center justify-center overflow-hidden border-b border-purple-900/40">

          <div
            className={`w-full h-full bg-gradient-to-tr ${activeScene.color} transition-all duration-300 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden`}
            style={{ transform: `scale(${activeScene.scale})` }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#00ff6610_1px,transparent_1px),linear-gradient(to_bottom,#00ff6610_1px,transparent_1px)] bg-[size:28px_28px] opacity-40 pointer-events-none" />

            <div className="relative z-10 space-y-3 max-w-xl">
              <span className="px-3 py-1 rounded-full bg-purple-950/80 border border-purple-500/50 text-[11px] font-mono text-purple-300 tracking-wider">
                {activeScene.badge}
              </span>
              <h2 className={`text-xl sm:text-3xl font-black font-mono tracking-wider ${activeScene.textColor}`}>
                {activeScene.title}
              </h2>
              <div className="flex items-center justify-center gap-2 text-xs font-mono text-slate-300">
                <Sparkles className="w-3.5 h-3.5 text-[#00ff66]" />
                <span>EFFECT: {activeScene.effectName}</span>
              </div>
            </div>

            <div className="absolute top-4 right-4 text-[10px] font-mono text-purple-400/80 bg-black/60 px-2 py-1 rounded border border-purple-800/30">
              REC ● NMPRT 2026
            </div>
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 bg-[#0a0a14]/90 backdrop-blur-md px-4 py-2 rounded-full border border-purple-500/40 shadow-xl">
            <button
              onClick={() => { setIsPlaying(false); setPlayheadPercent(0); }}
              className="p-1.5 rounded-full hover:bg-purple-900/50 text-slate-300 hover:text-white transition-colors"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2.5 rounded-full bg-gradient-to-r from-purple-600 to-[#00ff66] text-black font-bold shadow-[0_0_15px_rgba(0,255,102,0.4)] hover:scale-105 transition-all"
            >
              {isPlaying ? <Pause className="w-4 h-4 text-black fill-black" /> : <Play className="w-4 h-4 text-black fill-black ml-0.5" />}
            </button>

            <button
              onClick={() => { setIsPlaying(false); setPlayheadPercent(100); }}
              className="p-1.5 rounded-full hover:bg-purple-900/50 text-slate-300 hover:text-white transition-colors"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Video Timeline */}
        <div className="p-4 sm:p-6 bg-[#080811] space-y-4">

          <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 border-b border-purple-900/40 pb-2">
            <span>00:00:00</span>
            <span>00:00:05</span>
            <span>00:00:10</span>
            <span>00:00:15</span>
            <span>00:00:20</span>
            <span>00:00:25</span>
            <span>00:00:30</span>
          </div>

          <div
            ref={timelineRef}
            onMouseDown={handleMouseDown}
            className="relative cursor-pointer space-y-2.5 select-none pt-2 pb-2"
          >
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-[#00ff66] shadow-[0_0_10px_#00ff66] z-30 pointer-events-none transition-all duration-75"
              style={{ left: `${playheadPercent}%` }}
            >
              <div className="w-3.5 h-3.5 bg-[#00ff66] rotate-45 -translate-x-[6px] -mt-1 shadow-md" />
            </div>

            {/* Track 1 */}
            <div className="flex items-center gap-3">
              <div className="w-20 sm:w-28 text-[11px] font-mono font-bold text-purple-300 flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-purple-400" /> V2: OVERLAY
              </div>
              <div className="flex-1 h-9 rounded-lg bg-[#121222] border border-purple-500/30 relative overflow-hidden flex items-center">
                <div
                  className="absolute top-1 bottom-1 rounded bg-purple-900/60 border border-purple-400/50 px-2 flex items-center justify-between text-[10px] font-mono text-purple-200"
                  style={{ left: '20%', width: '45%' }}
                >
                  <span>AI_AVATAR_LAYER.MOV</span>
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 rotate-45 bg-[#00ff66] shadow-sm" />
                    <span className="w-2 h-2 rotate-45 bg-purple-400 shadow-sm" />
                  </div>
                </div>
              </div>
            </div>

            {/* Track 2 */}
            <div className="flex items-center gap-3">
              <div className="w-20 sm:w-28 text-[11px] font-mono font-bold text-[#00ff66] flex items-center gap-1">
                <Film className="w-3.5 h-3.5 text-[#00ff66]" /> V1: MAIN SHOT
              </div>
              <div className="flex-1 h-9 rounded-lg bg-[#0e1614] border border-[#00ff66]/30 relative overflow-hidden flex items-center">
                <div
                  className="absolute top-1 bottom-1 rounded bg-emerald-950/80 border border-[#00ff66]/50 px-2 flex items-center justify-between text-[10px] font-mono text-[#00ff66]"
                  style={{ left: '0%', width: '35%' }}
                >
                  <span>INTRO_MOTION.MP4</span>
                  <span className="w-2 h-2 rotate-45 bg-[#00ff66]" />
                </div>
                <div
                  className="absolute top-1 bottom-1 rounded bg-emerald-900/70 border border-[#00ff66]/50 px-2 flex items-center justify-between text-[10px] font-mono text-[#00ff66]"
                  style={{ left: '38%', width: '58%' }}
                >
                  <span>MAIN_SHOWCASE.MP4</span>
                  <span className="w-2 h-2 rotate-45 bg-purple-400" />
                </div>
              </div>
            </div>

            {/* Track 3 */}
            <div className="flex items-center gap-3">
              <div className="w-20 sm:w-28 text-[11px] font-mono font-bold text-cyan-400 flex items-center gap-1">
                <Music className="w-3.5 h-3.5 text-cyan-400" /> A1: MASTER AUDIO
              </div>
              <div className="flex-1 h-9 rounded-lg bg-[#0d1620] border border-cyan-500/30 relative overflow-hidden flex items-center px-2">
                <div className="w-full h-4 bg-[repeating-linear-gradient(90deg,#06b6d4,#06b6d4_2px,transparent_2px,transparent_6px)] opacity-70" />
              </div>
            </div>

          </div>

          <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>[ ลาก Playhead สีเขียวนีออน บน Timeline เพื่อเลื่อนดูภาพพรีวิว ]</span>
            <span className="text-[#00ff66]">KEYFRAMES ACTIVE</span>
          </div>

        </div>

      </div>

    </div>
  );
}
