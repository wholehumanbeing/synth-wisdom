import React, { Suspense, useRef, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { Vector3 } from 'three';
import { HistoricalOrb } from './HistoricalOrb';
import { PersonalOrb } from './PersonalOrb';
import { ResonanceChamber } from './ResonanceChamber';
import { usePhilosophyStore } from '../store/philosophyStore';

const LoadingFallback: React.FC = () => (
  <mesh>
    <sphereGeometry args={[0.5, 8, 8]} />
    <meshBasicMaterial color="#00FF00" wireframe />
  </mesh>
);

const CameraController: React.FC = () => {
  const { camera } = useThree();
  const { activeLayer } = usePhilosophyStore();
  const controlsRef = useRef<any>(null);

  useEffect(() => {
    if (!controlsRef.current) return;

    const targetPositions = {
      historical: new Vector3(8, 2, 8),
      personal: new Vector3(4, 6, 4),
      resonance: new Vector3(6, -2, 6)
    };

    const targetPosition = targetPositions[activeLayer];
    
    // Smooth camera transition
    const startPosition = camera.position.clone();
    const startTime = Date.now();
    const duration = 1500;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3); // ease-out cubic

      camera.position.lerpVectors(startPosition, targetPosition, easeProgress);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
      
      controlsRef.current?.update();
    };

    animate();
  }, [activeLayer, camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={true}
      enableZoom={true}
      enableRotate={true}
      maxDistance={20}
      minDistance={3}
      autoRotate={false}
      autoRotateSpeed={0.5}
    />
  );
};

const LayerVisibility: React.FC = () => {
  const { activeLayer } = usePhilosophyStore();

  return (
    <>
      {(activeLayer === 'historical' || activeLayer === 'personal') && <HistoricalOrb />}
      {(activeLayer === 'personal' || activeLayer === 'resonance') && <PersonalOrb />}
      {(activeLayer === 'resonance' || activeLayer === 'historical') && <ResonanceChamber />}
    </>
  );
};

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

      {/* Camera controls with layer transitions */}
      <CameraController />

      {/* The three main philosophical layers with conditional visibility */}
      <Suspense fallback={<LoadingFallback />}>
        <LayerVisibility />
      </Suspense>

      {/* Additional atmospheric effects */}
      <fog attach="fog" args={['#000000', 15, 25]} />

      {/* Grid reference lines */}
      <gridHelper args={[10, 10, '#00FFFF', '#003333']} />
    </Canvas>
  );
};