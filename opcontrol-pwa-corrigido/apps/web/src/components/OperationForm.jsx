
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useOperations } from '@/hooks/useOperations.js';

const OperationForm = ({ onSubmit, initialData = {}, loading = false }) => {
  const { generateOperationName } = useOperations();
  const [formData, setFormData] = useState({
    data: initialData.data ? initialData.data.split('T')[0] : new Date().toISOString().split('T')[0],
    status: initialData.status || 'aberta'
  });
  const [previewName, setPreviewName] = useState('Calculando...');

  useEffect(() => {
    let isMounted = true;
    
    if (initialData.id && initialData.nome) {
      setPreviewName(initialData.nome);
      return;
    }

    if (formData.data) {
      setPreviewName('Calculando...');
      generateOperationName(formData.data).then(res => {
        if (isMounted) setPreviewName(res.nome);
      }).catch(() => {
        if (isMounted) setPreviewName('Erro ao calcular nome');
      });
    }

    return () => { isMounted = false; };
  }, [formData.data, initialData.id, initialData.nome, generateOperationName]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="data">Data da Operação</Label>
        <Input
          id="data"
          type="date"
          value={formData.data}
          onChange={(e) => setFormData({ ...formData, data: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label>Nome da Operação (Automático)</Label>
        <Input 
          value={previewName} 
          disabled 
          readOnly 
          className="bg-muted text-muted-foreground font-medium"
        />
        <p className="text-xs text-muted-foreground">O nome é gerado automaticamente com base na data e sequência do dia.</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <Select value={formData.status} onValueChange={(val) => setFormData({ ...formData, status: val })}>
          <SelectTrigger>
            <SelectValue placeholder="Selecione o status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="aberta">Aberta</SelectItem>
            <SelectItem value="fechada">Fechada</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button type="submit" className="w-full" disabled={loading || previewName === 'Calculando...' || previewName === 'Erro ao calcular nome'}>
        {loading ? 'Salvando...' : 'Confirmar e Salvar'}
      </Button>
    </form>
  );
};

export default OperationForm;
