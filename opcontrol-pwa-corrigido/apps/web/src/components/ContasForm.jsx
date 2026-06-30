
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const ContasForm = ({ lotes = [], onSubmit, initialData = {}, loading = false }) => {
  const [formData, setFormData] = useState({
    lote_id: initialData.lote_id || (lotes.length > 0 ? lotes[0].id : ''),
    link_criacao: initialData.link_criacao || '',
    chave_pix: initialData.chave_pix || '',
    site_utilizado: initialData.site_utilizado || ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="lote_id">Vincular ao Lote</Label>
        <Select value={formData.lote_id} onValueChange={(val) => setFormData({ ...formData, lote_id: val })}>
          <SelectTrigger>
            <SelectValue placeholder="Selecione o lote" />
          </SelectTrigger>
          <SelectContent>
            {lotes.map(lote => (
              <SelectItem key={lote.id} value={lote.id}>
                Lote {lote.id.slice(0, 6)} (R$ {lote.valor_investido})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="link_criacao">Link de Criação</Label>
        <Input
          id="link_criacao"
          type="url"
          value={formData.link_criacao}
          onChange={(e) => setFormData({ ...formData, link_criacao: e.target.value })}
          placeholder="https://..."
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="chave_pix">Chave PIX</Label>
        <Input
          id="chave_pix"
          value={formData.chave_pix}
          onChange={(e) => setFormData({ ...formData, chave_pix: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="site_utilizado">Site Utilizado</Label>
        <Input
          id="site_utilizado"
          value={formData.site_utilizado}
          onChange={(e) => setFormData({ ...formData, site_utilizado: e.target.value })}
          required
        />
      </div>

      <Button type="submit" className="w-full" disabled={loading || !formData.lote_id}>
        {loading ? 'Salvando...' : 'Salvar Conta'}
      </Button>
    </form>
  );
};

export default ContasForm;
