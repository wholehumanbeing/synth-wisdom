import React, { useRef, useMemo } from 'react';
import { Sphere, Ring } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';
import { PhilosopherNode } from './PhilosopherNode';
import { philosophers, domainColors } from '../data/philosophers';
import { usePhilosophyStore } from '../store/philosophyStore';
import { PhilosophicalDomain } from '../types/philosophy';

export const HistoricalOrb: React.FC = () => {
  const groupRef = useRef<Group>(null);
  const { userState, selectedPhilosopher, filterDomain } = usePhilosophyStore();

  // Convert spherical coordinates to Cartesian for positioning
  const getCartesianPosition = (coords: [number, number, number]): [number, number, number] => {
    const [r, phi, theta] = coords;
    return [
      r * Math.sin(phi) * Math.cos(theta),
      r * Math.cos(phi),
      r * Math.sin(phi) * Math.sin(theta)
    ];
  };

  // Create domain slice rings
  const domainRings = useMemo(() => {
    const domains: PhilosophicalDomain[] = ['Logic', 'Ethics', 'Politics', 'Aesthetics', 'Metaphysics'];
    return domains.map((domain, index) => {
      const radius = 2.5 + index * 0.3;
      const isActive = filterDomain === domain || !filterDomain;
      const color = domainColors[domain];
      
      return (
        <mesh
          key={domain}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[radius, radius + 0.05, 32]} />
          <meshBasicMaterial 
            color={color}
            transparent
            opacity={isActive ? 0.6 : 0.2}
          />
        </mesh>
      );
    });
  }, [filterDomain]);

  // Enhanced rotation animation with user interaction response
  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime();
      const endorsedCount = userState.endorsedPhilosophers.length;
      const rotationSpeed = 0.001 + (endorsedCount * 0.0005);
      
      groupRef.current.rotation.y += rotationSpeed;
      groupRef.current.rotation.x = Math.sin(time * 0.1) * 0.05;
      
      // Add subtle breathing effect based on philosophical activity
      const breathe = 1 + Math.sin(time * 0.5) * 0.02;
      groupRef.current.scale.setScalar(breathe);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Central wireframe sphere */}
      <mesh>
        <sphereGeometry args={[2, 16, 16]} />
        <meshBasicMaterial 
          color="#00FFFF"
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Domain rings */}
      {domainRings}

      {/* Philosopher nodes */}
      {philosophers.map((philosopher) => {
        const position = getCartesianPosition(philosopher.coords);
        const isEndorsed = userState.endorsedPhilosophers.includes(philosopher.id);
        const isSelected = selectedPhilosopher === philosopher.id;
        const isFiltered = filterDomain && philosopher.domain !== filterDomain;

        return (
          <PhilosopherNode
            key={philosopher.id}
            philosopher={philosopher}
            position={position}
            isEndorsed={isEndorsed}
            isSelected={isSelected}
            isFiltered={!!isFiltered}
          />
        );
      })}

      {/* Enhanced connection lines with particle trails */}
      {userState.endorsedPhilosophers.length > 1 && (
        <group>
          {userState.endorsedPhilosophers.map((id1, i) => 
            userState.endorsedPhilosophers.slice(i + 1).map((id2) => {
              const phil1 = philosophers.find(p => p.id === id1);
              const phil2 = philosophers.find(p => p.id === id2);
              
              if (!phil1 || !phil2) return null;
              
              const pos1 = getCartesianPosition(phil1.coords);
              const pos2 = getCartesianPosition(phil2.coords);
              
              return (
                <group key={`${id1}-${id2}`}>
                  {/* Main connection line */}
                  <line>
                    <bufferGeometry>
                      <bufferAttribute
                        attach="attributes-position"
                        count={2}
                        array={new Float32Array([...pos1, ...pos2])}
                        itemSize={3}
                      />
                    </bufferGeometry>
                    <lineBasicMaterial 
                      color={phil1.domain === phil2.domain ? "#00FF88" : "#FF8800"}
                      transparent
                      opacity={0.6}
                    />
                  </line>
                  
                  {/* Particle trail effect */}
                  {Array.from({ length: 3 }, (_, index) => {
                    const t = (index + 1) / 4;
                    const x = pos1[0] + (pos2[0] - pos1[0]) * t;
                    const y = pos1[1] + (pos2[1] - pos1[1]) * t;
                    const z = pos1[2] + (pos2[2] - pos1[2]) * t;
                    
                    return (
                      <mesh key={index} position={[x, y, z]}>
                        <sphereGeometry args={[0.02, 4, 4]} />
                        <meshBasicMaterial 
                          color="#00FFFF"
                          transparent
                          opacity={0.8 - index * 0.2}
                        />
                      </mesh>
                    );
                  })}
                </group>
              );
            })
          )}
        </group>
      )}
    </group>
  );
};