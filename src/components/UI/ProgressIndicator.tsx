import React from 'react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { usePhilosophyStore } from '../../store/philosophyStore';
import { philosophers } from '../../data/philosophers';

export const ProgressIndicator: React.FC = () => {
  const { userState } = usePhilosophyStore();
  
  const totalPhilosophers = philosophers.length;
  const endorsedCount = userState.endorsedPhilosophers.length;
  const progressPercentage = (endorsedCount / totalPhilosophers) * 100;
  
  const getJourneyStage = () => {
    if (endorsedCount === 0) return 'INITIATE';
    if (endorsedCount < 3) return 'SEEKER';
    if (endorsedCount < 7) return 'EXPLORER';
    if (endorsedCount < 12) return 'SCHOLAR';
    return 'SAGE';
  };

  return (
    <div className="absolute top-4 right-4 z-10 crt-screen">
      <Card className="bg-card/80 backdrop-blur-sm neon-glow">
        <div className="p-4 w-64">
          <h3 className="text-sm font-semibold text-primary mb-2" style={{ fontFamily: 'VT323' }}>
            PHILOSOPHICAL JOURNEY
          </h3>
          
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Progress</span>
                <span className="text-primary">{endorsedCount}/{totalPhilosophers}</span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
            </div>
            
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Current Stage</span>
                <span className="text-primary font-semibold">{getJourneyStage()}</span>
              </div>
            </div>
            
            {endorsedCount > 1 && (
              <div>
                <div className="text-xs text-muted-foreground mb-1">Philosophical Tensions</div>
                <div className="text-xs text-accent">
                  {endorsedCount > 3 ? 'Complex worldview emerging' : 'Building foundations'}
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};