
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useOperations } from '@/hooks/useOperations.js';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import OperationForm from '@/components/OperationForm.jsx';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { ArrowLeft, Sparkles } from 'lucide-react';

const NovaOperacaoPage = () => {
  const navigate = useNavigate();
  const { createOperation, generateOperationName, loading } = useOperations();

  const handleSubmit = async (formData) => {
    try {
      // Fetch the definitive name right before submitting to avoid race conditions
      const generated = await generateOperationName(formData.data);
      const finalData = { ...formData, ...generated };
      
      const op = await createOperation(finalData);
      toast.success('Operação criada com sucesso!');
      navigate(`/operacao/${op.id}`);
    } catch (error) {
      toast.error(error.message || 'Erro ao criar operação');
    }
  };

  return (
    <>
      <Helmet>
        <title>Nova Operação - OpControl</title>
        <meta name="description" content="Inicie uma nova operação diária" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 w-full">
          <Button variant="ghost" asChild className="mb-6 -ml-4 text-muted-foreground hover:text-foreground">
            <Link to="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao Dashboard
            </Link>
          </Button>

          <div className="mb-8 flex items-center gap-3">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-1">
                Nova Operação
              </h1>
              <p className="text-muted-foreground text-lg">
                Abra um novo registro para as operações de hoje
              </p>
            </div>
          </div>

          <div className="bg-card border border-border p-6 sm:p-8 rounded-2xl shadow-sm">
            <OperationForm onSubmit={handleSubmit} loading={loading} />
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default NovaOperacaoPage;
