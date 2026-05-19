import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const BASE = 'http://localhost:5000/api';

const OrderContext = createContext(null);

// ── Named export 1 ──
export const useOrders = () => useContext(OrderContext);

// ── Named export 2 ──
export function OrderProvider({ children }) {
  const [orders,  setOrders]  = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  async function loadOrders() {
    try {
      setLoading(true);
      const response = await fetch(`${BASE}/orders`);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const result = await response.json();
      if (result.success && Array.isArray(result.data)) {
        setOrders(result.data);
        console.log(`✓ Loaded ${result.data.length} orders from DB`);
      } else {
        console.warn('Invalid response format:', result);
        setOrders([]);
      }
    } catch (error) {
      console.warn('Failed to load orders. Backend not reachable:', error.message);
      console.log('Tip: Start backend with: cd telecom-server && node server.js');
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }

  const addOrder = useCallback(async (formData) => {
    try {
      const response = await fetch(`${BASE}/orders`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(formData),
      });
      const result = await response.json();
      if (result.success && result.data) {
        setOrders(prev => [result.data, ...prev]);
        console.log('✓ Order saved successfully:', result.data);
        return result.data;
      } else {
        console.error('Server returned error:', result.message);
        alert('Error: ' + (result.message || 'Failed to save order'));
      }
    } catch (error) {
      console.error('Create order failed:', error.message);
      alert('Could not save order. Make sure backend is running:\n\ncd telecom-server\nnode server.js');
    }
  }, []);

  const updateOrder = useCallback(async (id, formData) => {
    try {
      const response = await fetch(`${BASE}/orders/${id}`, {
        method:  'PUT',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(formData),
      });
      const result = await response.json();
      if (result.success && result.data) {
        setOrders(prev => prev.map(o =>
          (o._id === id || o.id === id) ? result.data : o
        ));
        console.log('✓ Order updated:', result.data._id);
      } else {
        console.error('Update failed:', result.message);
        alert('Error: ' + (result.message || 'Failed to update order'));
      }
    } catch (error) {
      console.error('Update order failed:', error.message);
      alert('Could not update order');
    }
  }, []);

  const deleteOrder = useCallback(async (id) => {
    try {
      const response = await fetch(`${BASE}/orders/${id}`, { method: 'DELETE' });
      const result = await response.json();
      if (result.success) {
        setOrders(prev => prev.filter(o => o._id !== id && o.id !== id));
        console.log('✓ Order deleted:', id);
      } else {
        console.error('Delete failed:', result.message);
        alert('Error: ' + (result.message || 'Failed to delete order'));
      }
    } catch (error) {
      console.error('Delete order failed:', error.message);
      alert('Could not delete order');
    }
  }, []);

  const getFilteredOrders = useCallback((range) => {
    if (!range || range === 'all') return orders;
    const days = { today: 1, '7d': 7, '30d': 30, '90d': 90 }[range];
    if (!days) return orders;
    const cutoff = new Date(Date.now() - days * 86400000);
    return orders.filter(o => new Date(o.createdAt) >= cutoff);
  }, [orders]);

  return (
    <OrderContext.Provider value={{
      orders,
      loading,
      addOrder,
      updateOrder,
      deleteOrder,
      getFilteredOrders,
      loadOrders,
    }}>
      {children}
    </OrderContext.Provider>
  );
}