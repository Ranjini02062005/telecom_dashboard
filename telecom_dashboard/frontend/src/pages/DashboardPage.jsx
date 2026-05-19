import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import GridLayout from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { useDashboard } from '../context/DashboardContext';
import { useOrders } from '../context/OrderContext';
import { KPIWidget, BarChartWidget, LineChartWidget, AreaChartWidget, ScatterChartWidget, PieChartWidget, TableWidget } from '../components/widgets/WidgetRenderers';

const DATE_OPTIONS = [
  { value: 'all', label: 'All time' },
  { value: 'today', label: 'Today' },
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: '90d', label: 'Last 90 days' },
];

function renderWidget(widget, orders) {
  const props = { config: widget, orders };
  switch (widget.type) {
    case 'kpi':           return <KPIWidget {...props} />;
    case 'bar-chart':     return <BarChartWidget {...props} />;
    case 'line-chart':    return <LineChartWidget {...props} />;
    case 'area-chart':    return <AreaChartWidget {...props} />;
    case 'scatter-chart': return <ScatterChartWidget {...props} />;
    case 'pie-chart':     return <PieChartWidget {...props} />;
    case 'table':         return <TableWidget {...props} />;
    default: return null;
  }
}

function QuickStat({ label, value, icon, color, delay }) {
  return (
    <div className="stat-card anim-fade-up" style={{ animationDelay: delay }}>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-icon" style={{ background: `rgba(${color},0.12)` }}>{icon}</div>
    </div>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const { savedLayout } = useDashboard();
  const { getFilteredOrders, orders } = useOrders();
  const [dateRange, setDateRange] = useState('all');
  const filteredOrders = getFilteredOrders(dateRange);
  const widgets = savedLayout?.widgets || [];
  const layout = savedLayout?.layout || [];

  const totalRevenue = orders.reduce((s, o) => s + (o.totalAmount || 0), 0);
  const fmt = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
  const completed = orders.filter(o => o.status === 'Completed').length;
  const pending   = orders.filter(o => o.status === 'Pending').length;

  return (
    <div style={{ padding: '32px 32px 32px', minHeight: '100vh' }}>
      {/* Page header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics Dashboard</h1>
          <p className="page-subtitle">Real-time telecom order insights · {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 12, color: 'var(--text-3)' }}>Show data for</span>
            <select className="form-select" style={{ width: 'auto', paddingRight: 32 }} value={dateRange} onChange={e => setDateRange(e.target.value)}>
              {DATE_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
          <button className="btn btn-primary" onClick={() => navigate('/dashboard/configure')}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            Configure Dashboard
          </button>
        </div>
      </div>

      {/* Quick stats */}
      {orders.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
          <QuickStat label="Total Revenue"  value={fmt(totalRevenue)} icon="💰" color="0,245,160" delay="0.1s" />
          <QuickStat label="Total Orders"   value={orders.length}     icon="📋" color="0,217,245" delay="0.15s" />
          <QuickStat label="Completed"      value={completed}         icon="✅" color="0,245,160" delay="0.2s" />
          <QuickStat label="Pending"        value={pending}           icon="⏳" color="251,191,36" delay="0.25s" />
        </div>
      )}

      {/* Empty state */}
      {widgets.length === 0 ? (
        <div className="card anim-fade-up" style={{ animationDelay: '0.3s' }}>
          <div className="empty-state">
            <div className="empty-icon">⊞</div>
            <div className="empty-title">Your dashboard is empty</div>
            <div className="empty-desc">Start by configuring your dashboard with<br />powerful analytics widgets.</div>
            <button className="btn btn-primary" onClick={() => navigate('/dashboard/configure')}>
              Configure Dashboard
            </button>
          </div>
        </div>
      ) : (
        <div className="anim-fade-up" style={{ animationDelay: '0.2s' }}>
          <GridLayout
            className="layout"
            layout={layout}
            cols={12}
            rowHeight={60}
            width={Math.max((typeof window !== 'undefined' ? window.innerWidth : 1200) - 260 - 64, 600)}
            isDraggable={false}
            isResizable={false}
          >
            {widgets.map(w => (
              <div key={w.id}>
                <div className="widget-card">
                  <div className="widget-header">
                    <div className="widget-title">{w.title || 'Untitled'}</div>
                  </div>
                  {w.description && <div className="widget-desc">{w.description}</div>}
                  <div className="widget-body">{renderWidget(w, filteredOrders)}</div>
                </div>
              </div>
            ))}
          </GridLayout>
        </div>
      )}
    </div>
  );
}