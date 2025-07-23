import React, { useRef, useMemo } from 'react';
import { Sphere, Cylinder } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';
import { usePhilosophyStore } from '../store/philosophyStore';
import { philosophers, domainColors } from '../data/philosophers';
import { PhilosophicalDomain } from '../types/philosophy';

export const PersonalOrb: React.FC = () => {
  const groupRef = useRef<Group>(null);
  const { userState } = usePhilosophyStore();

  // Calculate domain distribution based on endorsed philosophers
  const domainDistribution = useMemo(() => {
    const distribution: Record<PhilosophicalDomain, number> = {
      Logic: 0,
      Ethics: 0,
      Politics: 0,
      Aesthetics: 0,
      Metaphysics: 0
    };

    userState.endorsedPhilosophers.forEach(id => {
      const philosopher = philosophers.find(p => p.id === id);
      if (philosopher) {
        distribution[philosopher.domain] += 1;
      }
    });

    // Normalize to get percentages
    const total = Object.values(distribution).reduce((sum, val) => sum + val, 0);
    if (total > 0) {
      Object.keys(distribution).forEach(domain => {
        distribution[domain as PhilosophicalDomain] = 
          distribution[domain as PhilosophicalDomain] / total;
      });
    }

    return distribution;
  }, [userState.endorsedPhilosophers]);

  // Create visual slices based on domain weights
  const domainSlices = useMemo(() => {
    const domains: PhilosophicalDomain[] = ['Logic', 'Ethics', 'Politics', 'Aesthetics', 'Metaphysics'];
    let currentAngle = 0;

    return domains.map((domain) => {
      const weight = domainDistribution[domain];
      const sliceAngle = weight * Math.PI * 2;
      const radius = 0.8;
      const height = weight * 2 + 0.2; // Height based on domain weight
      
      const color = domainColors[domain];
      const position: [number, number, number] = [
        Math.cos(currentAngle + sliceAngle / 2) * (radius + height / 4),
        0,
        Math.sin(currentAngle + sliceAngle / 2) * (radius + height / 4)
      ];

      currentAngle += sliceAngle;

      return weight > 0 ? (
        <group key={domain} position={position}>
          <Cylinder
            args={[0.15, 0.1, height, 8]}
            rotation={[0, currentAngle, 0]}
          >
            <meshBasicMaterial 
              color={color}
              transparent
              opacity={0.8}
              toneMapped={false}
            />
          </Cylinder>
          
          {/* Wireframe overlay */}
          <Cylinder
            args={[0.16, 0.11, height + 0.1, 8]}
            rotation={[0, currentAngle, 0]}
          >
            <meshBasicMaterial 
              color={color}
              wireframe
              transparent
              opacity={0.4}
              toneMapped={false}
            />
          </Cylinder>
        </group>
      ) : null;
    });
  }, [domainDistribution]);

  // Rotation animation - faster when more philosophers are endorsed
  useFrame((state) => {
    if (groupRef.current) {
      const speed = Math.max(0.005, userState.endorsedPhilosophers.length * 0.002);
      groupRef.current.rotation.y += speed;
      
      // Gentle vertical bobbing
      groupRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.8) * 0.1;
    }
  });

  // Don't render if no philosophers are endorsed
  if (userState.endorsedPhilosophers.length === 0) {
    return (
      <group position={[0, 4, 0]}>
        <Sphere args={[0.3, 16, 16]}>
          <meshBasicMaterial 
            color="#333333"
            wireframe
            transparent
            opacity={0.3}
            toneMapped={false}
          />
        </Sphere>
      </group>
    );
  }

  return (
    <group ref={groupRef} position={[0, 4, 0]}>
      {/* Central core sphere */}
      <Sphere args={[0.5, 16, 16]}>
        <meshBasicMaterial 
          color="#00FF00"
          transparent
          opacity={0.3}
          toneMapped={false}
        />
      </Sphere>

      {/* Outer wireframe */}
      <Sphere args={[1.2, 8, 8]}>
        <meshBasicMaterial 
          color="#00FF00"
          wireframe
          transparent
          opacity={0.2}
          toneMapped={false}
        />
      </Sphere>

      {/* Domain slices */}
      {domainSlices}

      {/* Energy pulses for highly weighted domains */}
      {Object.entries(domainDistribution).map(([domain, weight]) => {
        if (weight < 0.3) return null;
        
        return (
          <Sphere 
            key={`pulse-${domain}`}
            args={[1.5 + weight, 16, 16]}
          >
            <meshBasicMaterial 
              color={domainColors[domain as PhilosophicalDomain]}
              wireframe
              transparent
              opacity={weight * 0.2}
              toneMapped={false}
            />
          </Sphere>
        );
      })}
    </group>
  );
};