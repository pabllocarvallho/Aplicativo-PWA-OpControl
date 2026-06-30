
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useOperations } from '@/hooks/useOperations.js';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import BatchForm from '@/components/BatchForm.jsx';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';

const NovoLotePage = () => {
  const navigate = useNavigate();
  const { createBatch, loading } = useOperations();

  const handleSubmit = async (formData) => {
    try {
      const batch = await createBatch(formData);
      toast.success('Lote criado com sucesso');
      navigate(`/lote/${batch.id}`);
    } catch (error) {
      toast.error('Erro ao criar lote');
    }
  };

  return (
    <>
      <Helmet>
        <title>Novo Lote - OpControl</title>
        <meta name="description" content="Crie um novo lote de operações" />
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

          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
              Novo Lote
            </h1>
            <p className="text-muted-foreground text-lg">
              Registre uma nova bateria de operações
            </p>
          </div>

          <BatchForm onSubmit={handleSubmit} loading={loading} />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default NovoLotePage;
