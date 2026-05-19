import React, { createContext, useContext, useState } from 'react';

const DashboardContext = createContext(null);

// ── Named export 1 ──
export const useDashboard = () => useContext(DashboardContext);

const defaultWidgetConfig = (type) => {
  const base  = { title: 'Untitled', description: '', type };
  const sizes = {
    kpi:             { w: 2, h: 2 },
    'bar-chart':     { w: 5, h: 5 },
    'line-chart':    { w: 5, h: 5 },
    'area-chart':    { w: 5, h: 5 },
    'scatter-chart': { w: 5, h: 5 },
    'pie-chart':     { w: 4, h: 4 },
    table:           { w: 4, h: 4 },
  };
  const size = sizes[type] || { w: 4, h: 4 };

  if (type === 'kpi')
    return { ...base, ...size, metric: 'totalAmount', aggregation: 'Sum', dataFormat: 'currency', decimalPrecision: 0 };
  if (type === 'pie-chart')
    return { ...base, ...size, chartData: 'product', showLegend: true };
  if (type === 'table')
    return { ...base, ...size, columns: ['orderId','customerName','product','totalAmount','status'], sortBy: '', pagination: 10, filters: [], fontSize: 14, headerBg: '#6ee7b7' };

  return { ...base, ...size, xAxis: 'product', yAxis: 'totalAmount', chartColor: '#6ee7b7', showDataLabel: false };
};

// ── Named export 2 ──
export function DashboardProvider({ children }) {
  const [savedLayout, setSavedLayout] = useState(null);
  const [widgets,     setWidgets]     = useState([]);
  const [layout,      setLayout]      = useState([]);

  const addWidget = (type) => {
    const id     = 'w-' + Date.now();
    const config = defaultWidgetConfig(type);
    setWidgets(prev => [...prev, { id, ...config }]);
    setLayout(prev  => [...prev, { i: id, x: 0, y: Infinity, w: config.w, h: config.h }]);
  };

  const updateWidget = (id, config) =>
    setWidgets(prev => prev.map(w => w.id === id ? { ...w, ...config } : w));

  const removeWidget = (id) => {
    setWidgets(prev => prev.filter(w => w.id !== id));
    setLayout(prev  => prev.filter(l => l.i !== id));
  };

  const saveConfiguration = () => {
    setSavedLayout({ widgets, layout });
    return Promise.resolve(true);
  };

  return (
    <DashboardContext.Provider value={{
      widgets,
      layout,
      setLayout,
      savedLayout,
      addWidget,
      updateWidget,
      removeWidget,
      saveConfiguration,
    }}>
      {children}
    </DashboardContext.Provider>
  );
}