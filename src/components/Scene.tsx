import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { HistoricalOrb } from './HistoricalOrb';
import { PersonalOrb } from './PersonalOrb';
import { ResonanceChamber } from './ResonanceChamber';

const LoadingFallback: React.FC = () => (
  <mesh>
    <sphereGeometry args={[0.5, 8, 8]} />
    <meshBasicMaterial color="#00FF00" wireframe />
  </mesh>
);

export const Scene: React.FC = () => {
  return (
    <Canvas
      camera={{ 
        position: [8, 2, 8], 
        fov: 60,
        near: 0.1,
        far: 1000
      }}
      style={{ background: '#000000' }}
    >
      {/* Ambient lighting for basic visibility */}
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#00FF00" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#FF0000" />

      {/* Background stars for space atmosphere */}
      <Stars 
        radius={100} 
        depth={50} 
        count={5000} 
        factor={4} 
        saturation={0} 
        fade 
        speed={0.5}
      />

      {/* Camera controls */}
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        maxDistance={20}
        minDistance={3}
        autoRotate={false}
        autoRotateSpeed={0.5}
      />

      {/* The three main layers */}
      <Suspense fallback={<LoadingFallback />}>
        <PersonalOrb />
        <HistoricalOrb />
        <ResonanceChamber />
      </Suspense>

      {/* Additional atmospheric effects */}
      <fog attach="fog" args={['#000000', 15, 25]} />

      {/* Grid reference lines */}
      <gridHelper args={[10, 10, '#00FFFF', '#003333']} />
      
      {/* Axis helpers for development (can be removed) */}
      {/* <axesHelper args={[5]} /> */}
    </Canvas>
  );
};