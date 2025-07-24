import React from 'react';
import { Scene } from '../components/Scene';
import { InfoPanel } from '../components/UI/InfoPanel';
import { QuizPanel } from '../components/UI/QuizPanel';
import { LayerControls } from '../components/UI/LayerControls';
import { ProgressIndicator } from '../components/UI/ProgressIndicator';

const Index = () => {
  return (
    <div className="h-screen w-full relative overflow-hidden crt-screen grid-overlay">
      {/* Main 3D Scene */}
      <Scene />
      
      {/* UI Overlay */}
      <InfoPanel />
      <QuizPanel />
      <LayerControls />
      <ProgressIndicator />
      
      {/* Bottom Status Bar */}
      <div className="absolute bottom-4 right-4 z-10">
        <div className="bg-card/80 backdrop-blur-sm border border-border rounded px-3 py-1 neon-glow">
          <span className="text-xs text-primary font-mono">
            NEXUS v1.0 // CASSETTE-FUTURISM MODE
          </span>
        </div>
      </div>
    </div>
  );
};

export default Index;
