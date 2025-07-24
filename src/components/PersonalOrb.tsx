import React, { useRef, useMemo } from 'react';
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
          <mesh rotation={[0, currentAngle, 0]}>
            <cylinderGeometry args={[0.15, 0.1, height, 8]} />
            <meshBasicMaterial 
              color={color}
              transparent
              opacity={0.8}
            />
          </mesh>
          
          {/* Wireframe overlay */}
          <mesh rotation={[0, currentAngle, 0]}>
            <cylinderGeometry args={[0.16, 0.11, height + 0.1, 8]} />
            <meshBasicMaterial 
              color={color}
              wireframe
              transparent
              opacity={0.4}
            />
          </mesh>
        </group>
      ) : null;
    });
  }, [domainDistribution]);

  // Enhanced animation with dynamic effects
  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime();
      const speed = 0.5 + (userState.endorsedPhilosophers.length * 0.1);
      
      groupRef.current.rotation.y += 0.01 * speed;
      groupRef.current.rotation.x = Math.sin(time * 0.3) * 0.1;
      
      // Dynamic bobbing and pulsing
      groupRef.current.position.y = 4 + Math.sin(time * 0.8) * 0.2;
      
      // Pulse effect based on philosophical complexity
      const pulse = 1 + Math.sin(time * 2) * 0.05 * (userState.endorsedPhilosophers.length / 10);
      groupRef.current.scale.setScalar(pulse);
    }
  });

  // Don't render if no philosophers are endorsed
  if (userState.endorsedPhilosophers.length === 0) {
    return (
      <group position={[0, 4, 0]}>
        <mesh>
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshBasicMaterial 
            color="#333333"
            wireframe
            transparent
            opacity={0.3}
          />
        </mesh>
      </group>
    );
  }

  return (
    <group ref={groupRef} position={[0, 4, 0]}>
      {/* Central core sphere */}
      <mesh>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshBasicMaterial 
          color="#00FF00"
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Outer wireframe */}
      <mesh>
        <sphereGeometry args={[1.2, 8, 8]} />
        <meshBasicMaterial 
          color="#00FF00"
          wireframe
          transparent
          opacity={0.2}
        />
      </mesh>

      {/* Domain slices */}
      {domainSlices}

      {/* Energy pulses for highly weighted domains */}
      {Object.entries(domainDistribution).map(([domain, weight]) => {
        if (weight < 0.3) return null;
        
        return (
          <mesh key={`pulse-${domain}`}>
            <sphereGeometry args={[1.5 + weight, 16, 16]} />
            <meshBasicMaterial 
              color={domainColors[domain as PhilosophicalDomain]}
              wireframe
              transparent
              opacity={weight * 0.2}
            />
          </mesh>
        );
      })}
    </group>
  );
};