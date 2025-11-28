// Tipos do Clear Mind - App de Superação de Vícios

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
  
  // Dados de progresso
  clean_since: string; // Data do último reset
  total_days_clean: number;
  longest_streak: number;
  current_streak: number;
  
  // Configurações
  daily_checkin_time?: string;
  notifications_enabled: boolean;
  
  // Plano
  subscription_plan?: 'free' | 'monthly' | 'semester' | 'annual';
  subscription_status?: 'active' | 'inactive' | 'trial';
  subscription_expires_at?: string;
}

export interface DailyCheckIn {
  id: string;
  user_id: string;
  date: string;
  mood: 'excellent' | 'good' | 'neutral' | 'struggling' | 'relapsed';
  notes?: string;
  triggers?: string[];
  strategies_used?: string[];
  created_at: string;
}

export interface Goal {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  target_days: number;
  completed: boolean;
  completed_at?: string;
  created_at: string;
}

export interface Milestone {
  id: string;
  days: number;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface CommunityPost {
  id: string;
  user_id: string;
  author_name: string;
  content: string;
  likes: number;
  comments_count: number;
  created_at: string;
  updated_at: string;
}

export interface Strategy {
  id: string;
  title: string;
  description: string;
  category: 'prevention' | 'recovery' | 'mindset' | 'lifestyle';
  difficulty: 'easy' | 'medium' | 'hard';
  scientific_basis?: string;
}

export interface EducationalContent {
  id: string;
  title: string;
  content: string;
  category: 'neuroscience' | 'psychology' | 'recovery' | 'testimonials';
  read_time: number;
  image_url?: string;
  created_at: string;
}

// Milestones predefinidos
export const MILESTONES: Milestone[] = [
  {
    id: '1',
    days: 1,
    title: 'Primeiro Dia',
    description: 'Você deu o primeiro passo! A jornada de mil milhas começa com um único passo.',
    icon: 'Footprints',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: '2',
    days: 7,
    title: 'Uma Semana Forte',
    description: 'Você completou 7 dias! Seu cérebro já está começando a se adaptar.',
    icon: 'Trophy',
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: '3',
    days: 30,
    title: 'Um Mês de Vitória',
    description: 'Incrível! 30 dias de progresso. Novos caminhos neurais estão se formando.',
    icon: 'Award',
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: '4',
    days: 90,
    title: 'Transformação Real',
    description: '90 dias! Estudos mostram que este é um marco crucial na recuperação.',
    icon: 'Sparkles',
    color: 'from-orange-500 to-red-500'
  },
  {
    id: '5',
    days: 180,
    title: 'Meio Ano de Liberdade',
    description: '180 dias! Você está construindo uma nova identidade.',
    icon: 'Crown',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    id: '6',
    days: 365,
    title: 'Um Ano Transformado',
    description: '365 dias! Você provou que a mudança é possível. Continue forte!',
    icon: 'Star',
    color: 'from-indigo-500 to-purple-500'
  }
];
