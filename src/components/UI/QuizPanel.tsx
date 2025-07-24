import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { usePhilosophyStore } from '../../store/philosophyStore';
import { philosophicalQuiz, QuizQuestion, QuizOption, userPhilosophicalProfile } from '../../data/quiz';
import { PhilosophicalDomain } from '../../types/philosophy';

interface QuizState {
  currentQuestion: number;
  answers: Record<string, string>;
  isComplete: boolean;
  showResults: boolean;
}

export const QuizPanel: React.FC = () => {
  const { actions } = usePhilosophyStore();
  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestion: 0,
    answers: {},
    isComplete: false,
    showResults: false
  });

  const currentQ = philosophicalQuiz[quizState.currentQuestion];
  const progress = (quizState.currentQuestion / philosophicalQuiz.length) * 100;

  const handleAnswer = (optionId: string) => {
    const newAnswers = { ...quizState.answers, [currentQ.id]: optionId };
    
    setQuizState(prev => ({
      ...prev,
      answers: newAnswers
    }));

    // Move to next question after brief delay
    setTimeout(() => {
      if (quizState.currentQuestion < philosophicalQuiz.length - 1) {
        setQuizState(prev => ({
          ...prev,
          currentQuestion: prev.currentQuestion + 1
        }));
      } else {
        // Quiz complete - calculate results
        completeQuiz(newAnswers);
      }
    }, 800);
  };

  const completeQuiz = (answers: Record<string, string>) => {
    // Calculate domain weights based on answers
    const domainTotals: Record<PhilosophicalDomain, number> = {
      Logic: 0,
      Ethics: 0,
      Politics: 0,
      Aesthetics: 0,
      Metaphysics: 0
    };

    const domainCounts: Record<PhilosophicalDomain, number> = {
      Logic: 0,
      Ethics: 0, 
      Politics: 0,
      Aesthetics: 0,
      Metaphysics: 0
    };

    // Process each answer
    Object.entries(answers).forEach(([questionId, optionId]) => {
      const question = philosophicalQuiz.find(q => q.id === questionId);
      const option = question?.options.find(o => o.id === optionId);
      
      if (question && option) {
        // Add weighted domain scores
        Object.entries(option.domainWeights).forEach(([domain, weight]) => {
          const d = domain as PhilosophicalDomain;
          domainTotals[d] += (weight || 0) * question.weight;
          domainCounts[d] += question.weight;
        });
      }
    });

    // Normalize and update domain weights
    Object.keys(domainTotals).forEach(domain => {
      const d = domain as PhilosophicalDomain;
      const normalizedWeight = domainCounts[d] > 0 
        ? Math.min(1, domainTotals[d] / domainCounts[d]) 
        : 0.2; // Default weight
      
      actions.updateDomainWeight(d, normalizedWeight);
    });

    setQuizState(prev => ({
      ...prev,
      isComplete: true,
      showResults: true
    }));
  };

  const resetQuiz = () => {
    setQuizState({
      currentQuestion: 0,
      answers: {},
      isComplete: false,
      showResults: false
    });
  };

  const getSelectedOption = (question: QuizQuestion): QuizOption | null => {
    const selectedId = quizState.answers[question.id];
    return question.options.find(opt => opt.id === selectedId) || null;
  };

  if (quizState.showResults) {
    return (
      <div className="absolute top-4 right-4 w-80 max-h-[90vh] overflow-y-auto z-10 crt-screen">
        <Card className="bg-card/80 backdrop-blur-sm neon-glow">
          <div className="p-4">
            <h2 className="text-xl font-bold text-primary mb-4" style={{ fontFamily: 'VT323' }}>
              PHILOSOPHICAL PROFILE
            </h2>
            
            <div className="space-y-3 mb-4">
              <p className="text-sm text-muted-foreground">
                Your worldview has been analyzed and integrated into your Personal Philosophy Orb.
              </p>
              
              {philosophicalQuiz.slice(0, 5).map(question => {
                const selected = getSelectedOption(question);
                return selected ? (
                  <div key={question.id} className="border-l-2 border-accent pl-3">
                    <div className="text-xs text-accent font-semibold">
                      {question.title}
                    </div>
                    <div className="text-xs text-foreground">
                      {selected.position}
                    </div>
                  </div>
                ) : null;
              })}
            </div>

            <div className="space-y-2">
              <Button 
                onClick={resetQuiz}
                className="w-full"
                variant="outline"
              >
                RETAKE QUIZ
              </Button>
              <Button 
                onClick={() => setQuizState(prev => ({ ...prev, showResults: false }))}
                className="w-full"
                variant="secondary"
              >
                CLOSE RESULTS
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  if (!quizState.isComplete) {
    return (
      <div className="absolute top-4 right-4 w-80 max-h-[90vh] overflow-y-auto z-10 crt-screen">
        <Card className="bg-card/80 backdrop-blur-sm neon-glow-cyan">
          <div className="p-4">
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-lg font-bold text-accent" style={{ fontFamily: 'VT323' }}>
                  PHILOSOPHICAL ANALYSIS
                </h2>
                <Badge variant="outline" className="text-xs">
                  {quizState.currentQuestion + 1}/{philosophicalQuiz.length}
                </Badge>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <div className="space-y-4">
              <div>
                <Badge variant="secondary" className="mb-2 text-xs">
                  {currentQ.domain.toUpperCase()}
                </Badge>
                <h3 className="text-sm font-semibold text-primary mb-2">
                  {currentQ.title}
                </h3>
                <p className="text-xs text-foreground mb-4">
                  {currentQ.question}
                </p>
              </div>

              <div className="space-y-2">
                {currentQ.options.map(option => (
                  <Button
                    key={option.id}
                    onClick={() => handleAnswer(option.id)}
                    variant="outline"
                    className="w-full text-left h-auto p-3 text-xs hover:bg-accent/20"
                  >
                    {option.text}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="absolute top-4 right-4 w-80 z-10 crt-screen">
      <Card className="bg-card/80 backdrop-blur-sm neon-glow">
        <div className="p-4">
          <h2 className="text-lg font-bold text-primary mb-3" style={{ fontFamily: 'VT323' }}>
            PHILOSOPHICAL ANALYSIS
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Discover your philosophical profile through guided reflection on fundamental questions.
          </p>
          <Button 
            onClick={() => setQuizState(prev => ({ ...prev, isComplete: false }))}
            className="w-full"
          >
            BEGIN ANALYSIS
          </Button>
        </div>
      </Card>
    </div>
  );
};