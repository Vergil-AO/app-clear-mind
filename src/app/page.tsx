'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Brain, 
  Shield, 
  Users, 
  Target, 
  TrendingUp, 
  CheckCircle,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar se usuário já está logado
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        router.push('/dashboard');
      } else {
        setLoading(false);
      }
    });
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Brain className="h-12 w-12 animate-pulse text-purple-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-pink-800">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Logo */}
          <div className="flex justify-center">
            <img 
              src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/28bc0155-d262-42dd-954a-a8002c0191de.jpg" 
              alt="Clear Mind Logo" 
              className="h-40 w-auto rounded-2xl shadow-2xl"
            />
          </div>

          {/* Título Principal */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold text-white">
              Clear Mind
            </h1>
            <p className="text-3xl md:text-4xl font-semibold text-purple-200">
              Saia da Pornografia Agora
            </p>
          </div>

          {/* Descrição */}
          <p className="text-xl md:text-2xl text-purple-100 max-w-2xl mx-auto">
            Transforme sua vida com um programa científico de recuperação. 
            Junte-se a milhares de homens que estão reconquistando o controle.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 bg-white text-purple-900 hover:bg-purple-100"
              onClick={() => router.push('/login')}
            >
              Começar Agora
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6 border-white text-white hover:bg-white/10"
              onClick={() => router.push('/login')}
            >
              Já tenho conta
            </Button>
          </div>

          {/* Social Proof */}
          <div className="flex items-center justify-center gap-2 text-purple-200">
            <CheckCircle className="h-5 w-5" />
            <span>Mais de 10.000 vidas transformadas</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-12">
            Por que Clear Mind funciona?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <Card className="bg-white/10 backdrop-blur border-white/20 text-white">
              <CardHeader>
                <Brain className="h-12 w-12 mb-4 text-purple-300" />
                <CardTitle>Baseado em Neurociência</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-purple-100">
                  Entenda como seu cérebro funciona e use estratégias cientificamente 
                  comprovadas para reprogramar seus padrões mentais.
                </p>
              </CardContent>
            </Card>

            {/* Feature 2 */}
            <Card className="bg-white/10 backdrop-blur border-white/20 text-white">
              <CardHeader>
                <TrendingUp className="h-12 w-12 mb-4 text-green-300" />
                <CardTitle>Acompanhamento Diário</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-purple-100">
                  Check-ins diários, rastreamento de progresso e marcos de conquista 
                  para manter você motivado e focado.
                </p>
              </CardContent>
            </Card>

            {/* Feature 3 */}
            <Card className="bg-white/10 backdrop-blur border-white/20 text-white">
              <CardHeader>
                <Users className="h-12 w-12 mb-4 text-blue-300" />
                <CardTitle>Comunidade de Apoio</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-purple-100">
                  Conecte-se com outros homens em jornadas similares. 
                  Compartilhe experiências e receba apoio quando precisar.
                </p>
              </CardContent>
            </Card>

            {/* Feature 4 */}
            <Card className="bg-white/10 backdrop-blur border-white/20 text-white">
              <CardHeader>
                <Shield className="h-12 w-12 mb-4 text-red-300" />
                <CardTitle>Bloqueador de Sites</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-purple-100">
                  Proteja-se com nosso bloqueador inteligente de sites adultos. 
                  Crie barreiras que te ajudam nos momentos difíceis.
                </p>
              </CardContent>
            </Card>

            {/* Feature 5 */}
            <Card className="bg-white/10 backdrop-blur border-white/20 text-white">
              <CardHeader>
                <Target className="h-12 w-12 mb-4 text-yellow-300" />
                <CardTitle>Metas Personalizadas</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-purple-100">
                  Defina objetivos realistas e acompanhe seu progresso. 
                  Celebre cada vitória, por menor que seja.
                </p>
              </CardContent>
            </Card>

            {/* Feature 6 */}
            <Card className="bg-white/10 backdrop-blur border-white/20 text-white">
              <CardHeader>
                <Sparkles className="h-12 w-12 mb-4 text-pink-300" />
                <CardTitle>Estratégias Práticas</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-purple-100">
                  Aprenda técnicas comprovadas para lidar com gatilhos, 
                  impulsos e momentos de fraqueza.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-white/10 backdrop-blur border-white/20">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl text-white">
                Resultados Comprovados
              </CardTitle>
              <CardDescription className="text-purple-200 text-lg">
                Dados baseados em estudos científicos sobre recuperação de vícios
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-5xl font-bold text-white mb-2">90 dias</div>
                  <p className="text-purple-200">
                    Marco crucial para mudanças neurológicas significativas
                  </p>
                </div>
                <div>
                  <div className="text-5xl font-bold text-white mb-2">65%</div>
                  <p className="text-purple-200">
                    Aumento na taxa de sucesso com accountability
                  </p>
                </div>
                <div>
                  <div className="text-5xl font-bold text-white mb-2">40%</div>
                  <p className="text-purple-200">
                    Redução de recaídas com mindfulness
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Final */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Sua transformação começa hoje
          </h2>
          <p className="text-xl text-purple-200">
            Não espere mais. Cada dia é uma oportunidade de recomeçar.
          </p>
          <Button 
            size="lg" 
            className="text-xl px-12 py-8 bg-white text-purple-900 hover:bg-purple-100"
            onClick={() => router.push('/login')}
          >
            Começar Gratuitamente
            <ArrowRight className="ml-2 h-6 w-6" />
          </Button>
          <p className="text-sm text-purple-300">
            Sem cartão de crédito necessário • Cancele quando quiser
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/20 py-8">
        <div className="container mx-auto px-4 text-center text-purple-200">
          <p>© 2024 Clear Mind. Todos os direitos reservados.</p>
          <p className="text-sm mt-2">
            Desenvolvido com 💜 para ajudar homens a reconquistarem suas vidas
          </p>
        </div>
      </footer>
    </div>
  );
}
