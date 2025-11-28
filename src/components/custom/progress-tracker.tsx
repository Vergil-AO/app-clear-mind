'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Trophy, Target, Flame, Calendar, Award, Sparkles, Crown, Star } from 'lucide-react';
import { MILESTONES } from '@/lib/types';

interface ProgressTrackerProps {
  currentStreak: number;
  longestStreak: number;
  totalDaysClean: number;
  cleanSince: string;
}

export function ProgressTracker({
  currentStreak,
  longestStreak,
  totalDaysClean,
  cleanSince,
}: ProgressTrackerProps) {
  // Encontrar próximo milestone
  const nextMilestone = MILESTONES.find(m => m.days > currentStreak) || MILESTONES[MILESTONES.length - 1];
  const previousMilestone = [...MILESTONES].reverse().find(m => m.days <= currentStreak);
  
  const progressToNext = previousMilestone 
    ? ((currentStreak - previousMilestone.days) / (nextMilestone.days - previousMilestone.days)) * 100
    : (currentStreak / nextMilestone.days) * 100;

  const daysUntilNext = nextMilestone.days - currentStreak;

  // Ícones dos milestones
  const milestoneIcons: Record<string, any> = {
    'Footprints': Target,
    'Trophy': Trophy,
    'Award': Award,
    'Sparkles': Sparkles,
    'Crown': Crown,
    'Star': Star,
  };

  const NextIcon = milestoneIcons[nextMilestone.icon] || Target;

  return (
    <div className="space-y-4">
      {/* Card Principal de Progresso */}
      <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-orange-500" />
            Seu Progresso
          </CardTitle>
          <CardDescription>
            Continue forte! Cada dia é uma vitória.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Streak Atual */}
          <div className="text-center space-y-2">
            <div className="text-6xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {currentStreak}
            </div>
            <div className="text-sm text-muted-foreground">
              {currentStreak === 1 ? 'dia limpo' : 'dias limpos'}
            </div>
          </div>

          {/* Estatísticas */}
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 rounded-lg bg-background/50">
              <Trophy className="h-5 w-5 mx-auto mb-2 text-yellow-500" />
              <div className="text-2xl font-bold">{longestStreak}</div>
              <div className="text-xs text-muted-foreground">Melhor Sequência</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-background/50">
              <Calendar className="h-5 w-5 mx-auto mb-2 text-blue-500" />
              <div className="text-2xl font-bold">{totalDaysClean}</div>
              <div className="text-xs text-muted-foreground">Total de Dias</div>
            </div>
          </div>

          {/* Próximo Milestone */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <NextIcon className="h-4 w-4 text-purple-500" />
                <span className="text-sm font-medium">Próximo Marco</span>
              </div>
              <Badge variant="secondary">
                {daysUntilNext} {daysUntilNext === 1 ? 'dia' : 'dias'}
              </Badge>
            </div>
            <div className="space-y-2">
              <Progress value={Math.min(progressToNext, 100)} className="h-2" />
              <div className="text-sm text-muted-foreground">
                {nextMilestone.title} - {nextMilestone.days} dias
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Milestones Conquistados */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-yellow-500" />
            Marcos Conquistados
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {MILESTONES.map((milestone) => {
              const Icon = milestoneIcons[milestone.icon] || Target;
              const achieved = currentStreak >= milestone.days;
              
              return (
                <div
                  key={milestone.id}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    achieved
                      ? 'border-purple-500 bg-gradient-to-br ' + milestone.color + ' bg-opacity-10'
                      : 'border-muted bg-muted/30 opacity-50'
                  }`}
                >
                  <div className="flex flex-col items-center gap-2 text-center">
                    <Icon className={`h-6 w-6 ${achieved ? 'text-purple-500' : 'text-muted-foreground'}`} />
                    <div className="text-sm font-medium">{milestone.days} dias</div>
                    <div className="text-xs text-muted-foreground">{milestone.title}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
