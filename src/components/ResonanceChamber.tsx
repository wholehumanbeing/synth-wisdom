import React, { useRef, useMemo, useEffect } from 'react';
import { Sphere } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { Group, BufferGeometry, BufferAttribute, Points as ThreePoints, PointsMaterial } from 'three';
import { usePhilosophyStore } from '../store/philosophyStore';
import { philosophers } from '../data/philosophers';

export const ResonanceChamber: React.FC = () => {
  const groupRef = useRef<Group>(null);
  const particlesRef = useRef<ThreePoints>(null);
  const { userState } = usePhilosophyStore();

  // Generate particle system based on philosophical conflicts/harmonies
  const particleSystem = useMemo(() => {
    const particleCount = 1000;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    // Calculate conflict regions based on endorsed philosophers
    const endorsedPhilosophers = userState.endorsedPhilosophers.map(id => 
      philosophers.find(p => p.id === id)
    ).filter(Boolean);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      
      // Create particle cloud in chamber
      const radius = Math.random() * 3 + 1;
      const phi = Math.random() * Math.PI * 2;
      const theta = Math.random() * Math.PI;
      
      positions[i3] = radius * Math.sin(theta) * Math.cos(phi);
      positions[i3 + 1] = -4 + Math.random() * 2; // Bottom chamber
      positions[i3 + 2] = radius * Math.sin(theta) * Math.sin(phi);

      // Color based on philosophical harmony
      let harmonyLevel = 0.5; // Default neutral
      
      if (endorsedPhilosophers.length > 1) {
        // Calculate ideological distance between endorsed philosophers
        // This is a simplified harmony calculation
        const domains = new Set(endorsedPhilosophers.map(p => p?.domain));
        const eras = new Set(endorsedPhilosophers.map(p => p?.era));
        
        // More diversity = more potential conflict (red particles)
        // Similar domains/eras = more harmony (green/blue particles)
        harmonyLevel = 1 - ((domains.size + eras.size) / 8);
      }

      if (harmonyLevel > 0.7) {
        // Harmony - green/cyan particles
        colors[i3] = 0;     // R
        colors[i3 + 1] = 1; // G
        colors[i3 + 2] = harmonyLevel; // B
      } else if (harmonyLevel < 0.3) {
        // Conflict - red/orange particles
        colors[i3] = 1;     // R
        colors[i3 + 1] = harmonyLevel; // G
        colors[i3 + 2] = 0; // B
      } else {
        // Neutral - white/gray particles
        colors[i3] = harmonyLevel;
        colors[i3 + 1] = harmonyLevel;
        colors[i3 + 2] = harmonyLevel;
      }

      sizes[i] = Math.random() * 0.05 + 0.02;
    }

    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new BufferAttribute(positions, 3));
    geometry.setAttribute('color', new BufferAttribute(colors, 3));
    geometry.setAttribute('size', new BufferAttribute(sizes, 1));

    return geometry;
  }, [userState.endorsedPhilosophers]);

  // Create and manage particle system imperatively
  useEffect(() => {
    if (groupRef.current && particleSystem) {
      // Create Points object imperatively
      const material = new PointsMaterial({
        size: 0.05,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        sizeAttenuation: true,
        toneMapped: false
      });
      
      const points = new ThreePoints(particleSystem, material);
      particlesRef.current = points;
      
      // Add to group
      groupRef.current.add(points);
      
      // Cleanup function
      return () => {
        if (groupRef.current && points) {
          groupRef.current.remove(points);
        }
        material.dispose();
        particleSystem.dispose();
      };
    }
  }, [particleSystem]);

  // Animate particles with swirling motion
  useFrame((state) => {
    if (particlesRef.current && groupRef.current) {
      const time = state.clock.getElapsedTime();
      
      // Rotate the entire chamber
      groupRef.current.rotation.y += 0.002;
      
      // Animate particles
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      
      for (let i = 0; i < positions.length; i += 3) {
        const x = positions[i];
        const z = positions[i + 2];
        
        // Create swirling motion
        const radius = Math.sqrt(x * x + z * z);
        const angle = Math.atan2(z, x) + time * 0.1 * (1 / (radius + 1));
        
        positions[i] = radius * Math.cos(angle);
        positions[i + 2] = radius * Math.sin(angle);
        
        // Gentle vertical oscillation
        positions[i + 1] += Math.sin(time * 2 + i * 0.01) * 0.001;
      }
      
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} position={[0, -4, 0]}>
      {/* Chamber boundary */}
      <Sphere args={[4, 16, 16]}>
        <meshBasicMaterial 
          color="#333333"
          wireframe
          transparent
          opacity={0.2}
          toneMapped={false}
        />
      </Sphere>

      {/* Inner chamber walls */}
      <Sphere args={[3.8, 32, 32]}>
        <meshBasicMaterial 
          color="#001122"
          transparent
          opacity={0.1}
          toneMapped={false}
        />
      </Sphere>

      {/* Particle system is now managed imperatively in useEffect */}

      {/* Energy rings indicating activity level */}
      {userState.endorsedPhilosophers.length > 0 && (
        <>
          {[2, 2.5, 3].map((radius, index) => (
            <mesh 
              key={index}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <ringGeometry args={[radius, radius + 0.02, 32]} />
              <meshBasicMaterial 
                color="#00FFFF"
                transparent
                opacity={0.3 - index * 0.1}
                toneMapped={false}
              />
            </mesh>
          ))}
        </>
      )}
    </group>
  );
};