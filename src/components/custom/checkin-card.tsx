'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Smile, Meh, Frown, AlertTriangle, X } from 'lucide-react';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

interface CheckInCardProps {
  userId: string;
  onCheckInComplete?: () => void;
}

const moodOptions = [
  { value: 'excellent', label: 'Excelente', icon: Smile, color: 'text-green-500' },
  { value: 'good', label: 'Bem', icon: Smile, color: 'text-blue-500' },
  { value: 'neutral', label: 'Neutro', icon: Meh, color: 'text-gray-500' },
  { value: 'struggling', label: 'Lutando', icon: Frown, color: 'text-orange-500' },
  { value: 'relapsed', label: 'Recaída', icon: AlertTriangle, color: 'text-red-500' },
];

export function CheckInCard({ userId, onCheckInComplete }: CheckInCardProps) {
  const [mood, setMood] = useState<string>('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCheckIn = async () => {
    if (!mood) {
      toast.error('Selecione como você está se sentindo');
      return;
    }

    setLoading(true);
    try {
      const today = new Date().toISOString().split('T')[0];
      
      const { error } = await supabase
        .from('daily_checkins')
        .upsert({
          user_id: userId,
          date: today,
          mood,
          notes: notes || null,
        });

      if (error) throw error;

      // Se foi recaída, resetar streak
      if (mood === 'relapsed') {
        await supabase
          .from('user_profiles')
          .update({
            clean_since: new Date().toISOString(),
            current_streak: 0,
          })
          .eq('id', userId);
      } else {
        // Atualizar streak
        const { data: profile } = await supabase
          .from('user_profiles')
          .select('clean_since, current_streak, longest_streak')
          .eq('id', userId)
          .single();

        if (profile) {
          const cleanSince = new Date(profile.clean_since);
          const today = new Date();
          const daysDiff = Math.floor((today.getTime() - cleanSince.getTime()) / (1000 * 60 * 60 * 24));
          const newStreak = daysDiff;

          await supabase
            .from('user_profiles')
            .update({
              current_streak: newStreak,
              longest_streak: Math.max(newStreak, profile.longest_streak || 0),
              total_days_clean: newStreak,
            })
            .eq('id', userId);
        }
      }

      toast.success('Check-in realizado com sucesso!');
      setMood('');
      setNotes('');
      onCheckInComplete?.();
    } catch (error) {
      console.error('Erro ao fazer check-in:', error);
      toast.error('Erro ao fazer check-in. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Check-in Diário
        </CardTitle>
        <CardDescription>
          Como você está se sentindo hoje?
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <Label>Seu estado atual</Label>
          <RadioGroup value={mood} onValueChange={setMood}>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {moodOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <div key={option.value}>
                    <RadioGroupItem
                      value={option.value}
                      id={option.value}
                      className="peer sr-only"
                    />
                    <Label
                      htmlFor={option.value}
                      className={`flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary cursor-pointer transition-all ${
                        mood === option.value ? 'ring-2 ring-primary' : ''
                      }`}
                    >
                      <Icon className={`h-6 w-6 ${option.color}`} />
                      <span className="text-sm font-medium">{option.label}</span>
                    </Label>
                  </div>
                );
              })}
            </div>
          </RadioGroup>
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes">Notas (opcional)</Label>
          <Textarea
            id="notes"
            placeholder="Como foi seu dia? Teve algum gatilho? O que te ajudou?"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
          />
        </div>

        <Button 
          onClick={handleCheckIn} 
          disabled={loading || !mood}
          className="w-full"
          size="lg"
        >
          {loading ? 'Salvando...' : 'Fazer Check-in'}
        </Button>
      </CardContent>
    </Card>
  );
}
