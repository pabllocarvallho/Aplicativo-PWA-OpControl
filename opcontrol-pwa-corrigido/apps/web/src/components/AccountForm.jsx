
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const AccountForm = ({ loteId, onSubmit, loading = false }) => {
  const [formData, setFormData] = useState({
    lote_id: loteId,
    link_criacao: '',
    chave_pix: '',
    site_utilizado: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit(formData);
    setFormData({
      lote_id: loteId,
      link_criacao: '',
      chave_pix: '',
      site_utilizado: ''
    });
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Adicionar Conta</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="link_criacao">Link de Criação</Label>
            <Input
              id="link_criacao"
              type="url"
              value={formData.link_criacao}
              onChange={(e) => handleChange('link_criacao', e.target.value)}
              placeholder="https://..."
              className="text-foreground"
            />
          </div>

          <div>
            <Label htmlFor="chave_pix">Chave PIX</Label>
            <Input
              id="chave_pix"
              type="text"
              value={formData.chave_pix}
              onChange={(e) => handleChange('chave_pix', e.target.value)}
              placeholder="email@exemplo.com ou CPF"
              className="text-foreground"
            />
          </div>

          <div>
            <Label htmlFor="site_utilizado">Site Utilizado</Label>
            <Input
              id="site_utilizado"
              type="text"
              value={formData.site_utilizado}
              onChange={(e) => handleChange('site_utilizado', e.target.value)}
              placeholder="Nome do site"
              className="text-foreground"
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full transition-all duration-200 active:scale-[0.98]">
            {loading ? 'Adicionando...' : 'Adicionar Conta'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default AccountForm;
