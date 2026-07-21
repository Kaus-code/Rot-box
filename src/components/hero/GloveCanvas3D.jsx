import React, { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Html } from '@react-three/drei';
import * as THREE from 'three';
import { GLOVE_DATA } from '../../data/productData';
import { soundManager } from '../../utils/SoundController';

// Procedural 3D Boxing Glove Mesh Component
const BoxingGloveMesh = ({ colorway, activeHotspot, setActiveHotspot, isWireframe }) => {
  const gloveGroupRef = useRef();

  // Slow ambient rotation when user is not dragging
  useFrame((state, delta) => {
    if (gloveGroupRef.current && !activeHotspot) {
      gloveGroupRef.current.rotation.y += delta * 0.25;
    }
  });

  const baseColor = new THREE.Color(colorway.hex);
  const accentColor = new THREE.Color(colorway.accent);

  return (
    <group ref={gloveGroupRef} position={[0, 0.2, 0]} scale={[1.1, 1.1, 1.1]}>
      {/* MAIN GLOVE BODY (Knuckle Padding & Main Glove Cavity) */}
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.95, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.85]} />
        <meshStandardMaterial
          color={baseColor}
          metalness={colorway.metalness}
          roughness={colorway.roughness}
          wireframe={isWireframe}
        />
      </mesh>

      {/* KNUCKLE SHOCK ABSORPTION IMPACT CUSHION */}
      <mesh position={[0, 0.65, 0.3]} rotation={[0.4, 0, 0]} castShadow>
        <capsuleGeometry args={[0.65, 0.8, 16, 32]} />
        <meshStandardMaterial
          color={accentColor}
          metalness={0.5}
          roughness={0.3}
          wireframe={isWireframe}
        />
      </mesh>

      {/* ROTTWEILER EMBOSSED FRONT SHIELD */}
      <mesh position={[0, 0.7, 0.95]} rotation={[0.2, 0, 0]}>
        <boxGeometry args={[0.7, 0.3, 0.05]} />
        <meshStandardMaterial
          color="#07080A"
          metalness={0.9}
          roughness={0.1}
          wireframe={isWireframe}
        />
      </mesh>

      {/* THUMB PROTECTION GUARD */}
      <mesh position={[-0.75, 0.15, 0.4]} rotation={[0.3, -0.4, -0.6]} castShadow>
        <capsuleGeometry args={[0.3, 0.6, 16, 16]} />
        <meshStandardMaterial
          color={baseColor}
          metalness={colorway.metalness}
          roughness={colorway.roughness}
          wireframe={isWireframe}
        />
      </mesh>

      {/* PALM AIRFLOW CAVITY */}
      <mesh position={[0.2, 0.1, -0.5]} rotation={[-0.2, 0, 0]}>
        <cylinderGeometry args={[0.5, 0.55, 0.8, 24]} />
        <meshStandardMaterial
          color="#161922"
          metalness={0.2}
          roughness={0.8}
          wireframe={isWireframe}
        />
      </mesh>

      {/* DUAL-VENT WRIST LOCK STRAP */}
      <mesh position={[0, -0.65, 0]} castShadow>
        <cylinderGeometry args={[0.62, 0.58, 0.75, 32]} />
        <meshStandardMaterial
          color="#0F1117"
          metalness={0.7}
          roughness={0.3}
          wireframe={isWireframe}
        />
      </mesh>

      {/* RED METALLIC WRIST ACCENT RING */}
      <mesh position={[0, -0.45, 0]}>
        <torusGeometry args={[0.63, 0.04, 16, 32]} />
        <meshStandardMaterial
          color={accentColor}
          metalness={0.9}
          roughness={0.2}
          wireframe={isWireframe}
        />
      </mesh>

      {/* INDUSTRIAL VELCRO WRIST STRAP BUCKLE */}
      <mesh position={[0, -0.7, 0.58]}>
        <boxGeometry args={[0.7, 0.25, 0.08]} />
        <meshStandardMaterial
          color={accentColor}
          metalness={0.8}
          roughness={0.2}
          wireframe={isWireframe}
        />
      </mesh>

      {/* 3D INTERACTIVE HOTSPOT MARKERS */}
      {GLOVE_DATA.hotspots.map((hotspot) => {
        const isActive = activeHotspot?.id === hotspot.id;
        return (
          <group key={hotspot.id} position={[hotspot.coordinates.x, hotspot.coordinates.y, hotspot.coordinates.z]}>
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                soundManager.playInspect();
                setActiveHotspot(isActive ? null : hotspot);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'auto';
              }}
            >
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshBasicMaterial color={isActive ? "#FF2A3B" : "#E63946"} />
            </mesh>

            {/* Glowing outer pulse ring */}
            <mesh scale={isActive ? [1.6, 1.6, 1.6] : [1.2, 1.2, 1.2]}>
              <ringGeometry args={[0.09, 0.12, 32]} />
              <meshBasicMaterial
                color={isActive ? "#FF2A3B" : "#E63946"}
                side={THREE.DoubleSide}
                transparent
                opacity={isActive ? 0.9 : 0.5}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

// 3D Canvas Fallback Component if WebGL or Three.js fails
const CanvasFallback = ({ colorway }) => (
  <div className="w-full h-full flex flex-col items-center justify-center bg-hud-card/60 border border-hud-border/80 rounded-lg p-6 relative text-center">
    <div className="w-36 h-36 relative mb-4 flex items-center justify-center">
      <div className="w-28 h-28 rounded-full border-2 border-[#E63946] animate-ping absolute opacity-25"></div>
      <div
        className="w-24 h-24 rounded-full flex items-center justify-center font-display font-black text-4xl shadow-hud-red text-white"
        style={{ backgroundColor: colorway.accent }}
      >
        🥊
      </div>
    </div>
    <h3 className="font-display font-bold text-lg text-slate-100 uppercase tracking-wider">
      ROTTWEILER APEX-V1 3D MODEL
    </h3>
    <p className="text-xs font-mono text-slate-400 mt-1">
      COLORWAY: {colorway.name.toUpperCase()} ({colorway.code})
    </p>
  </div>
);

export const GloveCanvas3D = ({ colorway, activeHotspot, setActiveHotspot }) => {
  const [isWireframe, setIsWireframe] = useState(false);
  const [canvasError, setCanvasError] = useState(false);

  if (canvasError) {
    return <CanvasFallback colorway={colorway} />;
  }

  return (
    <div className="w-full h-[450px] sm:h-[550px] relative rounded-xl border border-hud-border/80 bg-gradient-to-b from-[#0A0C12] via-[#0E111A] to-[#07080A] shadow-2xl overflow-hidden hud-bracket">
      {/* Tactical Grid & HUD Crosshairs Overlay */}
      <div className="absolute inset-0 hud-grid-pattern opacity-30 pointer-events-none"></div>

      {/* Top Telemetry Overlay */}
      <div className="absolute top-4 left-4 z-10 font-mono text-[11px] space-y-1 bg-black/60 p-2.5 rounded border border-hud-border/60 backdrop-blur-sm">
        <div className="text-[#E63946] font-bold flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#E63946] animate-pulse"></span>
          <span>WEAPON INSPECT ACTIVE</span>
        </div>
        <div className="text-slate-300">ROTATION: 360° MANUAL ORBIT</div>
        <div className="text-slate-400">FPS: 60 // RENDER: 3D SHADER</div>
      </div>

      {/* Wireframe Mode & Controls Toggle */}
      <div className="absolute top-4 right-4 z-10 flex items-center space-x-2">
        <button
          onClick={() => {
            soundManager.playClick();
            setIsWireframe(!isWireframe);
          }}
          className={`px-3 py-1.5 font-mono text-[11px] font-bold uppercase rounded border transition-all ${
            isWireframe
              ? 'bg-[#E63946] text-white border-red-500 shadow-hud-red'
              : 'bg-black/60 text-slate-300 border-hud-border hover:border-slate-400'
          }`}
        >
          {isWireframe ? 'WIREFRAME: ON' : 'WIREFRAME: OFF'}
        </button>
      </div>

      {/* Bottom Hint Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 font-mono text-[10px] text-slate-400 bg-black/60 px-3 py-1 rounded-full border border-hud-border/60 pointer-events-none tracking-widest uppercase">
        Drag to rotate 360° | Scroll to zoom | Click red hotspots
      </div>

      {/* Three.js R3F Canvas */}
      <Suspense fallback={<CanvasFallback colorway={colorway} />}>
        <Canvas
          camera={{ position: [0, 0.5, 3.2], fov: 45 }}
          shadows
          onError={() => setCanvasError(true)}
          className="w-full h-full cursor-grab active:cursor-grabbing"
        >
          <ambientLight intensity={0.7} />
          <directionalLight position={[5, 8, 5]} intensity={1.8} castShadow />
          <directionalLight position={[-5, -2, -5]} intensity={0.6} color="#E63946" />
          <pointLight position={[0, 2, 2]} intensity={1.2} color="#ffffff" />

          <BoxingGloveMesh
            colorway={colorway}
            activeHotspot={activeHotspot}
            setActiveHotspot={setActiveHotspot}
            isWireframe={isWireframe}
          />

          <ContactShadows
            position={[0, -1.1, 0]}
            opacity={0.7}
            scale={4}
            blur={1.5}
            far={3}
          />

          <OrbitControls
            enablePan={false}
            minDistance={2.2}
            maxDistance={4.5}
            rotateSpeed={0.8}
            zoomSpeed={0.8}
          />
        </Canvas>
      </Suspense>
    </div>
  );
};
