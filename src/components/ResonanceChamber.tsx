import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group } from 'three';
import { usePhilosophyStore } from '../store/philosophyStore';
import { philosophers } from '../data/philosophers';

export const ResonanceChamber: React.FC = () => {
  const groupRef = useRef<Group>(null);
  const { userState } = usePhilosophyStore();

  // Calculate philosophical tensions based on endorsed philosophers
  const tensions = useMemo(() => {
    if (userState.endorsedPhilosophers.length < 2) return [];
    
    const particles: Array<{
      position: [number, number, number];
      intensity: number;
      type: 'harmony' | 'conflict';
    }> = [];

    // Generate particles for philosophical relationships
    for (let i = 0; i < 20; i++) {
      const x = (Math.random() - 0.5) * 6;
      const y = (Math.random() - 0.5) * 6;
      const z = (Math.random() - 0.5) * 6;
      
      // Determine if this represents harmony or conflict
      const intensity = Math.random();
      const type = Math.random() > 0.7 ? 'conflict' : 'harmony';
      
      particles.push({
        position: [x, y, z],
        intensity,
        type
      });
    }

    return particles;
  }, [userState.endorsedPhilosophers]);

  // Enhanced animation with philosophical resonance effects
  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime();
      const conflictIntensity = tensions.filter(t => t.type === 'conflict').length / tensions.length;
      
      groupRef.current.rotation.y += 0.002 + (conflictIntensity * 0.001);
      groupRef.current.rotation.x = Math.sin(time * 0.3) * 0.1;
      
      // Chaotic movement for high conflict states
      if (conflictIntensity > 0.5) {
        groupRef.current.position.x = Math.sin(time * 1.2) * 0.1;
        groupRef.current.position.z = Math.cos(time * 1.5) * 0.1;
      }
    }
  });

  return (
    <group ref={groupRef} position={[0, -4, 0]}>
      {/* Chamber boundary */}
      <mesh>
        <sphereGeometry args={[4, 16, 16]} />
        <meshBasicMaterial 
          color="#333333"
          wireframe
          transparent
          opacity={0.2}
        />
      </mesh>

      {/* Inner resonance field */}
      <mesh>
        <sphereGeometry args={[3.5, 12, 12]} />
        <meshBasicMaterial 
          color="#4A90E2"
          wireframe
          transparent
          opacity={0.1}
        />
      </mesh>

      {/* Tension particles */}
      {tensions.map((tension, index) => (
        <mesh key={index} position={tension.position}>
          <sphereGeometry args={[0.05 + tension.intensity * 0.1, 6, 6]} />
          <meshBasicMaterial 
            color={tension.type === 'conflict' ? '#FF4444' : '#44FF44'}
            transparent
            opacity={0.6 + tension.intensity * 0.4}
          />
        </mesh>
      ))}

      {/* Central resonance core */}
      {userState.endorsedPhilosophers.length > 2 && (
        <mesh>
          <sphereGeometry args={[0.3, 8, 8]} />
          <meshBasicMaterial 
            color="#FFAA00"
            transparent
            opacity={0.8}
          />
        </mesh>
      )}
    </group>
  );
};