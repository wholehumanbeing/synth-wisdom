import React, { useRef, useMemo } from 'react';
import { Sphere, Ring } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { Group, Mesh } from 'three';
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
        <Ring
          key={domain}
          args={[radius, radius + 0.05, 32]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <meshBasicMaterial 
            color={color}
            transparent
            opacity={isActive ? 0.6 : 0.2}
            toneMapped={false}
          />
        </Ring>
      );
    });
  }, [filterDomain]);

  // Gentle rotation animation
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001;
      groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Central wireframe sphere */}
      <Sphere args={[2, 16, 16]}>
        <meshBasicMaterial 
          color="#00FFFF"
          wireframe
          transparent
          opacity={0.3}
          toneMapped={false}
        />
      </Sphere>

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

      {/* Connection lines between endorsed philosophers */}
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
                <line key={`${id1}-${id2}`}>
                  <bufferGeometry>
                    <bufferAttribute
                      attach="attributes-position"
                      count={2}
                      array={new Float32Array([...pos1, ...pos2])}
                      itemSize={3}
                    />
                  </bufferGeometry>
                  <lineBasicMaterial 
                    color="#00FF00"
                    transparent
                    opacity={0.4}
                    toneMapped={false}
                  />
                </line>
              );
            })
          )}
        </group>
      )}
    </group>
  );
};