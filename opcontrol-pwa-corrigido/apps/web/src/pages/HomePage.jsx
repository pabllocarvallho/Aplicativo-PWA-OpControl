
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useOperations } from '@/hooks/useOperations.js';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import LoadingSpinner from '@/components/LoadingSpinner.jsx';
import EmptyState from '@/components/EmptyState.jsx';
import OperationForm from '@/components/OperationForm.jsx';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus, Activity, DollarSign } from 'lucide-react';
import { toast } from 'sonner';
import { format } from 'date-fns';

const HomePage = () => {
  const navigate = useNavigate();
  const { fetchOperations, createOperation, generateOperationName, loading } = useOperations();
  const [operations, setOperations] = useState([]);
  const [isNewOpOpen, setIsNewOpOpen] = useState(false);

  useEffect(() => {
    loadTodayOperations();
  }, []);

  const loadTodayOperations = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const data = await fetchOperations(today);
      setOperations(data);
    } catch (error) {
      toast.error('Erro ao carregar operações de hoje');
    }
  };

  const handleCreateOperation = async (formData) => {
    try {
      const generated = await generateOperationName(formData.data);
      const op = await createOperation({ ...formData, ...generated });
      toast.success('Operação criada com sucesso');
      setIsNewOpOpen(false);
      navigate(`/operacao/${op.id}`);
    } catch (error) {
      toast.error('Erro ao criar operação');
    }
  };

  const totalResult = operations.reduce((acc, op) => acc + (op.resultado_final || 0), 0);

  return (
    <>
      <Helmet>
        <title>Dashboard - OpControl</title>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 w-full pb-24 md:pb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
                Dashboard do Dia
              </h1>
              <p className="text-muted-foreground text-lg">
                {format(new Date(), 'dd/MM/yyyy')}
              </p>
            </div>
            
            <Dialog open={isNewOpOpen} onOpenChange={setIsNewOpOpen}>
              <DialogTrigger asChild>
                <Button className="hidden md:flex gap-2">
                  <Plus className="w-5 h-5" />
                  Nova Operação
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Nova Operação</DialogTitle>
                </DialogHeader>
                <OperationForm onSubmit={handleCreateOperation} loading={loading} />
              </DialogContent>
            </Dialog>
          </div>

          {loading ? (
            <LoadingSpinner message="Carregando operações..." />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-10">
                <Card className="bg-card">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Activity className="w-5 h-5 text-primary" />
                      </div>
                      <p className="text-sm font-medium text-muted-foreground">Operações Hoje</p>
                    </div>
                    <p className="text-3xl font-bold">{operations.length}</p>
                  </CardContent>
                </Card>

                <Card className="bg-card">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <DollarSign className="w-5 h-5 text-primary" />
                      </div>
                      <p className="text-sm font-medium text-muted-foreground">Resultado Parcial</p>
                    </div>
                    <p className={`text-3xl font-bold ${totalResult >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      R$ {totalResult.toFixed(2)}
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-6 tracking-tight">
                  Operações em Andamento
                </h2>
                
                {operations.length === 0 ? (
                  <EmptyState 
                    icon={Activity}
                    title="Nenhuma operação hoje"
                    description="Inicie uma nova operação para começar a registrar seus lotes, baús e bônus."
                    action={
                      <Button onClick={() => setIsNewOpOpen(true)}>Criar Operação</Button>
                    }
                  />
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {operations.map((op) => (
                      <Link key={op.id} to={`/operacao/${op.id}`}>
                        <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer border-border/50">
                          <CardHeader className="pb-3">
                            <div className="flex items-start justify-between">
                              <CardTitle className="text-lg leading-snug">
                                {op.nome || `Operação ${op.id.slice(0, 6)}`}
                              </CardTitle>
                              <Badge variant={op.status === 'aberta' ? 'default' : 'secondary'}>
                                {op.status}
                              </Badge>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Resultado</span>
                              <span className={`font-bold ${op.resultado_final >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                R$ {(op.resultado_final || 0).toFixed(2)}
                              </span>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {/* Mobile FAB */}
          <div className="fixed bottom-6 right-6 md:hidden">
            <Button onClick={() => setIsNewOpOpen(true)} size="icon" className="w-14 h-14 rounded-full shadow-lg">
              <Plus className="w-6 h-6" />
            </Button>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;
