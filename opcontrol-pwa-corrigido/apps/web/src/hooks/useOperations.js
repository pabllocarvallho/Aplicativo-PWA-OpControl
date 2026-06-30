
import { useState, useCallback } from 'react';
import pb from '@/lib/pocketbaseClient';

export const useOperations = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchOperations = useCallback(async (startDate = null, endDate = null) => {
    setLoading(true);
    setError(null);
    try {
      let filter = `userId = "${pb.authStore.model.id}"`;
      
      if (startDate && endDate) {
        const nextDay = new Date(endDate);
        nextDay.setDate(nextDay.getDate() + 1);
        const nextDayStr = nextDay.toISOString().split('T')[0];
        filter += ` && data >= "${startDate}" && data < "${nextDayStr}"`;
      } else if (startDate) {
        const nextDay = new Date(startDate);
        nextDay.setDate(nextDay.getDate() + 1);
        const nextDayStr = nextDay.toISOString().split('T')[0];
        filter += ` && data >= "${startDate}" && data < "${nextDayStr}"`;
      }

      const operations = await pb.collection('operacoes').getFullList({
        filter,
        sort: '-data,-created',
        $autoCancel: false
      });
      
      return operations;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchOperationDetails = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const [operacao, lotes, baus, bonus, contas] = await Promise.all([
        pb.collection('operacoes').getOne(id, { $autoCancel: false }),
        pb.collection('lotes').getFullList({ filter: `operacao_id = "${id}"`, sort: 'created', $autoCancel: false }),
        pb.collection('baus').getFullList({ filter: `operacao_id = "${id}"`, $autoCancel: false }),
        pb.collection('bonus').getFullList({ filter: `operacao_id = "${id}"`, $autoCancel: false }),
        pb.collection('contas').getFullList({ filter: `operacao_id = "${id}"`, $autoCancel: false })
      ]);

      return { operacao, lotes, baus, bonus, contas };
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const generateOperationName = useCallback(async (dateStr) => {
    try {
      const nextDay = new Date(dateStr);
      nextDay.setDate(nextDay.getDate() + 1);
      const nextDayStr = nextDay.toISOString().split('T')[0];

      const filter = `userId = "${pb.authStore.model.id}" && data >= "${dateStr}" && data < "${nextDayStr}"`;

      const records = await pb.collection('operacoes').getFullList({
        filter,
        fields: 'numero,id',
        $autoCancel: false
      });

      let maxNumber = 0;
      records.forEach(r => {
        if (r.numero) {
          const num = parseInt(r.numero, 10);
          if (!isNaN(num) && num > maxNumber) {
            maxNumber = num;
          }
        }
      });

      const nextNumber = maxNumber + 1;
      const numeroFormatted = String(nextNumber).padStart(3, '0');

      const [year, month, day] = dateStr.split('-');
      const nome = `Operação nº ${numeroFormatted} - ${day}/${month}/${year}`;

      return { numero: numeroFormatted, nome };
    } catch (err) {
      console.error('Error generating operation name:', err);
      throw new Error('Falha ao gerar nome da operação');
    }
  }, []);

  const getNextBatchNumber = useCallback(async (operacaoId) => {
    try {
      const records = await pb.collection('lotes').getFullList({
        filter: `operacao_id = "${operacaoId}"`,
        fields: 'numero',
        $autoCancel: false
      });

      let maxNumber = 0;
      records.forEach(r => {
        if (r.numero) {
          const num = parseInt(r.numero, 10);
          if (!isNaN(num) && num > maxNumber) {
            maxNumber = num;
          }
        }
      });

      return String(maxNumber + 1).padStart(3, '0');
    } catch (err) {
      console.error('Error getting next batch number:', err);
      throw new Error('Falha ao gerar número do lote');
    }
  }, []);

  const createOperation = async (data) => {
    setLoading(true);
    try {
      const record = await pb.collection('operacoes').create({
        ...data,
        userId: pb.authStore.model.id,
        resultado_final: 0
      }, { $autoCancel: false });
      return record;
    } finally {
      setLoading(false);
    }
  };

  const updateOperation = async (id, data) => {
    setLoading(true);
    try {
      const record = await pb.collection('operacoes').update(id, data, { $autoCancel: false });
      return record;
    } finally {
      setLoading(false);
    }
  };

  const createLote = async (data) => {
    setLoading(true);
    try {
      const lucro_prejuizo = (parseFloat(data.valor_saque) || 0) - (parseFloat(data.valor_investido) || 0);
      const record = await pb.collection('lotes').create({
        ...data,
        lucro_prejuizo,
        userId: pb.authStore.model.id
      }, { $autoCancel: false });
      return record;
    } finally {
      setLoading(false);
    }
  };

  const updateLote = async (id, data) => {
    setLoading(true);
    try {
      const lucro_prejuizo = (parseFloat(data.valor_saque) || 0) - (parseFloat(data.valor_investido) || 0);
      const record = await pb.collection('lotes').update(id, {
        ...data,
        lucro_prejuizo
      }, { $autoCancel: false });
      return record;
    } finally {
      setLoading(false);
    }
  };

  const deleteRecord = async (collection, id) => {
    setLoading(true);
    try {
      await pb.collection(collection).delete(id, { $autoCancel: false });
    } finally {
      setLoading(false);
    }
  };

  const createBau = async (data) => {
    setLoading(true);
    try {
      return await pb.collection('baus').create({ ...data, userId: pb.authStore.model.id }, { $autoCancel: false });
    } finally {
      setLoading(false);
    }
  };

  const createBonus = async (data) => {
    setLoading(true);
    try {
      return await pb.collection('bonus').create({ ...data, userId: pb.authStore.model.id }, { $autoCancel: false });
    } finally {
      setLoading(false);
    }
  };

  const createConta = async (data) => {
    setLoading(true);
    try {
      const existing = await pb.collection('contas').getFullList({
        filter: `chave_pix = "${data.chave_pix}" && site_utilizado = "${data.site_utilizado}" && operacao_id = "${data.operacao_id}" && userId = "${pb.authStore.model.id}"`,
        $autoCancel: false
      });

      if (existing.length > 0) {
        throw new Error('Esta chave PIX já está cadastrada para este site nesta operação.');
      }

      return await pb.collection('contas').create({ ...data, userId: pb.authStore.model.id }, { $autoCancel: false });
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    fetchOperations,
    fetchOperationDetails,
    generateOperationName,
    getNextBatchNumber,
    createOperation,
    updateOperation,
    createLote,
    updateLote,
    deleteRecord,
    createBau,
    createBonus,
    createConta
  };
};
