import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GridLayout from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { useDashboard } from '../context/DashboardContext';
import { useOrders } from '../context/OrderContext';
import SettingsPanel from '../components/common/SettingsPanel';
import { KPIWidget, BarChartWidget, LineChartWidget, AreaChartWidget, ScatterChartWidget, PieChartWidget, TableWidget } from '../components/widgets/WidgetRenderers';

const WIDGET_TYPES = [
  { group: 'Charts', icon: '📊', items: [
    { type:'bar-chart',     label:'Bar Chart',    icon:'▐' },
    { type:'line-chart',    label:'Line Chart',   icon:'∿' },
    { type:'pie-chart',     label:'Pie Chart',    icon:'◑' },
    { type:'area-chart',    label:'Area Chart',   icon:'⏶' },
    { type:'scatter-chart', label:'Scatter Plot', icon:'⁘' },
  ]},
  { group: 'Tables', icon: '🗂️', items: [{ type:'table', label:'Table', icon:'▤' }] },
  { group: 'KPIs',   icon: '💡', items: [{ type:'kpi',   label:'KPI Value', icon:'◈' }] },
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

export default function DashboardConfig() {
  const navigate = useNavigate();
  const { widgets, layout, setLayout, addWidget, updateWidget, removeWidget, saveConfiguration } = useDashboard();
  const { orders } = useOrders();
  const [activePanel, setActivePanel] = useState(null);
  const [confirmRemove, setConfirmRemove] = useState(null);
  const [draggingType, setDraggingType] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await saveConfiguration();
    setSaving(false);
    navigate('/dashboard');
  };

  return (
    <div style={{ display:'flex', height:'100vh', overflow:'hidden' }}>

      {/* Widget Sidebar */}
      <aside style={{
        width: 220, background: 'rgba(10,10,26,0.98)',
        borderRight: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', flexDirection: 'column', overflow: 'hidden',
      }}>
        <div style={{ padding: '18px 16px 12px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ fontFamily:'var(--font-display)', fontSize:14, fontWeight:700, color:'var(--text-1)', marginBottom:3 }}>Widgets</div>
          <div style={{ fontSize:11, color:'var(--text-3)' }}>Drag to canvas or click to add</div>
        </div>
        <div style={{ flex:1, overflow:'auto', padding:12 }}>
          {WIDGET_TYPES.map(group => (
            <div key={group.group} style={{ marginBottom:20 }}>
              <div style={{ fontSize:10, fontWeight:700, color:'rgba(0,245,160,0.5)', textTransform:'uppercase', letterSpacing:'.08em', marginBottom:8, display:'flex', alignItems:'center', gap:6 }}>
                <span>{group.icon}</span>{group.group}
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:4 }}>
                {group.items.map(({ type, label, icon }) => (
                  <div key={type} className="widget-drag-item" draggable
                    onDragStart={() => setDraggingType(type)}
                    onClick={() => addWidget(type)}>
                    <span style={{ fontSize:14 }}>{icon}</span>{label}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Canvas area */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>

        {/* Toolbar */}
        <div style={{
          padding: '12px 20px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          background: 'rgba(10,10,26,0.9)',
          backdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <div style={{ fontFamily:'var(--font-display)', fontSize:15, fontWeight:700, color:'var(--text-1)' }}>Configure Dashboard</div>
            <span style={{
              fontSize:11, fontWeight:600, padding:'2px 10px', borderRadius:10,
              background:'rgba(0,245,160,0.1)', color:'var(--brand-1)', border:'1px solid rgba(0,245,160,0.2)',
            }}>{widgets.length} widget{widgets.length!==1?'s':''}</span>
          </div>
          <div style={{ display:'flex', gap:10 }}>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('/dashboard')}>Cancel</button>
            <button className="btn btn-primary btn-sm" onClick={handleSave} disabled={saving}>
              {saving ? '⏳ Saving...' : '💾 Save Configuration'}
            </button>
          </div>
        </div>

        {/* Grid canvas */}
        <div
          style={{ flex:1, overflow:'auto', padding:20, background:'rgba(5,5,15,0.8)' }}
          onDragOver={e => e.preventDefault()}
          onDrop={() => { if(draggingType){addWidget(draggingType);setDraggingType(null);} }}
        >
          {widgets.length === 0 ? (
            <div style={{
              height: '100%', minHeight:400,
              display:'flex', alignItems:'center', justifyContent:'center',
              border: '2px dashed rgba(0,245,160,0.15)',
              borderRadius:20,
              background: 'rgba(0,245,160,0.02)',
            }}>
              <div style={{ textAlign:'center' }}>
                <div style={{
                  fontSize:48, marginBottom:16,
                  animation:'float 3s ease-in-out infinite',
                  display:'inline-block',
                }}>⊞</div>
                <div style={{ fontFamily:'var(--font-display)', fontSize:18, fontWeight:700, color:'rgba(255,255,255,0.3)', marginBottom:8 }}>Drop widgets here</div>
                <div style={{ fontSize:13, color:'rgba(255,255,255,0.2)' }}>Drag from the left panel or click any widget</div>
              </div>
            </div>
          ) : (
            <GridLayout
              className="layout"
              layout={layout}
              cols={12}
              rowHeight={60}
              width={Math.max(window.innerWidth - 220 - 260 - 40, 600)}
              onLayoutChange={setLayout}
              draggableHandle=".widget-title"
              resizeHandles={['se']}
            >
              {widgets.map(w => (
                <div key={w.id}>
                  <div className="widget-card">
                    <div className="widget-header">
                      <div className="widget-title">{w.title || 'Untitled'}</div>
                      <div className="widget-actions">
                        <button className="w-action-btn" title="Settings" onClick={() => setActivePanel(w.id)}>⚙</button>
                        <button className="w-action-btn danger" title="Delete" onClick={() => setConfirmRemove(w.id)}>✕</button>
                      </div>
                    </div>
                    {w.description && <div className="widget-desc">{w.description}</div>}
                    <div className="widget-body">{renderWidget(w, orders)}</div>
                  </div>
                </div>
              ))}
            </GridLayout>
          )}
        </div>
      </div>

      {/* Settings panel */}
      {activePanel && (() => {
        const w = widgets.find(x => x.id === activePanel);
        return w ? <SettingsPanel widget={w} onUpdate={cfg => updateWidget(w.id, cfg)} onClose={() => setActivePanel(null)} /> : null;
      })()}

      {/* Delete confirm */}
      {confirmRemove && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth:400 }}>
            <div className="modal-header"><span className="modal-title">Remove Widget?</span></div>
            <div className="modal-body"><p style={{ color:'var(--text-2)', fontSize:14 }}>This widget will be removed from the canvas.</p></div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setConfirmRemove(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={() => { removeWidget(confirmRemove); setConfirmRemove(null); }}>Remove</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}