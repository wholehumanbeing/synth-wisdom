import React, { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import { usePhilosophyStore } from '../store/philosophyStore';
import { philosophers } from '../data/philosophers';
import { PhilosopherNode } from './PhilosopherNode';

export const ConnectionLines: React.FC = () => {
  const { userState } = usePhilosophyStore();

  const connections = useMemo(() => {
    if (userState.endorsedPhilosophers.length < 2) return [];
    
    const lines = [];
    for (let i = 0; i < userState.endorsedPhilosophers.length; i++) {
      for (let j = i + 1; j < userState.endorsedPhilosophers.length; j++) {
        const phil1 = philosophers.find(p => p.id === userState.endorsedPhilosophers[i]);
        const phil2 = philosophers.find(p => p.id === userState.endorsedPhilosophers[j]);
        
        if (phil1 && phil2) {
          // Convert spherical to cartesian coordinates
          const getCartesian = (coords: [number, number, number]) => {
            const [r, phi, theta] = coords;
            return [
              r * Math.sin(phi) * Math.cos(theta),
              r * Math.cos(phi),
              r * Math.sin(phi) * Math.sin(theta)
            ];
          };
          
          const pos1 = getCartesian(phil1.coords);
          const pos2 = getCartesian(phil2.coords);
          
          lines.push({
            points: [pos1, pos2],
            color: phil1.domain === phil2.domain ? "#00FF88" : "#FF8800",
            key: `${phil1.id}-${phil2.id}`
          });
        }
      }
    }
    return lines;
  }, [userState.endorsedPhilosophers]);

  return (
    <>
      {connections.map((connection) => (
        <Line
          key={connection.key}
          points={connection.points}
          color={connection.color}
          lineWidth={2}
          transparent
          opacity={0.6}
        />
      ))}
    </>
  );
};