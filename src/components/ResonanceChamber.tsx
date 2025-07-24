import React from 'react';
import { Sphere } from '@react-three/drei';

export const ResonanceChamber: React.FC = () => {
  return (
    <group position={[0, -4, 0]}>
      {/* Simple chamber boundary for testing */}
      <Sphere args={[4, 16, 16]}>
        <meshBasicMaterial 
          color="#333333"
          wireframe
          transparent
          opacity={0.2}
        />
      </Sphere>
    </group>
  );
};