
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, DollarSign, Users, TrendingUp, TrendingDown } from 'lucide-react';
import { format } from 'date-fns';

const BatchCard = ({ batch }) => {
  const profit = batch.lucro_prejuizo || 0;
  const isProfit = profit >= 0;

  const statusColors = {
    ativo: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    finalizado: 'bg-green-500/10 text-green-600 border-green-500/20',
    cancelado: 'bg-red-500/10 text-red-600 border-red-500/20'
  };

  const statusLabels = {
    ativo: 'Ativo',
    finalizado: 'Finalizado',
    cancelado: 'Cancelado'
  };

  return (
    <Link to={`/lote/${batch.id}`}>
      <Card className="transition-all duration-200 hover:shadow-lg hover:-translate-y-1 cursor-pointer">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <CardTitle className="text-lg">
              Lote {format(new Date(batch.data), 'dd/MM/yyyy')}
            </CardTitle>
            <Badge className={statusColors[batch.status] || statusColors.ativo}>
              {statusLabels[batch.status] || 'Ativo'}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Investido</p>
                <p className="text-sm font-semibold">
                  R$ {(batch.valor_investido || 0).toFixed(2)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Contas</p>
                <p className="text-sm font-semibold">{batch.quantidade_contas || 0}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Saque</p>
                <p className="text-sm font-semibold">
                  R$ {(batch.valor_saque || 0).toFixed(2)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {isProfit ? (
                <TrendingUp className="w-4 h-4 text-green-600" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-600" />
              )}
              <div>
                <p className="text-xs text-muted-foreground">Resultado</p>
                <p className={`text-sm font-semibold ${isProfit ? 'text-green-600' : 'text-red-600'}`}>
                  R$ {profit.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default BatchCard;
