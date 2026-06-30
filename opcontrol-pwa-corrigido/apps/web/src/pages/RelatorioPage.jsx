
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useOperations } from '@/hooks/useOperations.js';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import LoadingSpinner from '@/components/LoadingSpinner.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { format } from 'date-fns';

const RelatorioPage = () => {
  const { fetchOperations, loading } = useOperations();
  const [chartData, setChartData] = useState([]);
  const [totals, setTotals] = useState({ ops: 0, result: 0 });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await fetchOperations();
    
    const cData = data.slice(0, 14).reverse().map(op => ({
      name: format(new Date(op.data), 'dd/MM'),
      fullName: op.nome || `Operação ${op.id.slice(0,6)}`,
      resultado: op.resultado_final || 0
    }));
    
    setChartData(cData);
    setTotals({
      ops: data.length,
      result: data.reduce((acc, op) => acc + (op.resultado_final || 0), 0)
    });
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-popover text-popover-foreground p-3 rounded-lg border border-border shadow-lg">
          <p className="font-bold mb-1">{payload[0].payload.fullName}</p>
          <p className={payload[0].value >= 0 ? "text-green-500 font-medium" : "text-red-500 font-medium"}>
            Resultado: R$ {payload[0].value.toFixed(2)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <>
      <Helmet><title>Relatório - OpControl</title></Helmet>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          <h1 className="text-3xl font-bold mb-6 tracking-tight">Relatório Consolidado</h1>
          
          {loading ? <LoadingSpinner /> : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader><CardTitle>Total de Operações</CardTitle></CardHeader>
                  <CardContent><p className="text-3xl font-bold">{totals.ops}</p></CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle>Resultado Acumulado</CardTitle></CardHeader>
                  <CardContent>
                    <p className={`text-3xl font-bold ${totals.result >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      R$ {totals.result.toFixed(2)}
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader><CardTitle>Desempenho Recente</CardTitle></CardHeader>
                <CardContent>
                  <div className="h-[300px] w-full">
                    {chartData.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                          <XAxis dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                          <YAxis tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--muted)/0.5)' }} />
                          <Bar dataKey="resultado" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                        Sem dados para exibir
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
        <Footer />
      </div>
    </>
  );
};

export default RelatorioPage;
