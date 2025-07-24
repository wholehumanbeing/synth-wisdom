import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { usePhilosophyStore } from '../../store/philosophyStore';

export const LayerControls: React.FC = () => {
  const { activeLayer, actions } = usePhilosophyStore();

  const layers = [
    { id: 'historical' as const, name: 'HISTORICAL', desc: 'The universe of philosophical thought' },
    { id: 'personal' as const, name: 'PERSONAL', desc: 'Your unique philosophical constellation' },
    { id: 'resonance' as const, name: 'RESONANCE', desc: 'Tensions and harmonies in your worldview' }
  ];

  return (
    <div className="absolute bottom-4 left-4 z-10 crt-screen">
      <Card className="bg-card/80 backdrop-blur-sm neon-glow">
        <div className="p-4">
          <h3 className="text-lg font-semibold text-primary mb-3" style={{ fontFamily: 'VT323' }}>
            LAYER SYSTEM
          </h3>
          <div className="space-y-2">
            {layers.map(layer => (
              <Button
                key={layer.id}
                variant={activeLayer === layer.id ? "default" : "outline"}
                size="sm"
                onClick={() => actions.setActiveLayer(layer.id)}
                className="w-full text-left justify-start text-xs"
              >
                <div>
                  <div className="font-semibold">{layer.name}</div>
                  <div className="text-xs opacity-70">{layer.desc}</div>
                </div>
              </Button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};