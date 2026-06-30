
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useOperations } from '@/hooks/useOperations.js';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import LoadingSpinner from '@/components/LoadingSpinner.jsx';
import { Card } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';

const HistoricoPage = () => {
  const { fetchOperations, loading } = useOperations();
  const [operations, setOperations] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await fetchOperations();
    setOperations(data);
  };

  return (
    <>
      <Helmet><title>Histórico - OpControl</title></Helmet>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          <h1 className="text-3xl font-bold mb-6 tracking-tight">Histórico de Operações</h1>
          
          {loading ? <LoadingSpinner /> : (
            <Card className="overflow-hidden border border-border shadow-sm">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead>Operação</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Resultado Final</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {operations.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={3} className="text-center py-8 text-muted-foreground">
                          Nenhuma operação encontrada no histórico.
                        </TableCell>
                      </TableRow>
                    ) : (
                      operations.map(op => (
                        <TableRow 
                          key={op.id} 
                          className="cursor-pointer hover:bg-muted transition-colors" 
                          onClick={() => navigate(`/operacao/${op.id}`)}
                        >
                          <TableCell className="font-medium">
                            {op.nome || `Operação ${op.id.slice(0, 6)}`}
                          </TableCell>
                          <TableCell>
                            <Badge variant={op.status === 'aberta' ? 'default' : 'secondary'}>
                              {op.status}
                            </Badge>
                          </TableCell>
                          <TableCell className={`text-right font-bold ${op.resultado_final >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                            R$ {(op.resultado_final || 0).toFixed(2)}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>
          )}
        </main>
        <Footer />
      </div>
    </>
  );
};

export default HistoricoPage;
