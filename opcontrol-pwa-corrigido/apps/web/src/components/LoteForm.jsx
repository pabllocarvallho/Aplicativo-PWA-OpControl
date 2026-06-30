
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useOperations } from '@/hooks/useOperations.js';

const LoteForm = ({ onSubmit, initialData = {}, operacaoId, loading = false }) => {
  const { getNextBatchNumber } = useOperations();
  const [formData, setFormData] = useState({
    data: initialData.data ? initialData.data.split('T')[0] : new Date().toISOString().split('T')[0],
    valor_investido: initialData.valor_investido || '',
    quantidade_contas: initialData.quantidade_contas || '',
    valor_saque: initialData.valor_saque || '',
    status: initialData.status || 'ativo',
    numero: initialData.numero || ''
  });
  const [previewName, setPreviewName] = useState('Calculando...');

  useEffect(() => {
    let isMounted = true;
    
    if (initialData.id && initialData.numero) {
      setPreviewName(`Lote nº ${initialData.numero}`);
      return;
    }

    if (operacaoId) {
      setPreviewName('Calculando...');
      getNextBatchNumber(operacaoId).then(num => {
        if (isMounted) {
          setFormData(prev => ({ ...prev, numero: num }));
          setPreviewName(`Lote nº ${num}`);
        }
      }).catch(() => {
        if (isMounted) setPreviewName('Erro ao calcular número');
      });
    }

    return () => { isMounted = false; };
  }, [operacaoId, initialData.id, initialData.numero, getNextBatchNumber]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label>Nome do Lote (Automático)</Label>
        <Input 
          value={previewName} 
          disabled 
          readOnly 
          className="bg-muted text-muted-foreground font-medium"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="data">Data</Label>
          <Input
            id="data"
            type="date"
            value={formData.data}
            onChange={(e) => handleChange('data', e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select value={formData.status} onValueChange={(value) => handleChange('status', value)}>
            <SelectTrigger id="status">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ativo">Ativo</SelectItem>
              <SelectItem value="finalizado">Finalizado</SelectItem>
              <SelectItem value="cancelado">Cancelado</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="valor_investido">Valor Investido (R$)</Label>
        <Input
          id="valor_investido"
          type="number"
          step="0.01"
          value={formData.valor_investido}
          onChange={(e) => handleChange('valor_investido', e.target.value)}
          placeholder="0.00"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="quantidade_contas">Quantidade de Contas</Label>
        <Input
          id="quantidade_contas"
          type="number"
          value={formData.quantidade_contas}
          onChange={(e) => handleChange('quantidade_contas', e.target.value)}
          placeholder="0"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="valor_saque">Valor de Saque (R$)</Label>
        <Input
          id="valor_saque"
          type="number"
          step="0.01"
          value={formData.valor_saque}
          onChange={(e) => handleChange('valor_saque', e.target.value)}
          placeholder="0.00"
        />
      </div>

      <Button 
        type="submit" 
        disabled={loading || previewName === 'Calculando...' || previewName === 'Erro ao calcular número'} 
        className="w-full"
      >
        {loading ? 'Salvando...' : initialData.id ? 'Atualizar Lote' : 'Criar Lote'}
      </Button>
    </form>
  );
};

export default LoteForm;
