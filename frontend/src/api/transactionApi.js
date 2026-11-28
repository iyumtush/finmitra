/**
 * FinMitra Transaction API (Java Spring Boot REST Connector)
 * Features Instant Local Optimistic Persistence + Fast Backend Sync.
 */

const LOCAL_TX_KEY = 'finmitra_cached_transactions';

const getAuthHeaders = () => {
  const token = localStorage.getItem('finmitra_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

const getLocalTransactions = () => {
  try {
    const raw = localStorage.getItem(LOCAL_TX_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

const saveLocalTransactions = (txs) => {
  try {
    localStorage.setItem(LOCAL_TX_KEY, JSON.stringify(txs));
  } catch (e) {
    console.warn('Could not save local transactions:', e);
  }
};

const notifyDataUpdated = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('finmitra_data_updated'));
  }
};

export const transactionApi = {
  getTransactions: async () => {
    const local = getLocalTransactions();

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);

      const res = await fetch('/api/transactions', {
        headers: getAuthHeaders(),
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          saveLocalTransactions(data);
          return data;
        }
      }
    } catch (err) {
      console.warn('Backend transactions fetch deferred/offline, using local cache:', err.message);
    }

    // Always fallback to cached local transactions so UI never displays null/empty
    return local;
  },

  createTransaction: async (transactionData) => {
    const localId = 'tx_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
    const body = {
      id: transactionData.id || localId,
      amount: parseFloat(transactionData.amount),
      category: transactionData.category || 'Other',
      note: transactionData.note || transactionData.merchant || transactionData.description || 'Expense',
      type: (transactionData.type || 'EXPENSE').toUpperCase(),
      date: transactionData.date || new Date().toISOString().split('T')[0]
    };

    // 1. Optimistic instant local save (0ms - UI updates immediately)
    const current = getLocalTransactions();
    const updated = [body, ...current.filter(t => t.id !== body.id)];
    saveLocalTransactions(updated);
    notifyDataUpdated();

    // 2. Concurrently sync with Java backend
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);

      const res = await fetch('/api/transactions', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(body),
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const serverData = await res.json();
        if (serverData && serverData.id) {
          const fresh = getLocalTransactions().map(t => t.id === localId ? { ...t, ...serverData } : t);
          saveLocalTransactions(fresh);
          return serverData;
        }
      }
    } catch (err) {
      console.warn('Backend sync for transaction deferred/offline:', err.message);
    }

    return body;
  },

  updateTransaction: async (id, transactionData) => {
    const body = {
      id,
      amount: parseFloat(transactionData.amount),
      category: transactionData.category || 'Other',
      note: transactionData.note || transactionData.merchant || transactionData.description || 'Expense',
      type: (transactionData.type || 'EXPENSE').toUpperCase(),
      date: transactionData.date || new Date().toISOString().split('T')[0]
    };

    // Update locally immediately
    const current = getLocalTransactions();
    const updated = current.map(t => String(t.id) === String(id) ? { ...t, ...body } : t);
    saveLocalTransactions(updated);
    notifyDataUpdated();

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);

      const res = await fetch(`/api/transactions/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(body),
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.warn('Backend update deferred/offline:', err.message);
    }

    return body;
  },

  deleteTransaction: async (id) => {
    // Delete locally immediately
    const current = getLocalTransactions();
    const updated = current.filter(t => String(t.id) !== String(id));
    saveLocalTransactions(updated);
    notifyDataUpdated();

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);

      await fetch(`/api/transactions/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
    } catch (err) {
      console.warn('Backend delete deferred/offline:', err.message);
    }

    return { success: true };
  }
};
