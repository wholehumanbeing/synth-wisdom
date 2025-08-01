import React, { useRef, useMemo } from 'react';
import { Sphere, Ring } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';
import { PhilosopherNode } from './PhilosopherNode';
import { ConnectionLines } from './ConnectionLines';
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

  // Create domain radial slices
  const domainSlices = useMemo(() => {
    const domains: PhilosophicalDomain[] = ['Logic', 'Ethics', 'Politics', 'Aesthetics', 'Metaphysics'];
    const sliceAngle = (Math.PI * 2) / domains.length;
    
    return domains.map((domain, index) => {
      const isActive = filterDomain === domain || !filterDomain;
      const color = domainColors[domain];
      const startAngle = index * sliceAngle;
      const endAngle = (index + 1) * sliceAngle;
      
      // Create slice geometry
      const vertices = [];
      const indices = [];
      const segments = 32;
      const radius = 3.5;
      
      // Center vertex
      vertices.push(0, 0, 0);
      
      // Outer edge vertices
      for (let i = 0; i <= segments; i++) {
        const angle = startAngle + (endAngle - startAngle) * (i / segments);
        vertices.push(
          Math.cos(angle) * radius,
          0,
          Math.sin(angle) * radius
        );
      }
      
      // Create triangles
      for (let i = 0; i < segments; i++) {
        indices.push(0, i + 1, i + 2);
      }
      
      return (
        <mesh key={domain}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              array={new Float32Array(vertices)}
              count={vertices.length / 3}
              itemSize={3}
            />
            <bufferAttribute
              attach="index"
              array={new Uint16Array(indices)}
              count={indices.length}
              itemSize={1}
            />
          </bufferGeometry>
          <meshBasicMaterial 
            color={color}
            transparent
            opacity={isActive ? 0.15 : 0.05}
            side={2} // DoubleSide
          />
        </mesh>
      );
    });
  }, [filterDomain]);

  // Create domain slice rings for borders
  const domainRings = useMemo(() => {
    const domains: PhilosophicalDomain[] = ['Logic', 'Ethics', 'Politics', 'Aesthetics', 'Metaphysics'];
    return domains.map((domain, index) => {
      const radius = 2.5 + index * 0.15;
      const isActive = filterDomain === domain || !filterDomain;
      const color = domainColors[domain];
      
      return (
        <mesh
          key={domain}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[radius, radius + 0.03, 32]} />
          <meshBasicMaterial 
            color={color}
            transparent
            opacity={isActive ? 0.4 : 0.1}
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

      {/* Domain slices */}
      {domainSlices}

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
      <ConnectionLines />
    </group>
  );
};