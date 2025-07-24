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
  const { userState } = usePhilosophyStore();
  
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
      {/* Dynamic lighting system */}
      <ambientLight intensity={0.2} />
      <pointLight 
        position={[10, 10, 10]} 
        intensity={0.4 + (userState.endorsedPhilosophers.length * 0.1)} 
        color="#00FF00" 
      />
      <pointLight 
        position={[-10, -10, -10]} 
        intensity={0.3} 
        color="#FF0000" 
      />
      <pointLight 
        position={[0, 15, 0]} 
        intensity={0.2} 
        color="#4A90E2" 
      />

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

      {/* Enhanced atmospheric effects */}
      <fog attach="fog" args={['#000011', 12, 30]} />

      {/* Dynamic grid that responds to user activity */}
      <gridHelper 
        args={[
          15, 
          15, 
          userState.endorsedPhilosophers.length > 0 ? '#00FFAA' : '#00FFFF', 
          '#002222'
        ]} 
      />
      
      {/* Floating ambient particles */}
      {Array.from({ length: 20 }, (_, i) => (
        <mesh 
          key={i}
          position={[
            (Math.random() - 0.5) * 20,
            Math.random() * 10 - 5,
            (Math.random() - 0.5) * 20
          ]}
        >
          <sphereGeometry args={[0.01, 4, 4]} />
          <meshBasicMaterial 
            color="#44AAFF"
            transparent
            opacity={0.3}
          />
        </mesh>
      ))}
    </Canvas>
  );
};