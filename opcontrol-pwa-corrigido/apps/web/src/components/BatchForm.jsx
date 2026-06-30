
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const BatchForm = ({ onSubmit, initialData = {}, loading = false }) => {
  const [formData, setFormData] = useState({
    data: initialData.data || new Date().toISOString().split('T')[0],
    valor_investido: initialData.valor_investido || '',
    quantidade_contas: initialData.quantidade_contas || '',
    valor_saque: initialData.valor_saque || '',
    status: initialData.status || 'ativo'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{initialData.id ? 'Editar Lote' : 'Novo Lote'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="data">Data</Label>
            <Input
              id="data"
              type="date"
              value={formData.data}
              onChange={(e) => handleChange('data', e.target.value)}
              required
              className="text-foreground"
            />
          </div>

          <div>
            <Label htmlFor="valor_investido">Valor Investido (R$)</Label>
            <Input
              id="valor_investido"
              type="number"
              step="0.01"
              value={formData.valor_investido}
              onChange={(e) => handleChange('valor_investido', e.target.value)}
              placeholder="0.00"
              className="text-foreground"
            />
          </div>

          <div>
            <Label htmlFor="quantidade_contas">Quantidade de Contas</Label>
            <Input
              id="quantidade_contas"
              type="number"
              value={formData.quantidade_contas}
              onChange={(e) => handleChange('quantidade_contas', e.target.value)}
              placeholder="0"
              className="text-foreground"
            />
          </div>

          <div>
            <Label htmlFor="valor_saque">Valor de Saque (R$)</Label>
            <Input
              id="valor_saque"
              type="number"
              step="0.01"
              value={formData.valor_saque}
              onChange={(e) => handleChange('valor_saque', e.target.value)}
              placeholder="0.00"
              className="text-foreground"
            />
          </div>

          <div>
            <Label htmlFor="status">Status</Label>
            <Select value={formData.status} onValueChange={(value) => handleChange('status', value)}>
              <SelectTrigger id="status" className="text-foreground">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ativo">Ativo</SelectItem>
                <SelectItem value="finalizado">Finalizado</SelectItem>
                <SelectItem value="cancelado">Cancelado</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button type="submit" disabled={loading} className="w-full transition-all duration-200 active:scale-[0.98]">
            {loading ? 'Salvando...' : initialData.id ? 'Atualizar Lote' : 'Criar Lote'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default BatchForm;
