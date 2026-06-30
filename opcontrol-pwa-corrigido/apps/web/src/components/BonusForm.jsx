
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const BonusForm = ({ onSubmit, initialData = {}, loading = false }) => {
  const [formData, setFormData] = useState({
    valor_total: initialData.valor_total || ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      valor_total: parseFloat(formData.valor_total) || 0
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="valor_total">Valor Total do Bônus (R$)</Label>
        <Input
          id="valor_total"
          type="number"
          step="0.01"
          value={formData.valor_total}
          onChange={(e) => setFormData({ ...formData, valor_total: e.target.value })}
          required
        />
      </div>

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? 'Salvando...' : 'Salvar Bônus'}
      </Button>
    </form>
  );
};

export default BonusForm;
