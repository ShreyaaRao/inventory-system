import React, { createContext, useContext, useState, useCallback } from 'react';
import { productAPI, customerAPI, orderAPI, dashboardAPI } from '../services/api';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [dashboardStats, setDashboardStats] = useState(null);
  const [loading, setLoading] = useState({});

  const setLoad = (key, val) => setLoading((p) => ({ ...p, [key]: val }));

  const fetchProducts = useCallback(async () => {
    setLoad('products', true);
    try {
      const { data } = await productAPI.getAll();
      setProducts(data);
    } finally {
      setLoad('products', false);
    }
  }, []);

  const fetchCustomers = useCallback(async () => {
    setLoad('customers', true);
    try {
      const { data } = await customerAPI.getAll();
      setCustomers(data);
    } finally {
      setLoad('customers', false);
    }
  }, []);

  const fetchOrders = useCallback(async () => {
    setLoad('orders', true);
    try {
      const { data } = await orderAPI.getAll();
      setOrders(data);
    } finally {
      setLoad('orders', false);
    }
  }, []);

  const fetchDashboard = useCallback(async () => {
    setLoad('dashboard', true);
    try {
      const { data } = await dashboardAPI.getStats();
      setDashboardStats(data);
    } finally {
      setLoad('dashboard', false);
    }
  }, []);

  return (
    <AppContext.Provider value={{
      products, customers, orders, dashboardStats,
      loading,
      fetchProducts, fetchCustomers, fetchOrders, fetchDashboard,
      setProducts, setCustomers, setOrders,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
