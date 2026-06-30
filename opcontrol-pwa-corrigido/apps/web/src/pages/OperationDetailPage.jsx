
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useOperations } from '@/hooks/useOperations.js';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import LoadingSpinner from '@/components/LoadingSpinner.jsx';
import LoteForm from '@/components/LoteForm.jsx';
import BauForm from '@/components/BauForm.jsx';
import BonusForm from '@/components/BonusForm.jsx';
import ContasForm from '@/components/ContasForm.jsx';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';

const OperationDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { fetchOperationDetails, updateOperation, createLote, deleteRecord, createBau, createBonus, createConta, loading } = useOperations();
  
  const [data, setData] = useState(null);
  const [isLoteOpen, setIsLoteOpen] = useState(false);
  const [isBauOpen, setIsBauOpen] = useState(false);
  const [isBonusOpen, setIsBonusOpen] = useState(false);
  const [isContaOpen, setIsContaOpen] = useState(false);

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      const details = await fetchOperationDetails(id);
      setData(details);
      
      const somaLotes = details.lotes.reduce((acc, l) => acc + (l.lucro_prejuizo || 0), 0);
      const somaBaus = details.baus.reduce((acc, b) => acc + (b.valor_total || 0), 0);
      const somaBonus = details.bonus.reduce((acc, b) => acc + (b.valor_total || 0), 0);
      const resultadoFinal = somaLotes + somaBaus + somaBonus;

      if (details.operacao.resultado_final !== resultadoFinal) {
        await updateOperation(id, { resultado_final: resultadoFinal });
        setData(prev => ({ ...prev, operacao: { ...prev.operacao, resultado_final: resultadoFinal } }));
      }
    } catch (error) {
      toast.error('Erro ao carregar operação');
      navigate('/');
    }
  };

  const handleCloseOperation = async () => {
    try {
      await updateOperation(id, { status: 'fechada' });
      toast.success('Operação fechada');
      loadData();
    } catch (error) {
      toast.error('Erro ao fechar operação');
    }
  };

  const handleAddLote = async (formData) => {
    try {
      await createLote({ ...formData, operacao_id: id });
      toast.success('Lote adicionado');
      setIsLoteOpen(false);
      loadData();
    } catch (error) {
      toast.error('Erro ao adicionar lote');
    }
  };

  const handleAddBau = async (formData) => {
    try {
      await createBau({ ...formData, operacao_id: id });
      toast.success('Baú adicionado');
      setIsBauOpen(false);
      loadData();
    } catch (error) {
      toast.error('Erro ao adicionar baú');
    }
  };

  const handleAddBonus = async (formData) => {
    try {
      await createBonus({ ...formData, operacao_id: id });
      toast.success('Bônus adicionado');
      setIsBonusOpen(false);
      loadData();
    } catch (error) {
      toast.error('Erro ao adicionar bônus');
    }
  };

  const handleAddConta = async (formData) => {
    try {
      await createConta({ ...formData, operacao_id: id });
      toast.success('Conta adicionada');
      setIsContaOpen(false);
      loadData();
    } catch (error) {
      toast.error(error.message || 'Erro ao adicionar conta');
    }
  };

  const handleDelete = async (collection, recordId) => {
    if (!window.confirm('Tem certeza que deseja excluir?')) return;
    try {
      await deleteRecord(collection, recordId);
      toast.success('Excluído com sucesso');
      loadData();
    } catch (error) {
      toast.error('Erro ao excluir');
    }
  };

  if (!data) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <LoadingSpinner message="Carregando detalhes..." />
        </main>
      </div>
    );
  }

  const { operacao, lotes, baus, bonus, contas } = data;
  const operationName = operacao.nome || `Operação ${operacao.id.slice(0,6)}`;
  
  const somaLotes = lotes.reduce((acc, l) => acc + (l.lucro_prejuizo || 0), 0);
  const somaBaus = baus.reduce((acc, b) => acc + (b.valor_total || 0), 0);
  const somaBonus = bonus.reduce((acc, b) => acc + (b.valor_total || 0), 0);

  return (
    <>
      <Helmet>
        <title>{operationName} - OpControl</title>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          <Button variant="ghost" asChild className="mb-6 -ml-4 text-muted-foreground">
            <Link to="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao Dashboard
            </Link>
          </Button>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold tracking-tight">{operationName}</h1>
                <Badge variant={operacao.status === 'aberta' ? 'default' : 'secondary'}>
                  {operacao.status}
                </Badge>
              </div>
              <p className="text-muted-foreground text-lg">
                Resultado Final: <span className={`font-bold ${operacao.resultado_final >= 0 ? 'text-green-500' : 'text-red-500'}`}>R$ {operacao.resultado_final.toFixed(2)}</span>
              </p>
            </div>
            
            {operacao.status === 'aberta' && (
              <Button variant="outline" onClick={handleCloseOperation}>
                Fechar Operação
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader className="flex flex-row items-start justify-between pb-4">
                  <div>
                    <CardTitle>Lotes</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">Total de lotes: {lotes.length}</p>
                  </div>
                  <Dialog open={isLoteOpen} onOpenChange={setIsLoteOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="secondary"><Plus className="w-4 h-4 mr-1"/> Novo Lote</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader><DialogTitle>Novo Lote</DialogTitle></DialogHeader>
                      <LoteForm operacaoId={id} onSubmit={handleAddLote} loading={loading} />
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent>
                  <div className="mb-6 p-4 bg-primary/5 rounded-xl border border-primary/10 flex justify-between items-center">
                    <span className="text-sm font-medium text-primary">Resultado Parcial (Lotes)</span>
                    <span className={`text-lg font-bold ${somaLotes >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      R$ {somaLotes.toFixed(2)}
                    </span>
                  </div>

                  {lotes.length === 0 ? <p className="text-muted-foreground text-sm text-center py-4">Nenhum lote registrado.</p> : (
                    <div className="space-y-4">
                      {lotes.map(lote => (
                        <div key={lote.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-card rounded-xl border border-border shadow-sm gap-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <p className="font-semibold text-base">Lote nº {lote.numero || lote.id.slice(0,6)}</p>
                              <Badge variant="outline" className="text-[10px] h-5">{lote.status}</Badge>
                            </div>
                            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                              <span>Inv: R$ {lote.valor_investido || 0}</span>
                              <span>Saque: R$ {lote.valor_saque || 0}</span>
                              <span>Contas: {lote.quantidade_contas || 0}</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-border">
                            <div className="text-right">
                              <p className="text-xs text-muted-foreground mb-0.5">Lucro/Prejuízo</p>
                              <span className={`font-bold text-base ${lote.lucro_prejuizo >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                R$ {lote.lucro_prejuizo.toFixed(2)}
                              </span>
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => handleDelete('lotes', lote.id)} className="text-destructive hover:bg-destructive/10 h-9 w-9 shrink-0">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Contas PIX ({contas.length})</CardTitle>
                  <Dialog open={isContaOpen} onOpenChange={setIsContaOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="secondary" disabled={lotes.length === 0}>
                        <Plus className="w-4 h-4 mr-1"/> Add Conta
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader><DialogTitle>Nova Conta</DialogTitle></DialogHeader>
                      <ContasForm lotes={lotes} onSubmit={handleAddConta} loading={loading} />
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent>
                  {contas.length === 0 ? <p className="text-muted-foreground text-sm">Nenhuma conta registrada.</p> : (
                    <div className="space-y-3">
                      {contas.map(conta => {
                        const loteRelacionado = lotes.find(l => l.id === conta.lote_id);
                        const loteNome = loteRelacionado ? `Lote nº ${loteRelacionado.numero}` : `Lote ${conta.lote_id.slice(0,6)}`;
                        
                        return (
                          <div key={conta.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg border border-border/50">
                            <div>
                              <p className="font-medium text-sm">{conta.chave_pix}</p>
                              <p className="text-xs text-muted-foreground">{conta.site_utilizado} ({loteNome})</p>
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => handleDelete('contas', conta.id)} className="text-destructive h-8 w-8">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Baús (R$ {somaBaus.toFixed(2)})</CardTitle>
                  <Dialog open={isBauOpen} onOpenChange={setIsBauOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="secondary"><Plus className="w-4 h-4 mr-1"/> Add</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader><DialogTitle>Novo Baú</DialogTitle></DialogHeader>
                      <BauForm onSubmit={handleAddBau} loading={loading} />
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent>
                  {baus.length === 0 ? <p className="text-muted-foreground text-sm">Nenhum baú.</p> : (
                    <div className="space-y-2">
                      {baus.map(bau => (
                        <div key={bau.id} className="flex justify-between items-center text-sm p-2 bg-muted/30 rounded">
                          <span>{bau.quantidade}x Baús</span>
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-green-500">R$ {bau.valor_total.toFixed(2)}</span>
                            <Button variant="ghost" size="icon" onClick={() => handleDelete('baus', bau.id)} className="h-6 w-6 text-destructive"><Trash2 className="w-3 h-3"/></Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Bônus (R$ {somaBonus.toFixed(2)})</CardTitle>
                  <Dialog open={isBonusOpen} onOpenChange={setIsBonusOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="secondary"><Plus className="w-4 h-4 mr-1"/> Add</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader><DialogTitle>Novo Bônus</DialogTitle></DialogHeader>
                      <BonusForm onSubmit={handleAddBonus} loading={loading} />
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent>
                  {bonus.length === 0 ? <p className="text-muted-foreground text-sm">Nenhum bônus.</p> : (
                    <div className="space-y-2">
                      {bonus.map(b => (
                        <div key={b.id} className="flex justify-between items-center text-sm p-2 bg-muted/30 rounded">
                          <span>Bônus</span>
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-green-500">R$ {b.valor_total.toFixed(2)}</span>
                            <Button variant="ghost" size="icon" onClick={() => handleDelete('bonus', b.id)} className="h-6 w-6 text-destructive"><Trash2 className="w-3 h-3"/></Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default OperationDetailPage;
