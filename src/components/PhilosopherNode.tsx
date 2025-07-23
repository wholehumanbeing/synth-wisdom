import React, { useRef, useState } from 'react';
import { Sphere, Text } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';
import { Philosopher } from '../types/philosophy';
import { domainColors } from '../data/philosophers';
import { usePhilosophyStore } from '../store/philosophyStore';

interface PhilosopherNodeProps {
  philosopher: Philosopher;
  position: [number, number, number];
  isEndorsed?: boolean;
  isSelected?: boolean;
  isFiltered?: boolean;
}

export const PhilosopherNode: React.FC<PhilosopherNodeProps> = ({
  philosopher,
  position,
  isEndorsed = false,
  isSelected = false,
  isFiltered = false
}) => {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const { actions } = usePhilosophyStore();

  // Animate the node with gentle pulsing
  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      const baseScale = isEndorsed ? 1.3 : (isSelected ? 1.2 : 1);
      const pulse = isEndorsed ? 1 + Math.sin(time * 2) * 0.1 : 1;
      meshRef.current.scale.setScalar(baseScale * pulse * (hovered ? 1.15 : 1));
      
      // Gentle rotation for endorsed philosophers
      if (isEndorsed) {
        meshRef.current.rotation.y += 0.01;
      }
    }
  });

  const handleClick = () => {
    actions.selectPhilosopher(philosopher.id);
    if (!isEndorsed) {
      actions.endorsePhilosopher(philosopher.id);
    }
  };

  const nodeColor = domainColors[philosopher.domain];
  const opacity = isFiltered ? 0.3 : (isEndorsed ? 1 : 0.8);

  return (
    <group position={position}>
      <Sphere 
        ref={meshRef}
        args={[0.15, 16, 16]}
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshBasicMaterial 
          color={nodeColor} 
          transparent 
          opacity={opacity}
          toneMapped={false}
        />
      </Sphere>

      {/* Wireframe overlay for cyberpunk aesthetic */}
      <Sphere args={[0.16, 8, 8]}>
        <meshBasicMaterial 
          color={nodeColor}
          wireframe
          transparent
          opacity={0.6}
          toneMapped={false}
        />
      </Sphere>

      {/* Name label that appears on hover */}
      {hovered && (
        <Text
          position={[0, 0.4, 0]}
          fontSize={0.12}
          color="#00FF00"
          anchorX="center"
          anchorY="middle"
          font="/fonts/VT323-Regular.ttf"
        >
          {philosopher.name}
        </Text>
      )}

      {/* Endorsed indicator */}
      {isEndorsed && (
        <Sphere args={[0.2, 16, 16]}>
          <meshBasicMaterial 
            color="#00FF00"
            wireframe
            transparent
            opacity={0.3}
            toneMapped={false}
          />
        </Sphere>
      )}
    </group>
  );
};