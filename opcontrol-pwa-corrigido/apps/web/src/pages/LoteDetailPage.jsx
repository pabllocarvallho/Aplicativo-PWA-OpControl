
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useOperations } from '@/hooks/useOperations.js';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import AccountCard from '@/components/AccountCard.jsx';
import AccountForm from '@/components/AccountForm.jsx';
import BatchForm from '@/components/BatchForm.jsx';
import LoadingSpinner from '@/components/LoadingSpinner.jsx';
import EmptyState from '@/components/EmptyState.jsx';
import ConfirmDialog from '@/components/ConfirmDialog.jsx';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { ArrowLeft, DollarSign, Users, TrendingUp, TrendingDown, Edit2, Plus, UserPlus } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

const LoteDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { fetchBatchById, updateBatch, fetchAccounts, createAccount, deleteAccount, loading } = useOperations();
  
  const [batch, setBatch] = useState(null);
  const [accounts, setAccounts] = useState([]);
  const [isEditBatchOpen, setIsEditBatchOpen] = useState(false);
  const [isAddAccountOpen, setIsAddAccountOpen] = useState(false);
  
  const [accountToDelete, setAccountToDelete] = useState(null);
  const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);

  useEffect(() => {
    loadBatchData();
  }, [id]);

  const loadBatchData = async () => {
    try {
      const batchData = await fetchBatchById(id);
      setBatch(batchData);
      const accountsData = await fetchAccounts(id);
      setAccounts(accountsData);
    } catch (error) {
      toast.error('Erro ao carregar dados do lote');
      navigate('/');
    }
  };

  const handleUpdateBatch = async (formData) => {
    try {
      await updateBatch(id, formData);
      toast.success('Lote atualizado com sucesso');
      setIsEditBatchOpen(false);
      loadBatchData();
    } catch (error) {
      toast.error('Erro ao atualizar lote');
    }
  };

  const handleAddAccount = async (formData) => {
    try {
      await createAccount(formData);
      toast.success('Conta adicionada com sucesso');
      setIsAddAccountOpen(false);
      loadBatchData();
    } catch (error) {
      if (error.message.includes('PIX')) {
        toast.error(error.message);
      } else {
        toast.error('Erro ao adicionar conta');
      }
    }
  };

  const confirmDeleteAccount = (accountId) => {
    setAccountToDelete(accountId);
    setIsConfirmDeleteOpen(true);
  };

  const handleDeleteAccount = async () => {
    if (!accountToDelete) return;
    try {
      await deleteAccount(accountToDelete);
      toast.success('Conta excluída com sucesso');
      setIsConfirmDeleteOpen(false);
      setAccountToDelete(null);
      loadBatchData();
    } catch (error) {
      toast.error('Erro ao excluir conta');
    }
  };

  if (loading && !batch) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex items-center justify-center">
          <LoadingSpinner message="Carregando detalhes do lote..." />
        </main>
        <Footer />
      </div>
    );
  }

  if (!batch) return null;

  const profit = batch.lucro_prejuizo || 0;
  const isProfit = profit >= 0;

  const statusColors = {
    ativo: 'bg-blue-500/10 text-blue-500 border-blue-500/20 hover:bg-blue-500/20',
    finalizado: 'bg-green-500/10 text-green-500 border-green-500/20 hover:bg-green-500/20',
    cancelado: 'bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500/20'
  };

  const statusLabels = {
    ativo: 'Ativo',
    finalizado: 'Finalizado',
    cancelado: 'Cancelado'
  };

  const AccountFormWrapper = ({ children, title }) => {
    if (isMobile) {
      return (
        <Sheet open={isAddAccountOpen} onOpenChange={setIsAddAccountOpen}>
          <SheetTrigger asChild>
            <Button className="w-full sm:w-auto gap-2">
              <Plus className="w-4 h-4" />
              Nova Conta
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[85vh] rounded-t-2xl px-4 overflow-y-auto">
            <SheetHeader className="mb-4 text-left">
              <SheetTitle>{title}</SheetTitle>
            </SheetHeader>
            {children}
          </SheetContent>
        </Sheet>
      );
    }
    return (
      <Dialog open={isAddAccountOpen} onOpenChange={setIsAddAccountOpen}>
        <DialogTrigger asChild>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Nova Conta
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
          </DialogHeader>
          {children}
        </DialogContent>
      </Dialog>
    );
  };

  return (
    <>
      <Helmet>
        <title>{`Lote ${format(new Date(batch.data), 'dd/MM/yyyy')} - OpControl`}</title>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 w-full pb-24 md:pb-12">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">Dashboard</Link>
            <span>/</span>
            <span className="text-foreground font-medium">Lote {format(new Date(batch.data), 'dd/MM/yyyy')}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold tracking-tight">
                  Visão Geral do Lote
                </h1>
                <Badge className={statusColors[batch.status] || statusColors.ativo}>
                  {statusLabels[batch.status] || 'Ativo'}
                </Badge>
              </div>
              <p className="text-muted-foreground">
                Criado em {format(new Date(batch.created), 'dd/MM/yyyy HH:mm')}
              </p>
            </div>
            
            <Dialog open={isEditBatchOpen} onOpenChange={setIsEditBatchOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="gap-2 shrink-0">
                  <Edit2 className="w-4 h-4" />
                  Editar Lote
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Editar Lote</DialogTitle>
                </DialogHeader>
                <BatchForm initialData={batch} onSubmit={handleUpdateBatch} loading={loading} />
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            <Card className="bg-card">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <DollarSign className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">Investido</p>
                </div>
                <p className="text-2xl font-bold">R$ {(batch.valor_investido || 0).toFixed(2)}</p>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">Contas</p>
                </div>
                <p className="text-2xl font-bold">{batch.quantidade_contas || accounts.length || 0}</p>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <DollarSign className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">Saque</p>
                </div>
                <p className="text-2xl font-bold">R$ {(batch.valor_saque || 0).toFixed(2)}</p>
              </CardContent>
            </Card>

            <Card className={isProfit ? 'border-green-500/30 bg-green-500/5' : 'border-red-500/30 bg-red-500/5'}>
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`p-2 rounded-lg ${isProfit ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                    {isProfit ? (
                      <TrendingUp className={`w-5 h-5 ${isProfit ? 'text-green-500' : 'text-red-500'}`} />
                    ) : (
                      <TrendingDown className="w-5 h-5 text-red-500" />
                    )}
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">Resultado</p>
                </div>
                <p className={`text-2xl font-bold ${isProfit ? 'text-green-500' : 'text-red-500'}`}>
                  R$ {Math.abs(profit).toFixed(2)}
                </p>
              </CardContent>
            </Card>
          </div>

          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold tracking-tight">
                Contas Vinculadas ({accounts.length})
              </h2>
              
              <AccountFormWrapper title="Adicionar Nova Conta">
                <AccountForm loteId={id} onSubmit={handleAddAccount} loading={loading} />
              </AccountFormWrapper>
            </div>

            {accounts.length === 0 ? (
              <EmptyState
                icon={UserPlus}
                title="Nenhuma conta adicionada"
                description="Adicione as contas utilizadas nesta bateria de operações para manter o controle."
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {accounts.map((account) => (
                  <AccountCard
                    key={account.id}
                    account={account}
                    onDelete={() => confirmDeleteAccount(account.id)}
                  />
                ))}
              </div>
            )}
          </div>

          <ConfirmDialog
            open={isConfirmDeleteOpen}
            onOpenChange={setIsConfirmDeleteOpen}
            title="Excluir Conta"
            description="Tem certeza que deseja excluir esta conta? Esta ação não pode ser desfeita."
            onConfirm={handleDeleteAccount}
            variant="destructive"
          />

        </main>

        <Footer />
      </div>
    </>
  );
};

export default LoteDetailPage;
