import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { usePhilosophyStore } from '../../store/philosophyStore';
import { philosophers } from '../../data/philosophers';
import { PhilosophicalDomain } from '../../types/philosophy';

export const InfoPanel: React.FC = () => {
  const { selectedPhilosopher, filterDomain, userState, actions } = usePhilosophyStore();

  const selectedPhil = selectedPhilosopher 
    ? philosophers.find(p => p.id === selectedPhilosopher)
    : null;

  const domains: PhilosophicalDomain[] = ['Logic', 'Ethics', 'Politics', 'Aesthetics', 'Metaphysics'];

  return (
    <div className="absolute top-4 left-4 w-80 max-h-[90vh] overflow-y-auto z-10 crt-screen">
      <div className="space-y-4">
        {/* Header */}
        <Card className="bg-card/80 backdrop-blur-sm neon-glow">
          <div className="p-4">
            <h1 className="text-xl font-bold text-primary mb-2" style={{ fontFamily: 'VT323' }}>
              PHILOSOPHICAL NEXUS
            </h1>
            <p className="text-sm text-muted-foreground">
              Navigate the cosmos of human thought
            </p>
          </div>
        </Card>

        {/* Domain Filters */}
        <Card className="bg-card/80 backdrop-blur-sm neon-glow">
          <div className="p-4">
            <h3 className="text-lg font-semibold text-primary mb-3" style={{ fontFamily: 'VT323' }}>
              DOMAIN FILTER
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={filterDomain === null ? "default" : "outline"}
                size="sm"
                onClick={() => actions.setFilterDomain(null)}
                className="text-xs"
              >
                ALL
              </Button>
              {domains.map(domain => (
                <Button
                  key={domain}
                  variant={filterDomain === domain ? "default" : "outline"}
                  size="sm"
                  onClick={() => actions.setFilterDomain(filterDomain === domain ? null : domain)}
                  className="text-xs"
                >
                  {domain.toUpperCase()}
                </Button>
              ))}
            </div>
          </div>
        </Card>

        {/* Selected Philosopher Info */}
        {selectedPhil && (
          <Card className="bg-card/80 backdrop-blur-sm neon-glow-cyan">
            <div className="p-4">
              <h3 className="text-lg font-semibold text-accent mb-2" style={{ fontFamily: 'VT323' }}>
                {selectedPhil.name.toUpperCase()}
              </h3>
              
              <div className="space-y-2 mb-3">
                <div className="flex gap-2">
                  <Badge variant="outline" className="text-xs">
                    {selectedPhil.era}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {selectedPhil.domain}
                  </Badge>
                </div>
                
                <p className="text-xs text-muted-foreground">
                  {selectedPhil.birth} - {selectedPhil.death || 'Present'}
                </p>
              </div>

              <p className="text-sm text-foreground mb-3">
                {selectedPhil.description}
              </p>

              <div className="mb-3">
                <h4 className="text-sm font-semibold text-primary mb-1">Key Ideas:</h4>
                <div className="flex flex-wrap gap-1">
                  {selectedPhil.keyIdeas.map(idea => (
                    <Badge key={idea} variant="secondary" className="text-xs">
                      {idea}
                    </Badge>
                  ))}
                </div>
              </div>

              <Button
                onClick={() => {
                  if (userState.endorsedPhilosophers.includes(selectedPhil.id)) {
                    actions.unselectPhilosopher(selectedPhil.id);
                  } else {
                    actions.endorsePhilosopher(selectedPhil.id);
                  }
                }}
                className="w-full"
                variant={userState.endorsedPhilosophers.includes(selectedPhil.id) ? "destructive" : "default"}
              >
                {userState.endorsedPhilosophers.includes(selectedPhil.id) ? "REMOVE" : "ENDORSE"}
              </Button>
            </div>
          </Card>
        )}

        {/* Personal Philosophy Summary */}
        {userState.endorsedPhilosophers.length > 0 && (
          <Card className="bg-card/80 backdrop-blur-sm neon-glow-red">
            <div className="p-4">
              <h3 className="text-lg font-semibold text-destructive mb-3" style={{ fontFamily: 'VT323' }}>
                YOUR PHILOSOPHY
              </h3>
              
              <p className="text-sm text-muted-foreground mb-3">
                Endorsed Thinkers: {userState.endorsedPhilosophers.length}
              </p>

              <div className="space-y-2">
                {userState.endorsedPhilosophers.slice(0, 5).map(id => {
                  const phil = philosophers.find(p => p.id === id);
                  return phil ? (
                    <div key={id} className="text-xs text-foreground">
                      • {phil.name} ({phil.domain})
                    </div>
                  ) : null;
                })}
                {userState.endorsedPhilosophers.length > 5 && (
                  <div className="text-xs text-muted-foreground">
                    +{userState.endorsedPhilosophers.length - 5} more...
                  </div>
                )}
              </div>
            </div>
          </Card>
        )}

        {/* Instructions */}
        <Card className="bg-card/80 backdrop-blur-sm border-border/50">
          <div className="p-4">
            <h3 className="text-sm font-semibold text-primary mb-2" style={{ fontFamily: 'VT323' }}>
              CONTROLS
            </h3>
            <div className="text-xs text-muted-foreground space-y-1">
              <p>• Click nodes to endorse philosophers</p>
              <p>• Drag to rotate view</p>
              <p>• Scroll to zoom</p>
              <p>• Filter by domain to focus</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};