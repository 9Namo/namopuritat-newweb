'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, MeshWobbleMaterial, Sparkles, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { Box, Maximize2, Minimize2, RotateCw, Eye, Layers, ShieldCheck, CheckCircle } from 'lucide-react';

// 3D Model Component inside Fiber Canvas
function SciFiModel({ wireframe, autoRotate }: { wireframe: boolean; autoRotate: boolean }) {
  const outerRingRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (autoRotate && outerRingRef.current) {
      outerRingRef.current.rotation.y += delta * 0.4;
      outerRingRef.current.rotation.x += delta * 0.2;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.6;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z += delta * 0.5;
    }
  });

  return (
    <group ref={outerRingRef}>
      {/* Central Glowing Core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.2, 2]} />
        <MeshWobbleMaterial
          factor={0.3}
          speed={2}
          color="#8a2be2"
          wireframe={wireframe}
          emissive="#a855f7"
          emissiveIntensity={1.5}
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>

      {/* Inner Neon Green Ring */}
      <mesh ref={innerRingRef} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <torusGeometry args={[2.1, 0.08, 16, 100]} />
        <meshStandardMaterial
          color="#00ff66"
          emissive="#00ff66"
          emissiveIntensity={2.5}
          wireframe={wireframe}
        />
      </mesh>

      {/* Outer Purple Ring */}
      <mesh rotation={[Math.PI / 6, 0, Math.PI / 3]}>
        <torusGeometry args={[2.7, 0.12, 16, 100]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#8a2be2"
          emissiveIntensity={1.8}
          wireframe={wireframe}
        />
      </mesh>

      {/* Floating Nodes */}
      {[0, 120, 240].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x = Math.cos(rad) * 3;
        const z = Math.sin(rad) * 3;
        return (
          <mesh key={i} position={[x, (i - 1) * 0.5, z]}>
            <octahedronGeometry args={[0.3]} />
            <meshStandardMaterial
              color="#00ff66"
              emissive="#00ff66"
              emissiveIntensity={2}
              wireframe={wireframe}
            />
          </mesh>
        );
      })}

      {/* Particle Field around Model */}
      <Sparkles count={80} scale={8} size={3} speed={0.8} color="#00ff66" />
      <Sparkles count={80} scale={8} size={3} speed={0.8} color="#a855f7" />
    </group>
  );
}

export default function ThreeDShowcaseView() {
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

      {/* Title */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 text-xs font-mono">
          <Box className="w-3.5 h-3.5 text-[#00ff66]" />
          <span>3D MODELING & WEBGL SHOWCASE</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-100">
          ความสามารถด้าน 3D
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-light">
          ผมสามารถสร้างและเรนเดอร์โมเดล 3D ได้ตามต้องการ (แต่ผมยังมือใหม่ในด้านนี้)
        </p>
      </div>

      {/* 3D Canvas Viewport Container */}
      <div className={`relative transition-all duration-300 ${isFullscreen
          ? 'fixed inset-0 z-50 bg-[#07070d] p-4 flex flex-col justify-between'
          : 'w-full h-[520px] sm:h-[600px] glass-panel rounded-3xl border-2 border-purple-500/40 overflow-hidden shadow-[0_0_50px_rgba(138,43,226,0.35)]'
        }`}>

        {/* Canvas Header Toolbar Overlay */}
        <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-3 bg-[#0d0d18]/80 backdrop-blur-md p-3 rounded-2xl border border-purple-500/30">

          {/* Status Label */}
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00ff66] animate-ping" />
            <span className="font-mono text-xs text-[#00ff66] font-bold tracking-wider">
              NMPRT 3D VIEWPORT // ACTIVE
            </span>
          </div>

          {/* Mode Switcher Buttons */}
          <div className="flex items-center gap-2">

            <button
              onClick={() => setWireframe(!wireframe)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-medium transition-all ${wireframe
                  ? 'bg-purple-600 text-white shadow-[0_0_12px_rgba(168,85,247,0.6)]'
                  : 'bg-[#141424] text-slate-300 hover:text-white border border-purple-800/40'
                }`}
            >
              <Layers className="w-3.5 h-3.5 text-[#00ff66]" />
              <span>{wireframe ? 'WIREFRAME' : 'SHADED'}</span>
            </button>

            <button
              onClick={() => setAutoRotate(!autoRotate)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-medium transition-all ${autoRotate
                  ? 'bg-emerald-950/80 text-[#00ff66] border border-[#00ff66]/50 shadow-[0_0_12px_rgba(0,255,102,0.4)]'
                  : 'bg-[#141424] text-slate-300 hover:text-white border border-purple-800/40'
                }`}
            >
              <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
              <span>{autoRotate ? 'AUTO-ROTATE ON' : 'AUTO-ROTATE OFF'}</span>
            </button>

            <button
              onClick={toggleFullscreen}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-950/80 hover:bg-purple-900 border border-purple-500/40 text-purple-200 text-xs font-mono transition-all"
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5 text-[#00ff66]" /> : <Maximize2 className="w-3.5 h-3.5 text-[#00ff66]" />}
              <span>{isFullscreen ? 'EXIT FULLSCREEN' : 'FULLSCREEN'}</span>
            </button>

          </div>
        </div>

        {/* 3D WebGL Canvas */}
        <div className="w-full h-full">
          {mounted ? (
            <Canvas>
              <PerspectiveCamera makeDefault position={[0, 0, 7.5]} fov={50} />

              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1.5} color="#00ff66" />
              <pointLight position={[-10, -10, -10]} intensity={1.5} color="#8a2be2" />
              <directionalLight position={[0, 5, 5]} intensity={1} color="#ffffff" />

              <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
                <SciFiModel wireframe={wireframe} autoRotate={autoRotate} />
              </Float>

              <OrbitControls enableZoom={true} enablePan={true} rotateSpeed={0.8} zoomSpeed={0.8} />
            </Canvas>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-purple-400 font-mono text-sm">
              LOADING 3D ENGINE..
            </div>
          )}
        </div>

        {/* Bottom Hint Banner */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-4 py-2 rounded-full bg-[#0a0a14]/90 border border-purple-500/30 text-xs font-mono text-slate-300 backdrop-blur-md shadow-lg flex items-center gap-2">
          <Eye className="w-3.5 h-3.5 text-[#00ff66]" />
          <span>[ ใช้เมาส์คลิกลากเพื่อหมุน 360°, Scroll เพื่อซูมเข้า-ออก ]</span>
        </div>

      </div>

      {/* 3D Skills Description in First Person ("ผม") */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-purple-500/30 space-y-3">
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-[#00ff66]" /> 3D Modeling & Mesh Design
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            ผมสามารถออกแบบโมเดล 3D จัดวางโครงสร้าง Mesh, Wireframe, Texturing และตั้งค่าแสงแบบ Emissive Lighting เพื่อนำไปใช้งานบนเว็บไซต์หรือสื่อต่างๆ
          </p>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-purple-500/30 space-y-3">
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-purple-400" /> WebGL Integration (Three.js / R3F)
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            ผมประยุกต์ใช้ Three.js และ React Three Fiber ในการนำโมเดล 3D มาแสดงผลบนเบราว์เซอร์ให้ตอบสนองต่อการคลิก หมุน และควบคุมของผู้ใช้งานได้อย่างลื่นไหล
          </p>
        </div>
      </div>

    </div>
  );
}
