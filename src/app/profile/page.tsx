'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { UserProfile } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  User, 
  Bell, 
  CreditCard, 
  Shield,
  Save,
  Crown
} from 'lucide-react';
import { toast } from 'sonner';

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [fullName, setFullName] = useState('');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push('/login');
        return;
      }

      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) throw error;

      setProfile(data);
      setFullName(data.full_name);
      setNotificationsEnabled(data.notifications_enabled);
    } catch (error) {
      console.error('Erro ao carregar perfil:', error);
      toast.error('Erro ao carregar dados');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!profile) return;

    setSaving(true);
    try {
      const { error } = await supabase
        .from('user_profiles')
        .update({
          full_name: fullName,
          notifications_enabled: notificationsEnabled,
          updated_at: new Date().toISOString(),
        })
        .eq('id', profile.id);

      if (error) throw error;

      toast.success('Perfil atualizado com sucesso!');
      loadProfile();
    } catch (error) {
      console.error('Erro ao salvar:', error);
      toast.error('Erro ao salvar perfil');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Carregando...</p>
      </div>
    );
  }

  if (!profile) return null;

  const planNames = {
    free: 'Gratuito',
    monthly: 'Mensal',
    semester: 'Semestral',
    annual: 'Anual'
  };

  const planColors = {
    free: 'bg-gray-500',
    monthly: 'bg-blue-500',
    semester: 'bg-purple-500',
    annual: 'bg-yellow-500'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.push('/dashboard')}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold">Perfil e Configurações</h1>
              <p className="text-sm text-muted-foreground">Gerencie sua conta</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-6">
          {/* Informações Pessoais */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Informações Pessoais
              </CardTitle>
              <CardDescription>
                Atualize suas informações de perfil
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  disabled
                  className="bg-muted"
                />
                <p className="text-xs text-muted-foreground">
                  O email não pode ser alterado
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="fullName">Nome Completo</Label>
                <Input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <Button onClick={handleSave} disabled={saving}>
                <Save className="mr-2 h-4 w-4" />
                {saving ? 'Salvando...' : 'Salvar Alterações'}
              </Button>
            </CardContent>
          </Card>

          {/* Notificações */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notificações
              </CardTitle>
              <CardDescription>
                Configure suas preferências de notificação
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="notifications">Notificações Diárias</Label>
                  <p className="text-sm text-muted-foreground">
                    Receba lembretes para fazer seu check-in diário
                  </p>
                </div>
                <Switch
                  id="notifications"
                  checked={notificationsEnabled}
                  onCheckedChange={setNotificationsEnabled}
                />
              </div>
            </CardContent>
          </Card>

          {/* Plano Atual */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Plano Atual
              </CardTitle>
              <CardDescription>
                Gerencie sua assinatura
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg border bg-muted/50">
                <div className="flex items-center gap-3">
                  <Crown className={`h-8 w-8 ${profile.subscription_plan === 'free' ? 'text-gray-500' : 'text-yellow-500'}`} />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">
                        Plano {planNames[profile.subscription_plan || 'free']}
                      </span>
                      <Badge className={planColors[profile.subscription_plan || 'free']}>
                        {profile.subscription_status === 'trial' ? 'Trial' : 'Ativo'}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {profile.subscription_plan === 'free' 
                        ? 'Acesso básico às funcionalidades' 
                        : 'Acesso completo a todas as funcionalidades'}
                    </p>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <h4 className="font-semibold">Planos Disponíveis</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Plano Mensal */}
                  <Card className="border-2 hover:border-primary transition-colors">
                    <CardHeader>
                      <CardTitle className="text-lg">Mensal</CardTitle>
                      <div className="text-3xl font-bold">R$ 29,90</div>
                      <p className="text-sm text-muted-foreground">por mês</p>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full" variant="outline">
                        Assinar
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Plano Semestral */}
                  <Card className="border-2 border-purple-500 relative">
                    <Badge className="absolute -top-2 right-4 bg-purple-500">
                      Economize 20%
                    </Badge>
                    <CardHeader>
                      <CardTitle className="text-lg">Semestral</CardTitle>
                      <div className="text-3xl font-bold">R$ 143,40</div>
                      <p className="text-sm text-muted-foreground">R$ 23,90/mês</p>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full">
                        Assinar
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Plano Anual */}
                  <Card className="border-2 border-yellow-500 relative">
                    <Badge className="absolute -top-2 right-4 bg-yellow-500">
                      Melhor Valor
                    </Badge>
                    <CardHeader>
                      <CardTitle className="text-lg">Anual</CardTitle>
                      <div className="text-3xl font-bold">R$ 239,00</div>
                      <p className="text-sm text-muted-foreground">R$ 19,90/mês</p>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full">
                        Assinar
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                <p className="text-xs text-muted-foreground text-center">
                  Todos os planos incluem acesso completo a todas as funcionalidades, 
                  comunidade, conteúdo educacional e bloqueador de sites.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Privacidade */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Privacidade e Segurança
              </CardTitle>
              <CardDescription>
                Seus dados estão seguros e criptografados
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm text-muted-foreground space-y-2">
                <p>
                  ✓ Todos os seus dados são criptografados
                </p>
                <p>
                  ✓ Suas informações nunca são compartilhadas
                </p>
                <p>
                  ✓ Você pode deletar sua conta a qualquer momento
                </p>
              </div>
              
              <Separator />
              
              <Button variant="destructive" className="w-full">
                Deletar Conta
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
