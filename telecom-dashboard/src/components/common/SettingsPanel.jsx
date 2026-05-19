import React, { useState, useEffect } from 'react';

const METRICS = ['totalAmount','unitPrice','quantity','customerId','customerName','email','address','product','createdBy','status'];
const NUMERIC_METRICS = ['totalAmount','unitPrice','quantity'];
const AXIS_OPTIONS = ['product','quantity','unitPrice','totalAmount','status','createdBy'];
const PIE_OPTIONS = ['product','quantity','unitPrice','totalAmount','status','createdBy'];
const TABLE_COLS = ['orderId','customerName','email','phone','streetAddress','product','quantity','unitPrice','totalAmount','status','createdBy'];

export default function SettingsPanel({ widget, onUpdate, onClose }) {
  const [cfg, setCfg] = useState({ ...widget });
  const set = (k, v) => setCfg(p => ({ ...p, [k]: v }));

  const apply = () => { onUpdate(cfg); onClose(); };

  const Field = ({ label, children }) => (
    <div className="form-group">
      <label className="form-label">{label}</label>
      {children}
    </div>
  );

  const isChart = ['bar-chart','line-chart','area-chart','scatter-chart'].includes(cfg.type);
  const isNumeric = NUMERIC_METRICS.includes(cfg.metric);

  return (
    <div className="settings-panel">
      <div className="settings-header">
        <span style={{ fontSize: 14, fontWeight: 600 }}>Widget Settings</span>
        <button className="icon-btn" onClick={onClose}>✕</button>
      </div>

      <div className="settings-body">
        {/* General */}
        <div className="settings-section">
          <div className="settings-section-title">General</div>
          <Field label="Widget title">
            <input className="form-input" value={cfg.title} onChange={e => set('title', e.target.value)} />
          </Field>
          <Field label="Widget type">
            <div className="form-readonly">{cfg.type}</div>
          </Field>
          <Field label="Description">
            <textarea className="form-textarea" value={cfg.description || ''} onChange={e => set('description', e.target.value)} rows={2} />
          </Field>
        </div>

        {/* Size */}
        <div className="settings-section">
          <div className="settings-section-title">Widget size</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <Field label="Width (columns)">
              <input className="form-input" type="number" min={1} value={cfg.w} onChange={e => set('w', Math.max(1, Number(e.target.value)))} />
            </Field>
            <Field label="Height (rows)">
              <input className="form-input" type="number" min={1} value={cfg.h} onChange={e => set('h', Math.max(1, Number(e.target.value)))} />
            </Field>
          </div>
        </div>

        {/* KPI Settings */}
        {cfg.type === 'kpi' && (
          <div className="settings-section">
            <div className="settings-section-title">Data settings</div>
            <Field label="Select metric">
              <select className="form-select" value={cfg.metric} onChange={e => set('metric', e.target.value)}>
                {METRICS.map(m => <option key={m} value={m}>{m.replace(/([A-Z])/g,' $1')}</option>)}
              </select>
            </Field>
            <Field label="Aggregation">
              <select className="form-select" value={cfg.aggregation} onChange={e => set('aggregation', e.target.value)} disabled={!isNumeric}>
                {isNumeric ? ['Sum','Average','Count'].map(a => <option key={a}>{a}</option>) : <option>Count</option>}
              </select>
            </Field>
            <Field label="Data format">
              <select className="form-select" value={cfg.dataFormat} onChange={e => set('dataFormat', e.target.value)}>
                <option value="number">Number</option>
                <option value="currency">Currency</option>
              </select>
            </Field>
            <Field label="Decimal precision">
              <input className="form-input" type="number" min={0} value={cfg.decimalPrecision} onChange={e => set('decimalPrecision', Math.max(0, Number(e.target.value)))} />
            </Field>
          </div>
        )}

        {/* Chart Settings */}
        {isChart && (
          <>
            <div className="settings-section">
              <div className="settings-section-title">Data settings</div>
              <Field label="X-Axis data">
                <select className="form-select" value={cfg.xAxis} onChange={e => set('xAxis', e.target.value)}>
                  {AXIS_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </Field>
              <Field label="Y-Axis data">
                <select className="form-select" value={cfg.yAxis} onChange={e => set('yAxis', e.target.value)}>
                  {AXIS_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </Field>
            </div>
            <div className="settings-section">
              <div className="settings-section-title">Styling</div>
              <Field label="Chart color">
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <input type="color" value={cfg.chartColor || '#2563eb'} onChange={e => set('chartColor', e.target.value)} style={{ width: 36, height: 32, border: '1px solid var(--gray-200)', borderRadius: 6, padding: 2, cursor: 'pointer' }} />
                  <input className="form-input" value={cfg.chartColor || '#2563eb'} onChange={e => { if (/^#[0-9A-Fa-f]{6}$/.test(e.target.value)) set('chartColor', e.target.value); }} style={{ flex: 1, fontFamily: 'var(--font-mono)' }} />
                </div>
              </Field>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input type="checkbox" id="showLabel" checked={!!cfg.showDataLabel} onChange={e => set('showDataLabel', e.target.checked)} />
                <label htmlFor="showLabel" style={{ fontSize: 13, color: 'var(--gray-600)', cursor: 'pointer' }}>Show data labels</label>
              </div>
            </div>
          </>
        )}

        {/* Pie Settings */}
        {cfg.type === 'pie-chart' && (
          <div className="settings-section">
            <div className="settings-section-title">Data settings</div>
            <Field label="Chart data">
              <select className="form-select" value={cfg.chartData} onChange={e => set('chartData', e.target.value)}>
                {PIE_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </Field>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input type="checkbox" id="showLegend" checked={!!cfg.showLegend} onChange={e => set('showLegend', e.target.checked)} />
              <label htmlFor="showLegend" style={{ fontSize: 13, color: 'var(--gray-600)', cursor: 'pointer' }}>Show legend</label>
            </div>
          </div>
        )}

        {/* Table Settings */}
        {cfg.type === 'table' && (
          <>
            <div className="settings-section">
              <div className="settings-section-title">Data settings</div>
              <Field label="Choose columns">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxHeight: 160, overflowY: 'auto', padding: '6px 0' }}>
                  {TABLE_COLS.map(c => (
                    <label key={c} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: 'var(--gray-600)', cursor: 'pointer' }}>
                      <input type="checkbox" checked={(cfg.columns || []).includes(c)} onChange={e => {
                        const cols = cfg.columns || [];
                        set('columns', e.target.checked ? [...cols, c] : cols.filter(x => x !== c));
                      }} />
                      {c.replace(/([A-Z])/g, ' $1')}
                    </label>
                  ))}
                </div>
              </Field>
              <Field label="Sort by">
                <select className="form-select" value={cfg.sortBy || ''} onChange={e => set('sortBy', e.target.value)}>
                  <option value="">None</option>
                  <option>Ascending</option>
                  <option>Descending</option>
                  <option>Order date</option>
                </select>
              </Field>
              <Field label="Pagination (rows)">
                <select className="form-select" value={cfg.pagination} onChange={e => set('pagination', Number(e.target.value))}>
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={15}>15</option>
                </select>
              </Field>
            </div>
            <div className="settings-section">
              <div className="settings-section-title">Styling</div>
              <Field label="Font size (12–18)">
                <input className="form-input" type="number" min={12} max={18} value={cfg.fontSize || 14} onChange={e => set('fontSize', Math.min(18, Math.max(12, Number(e.target.value))))} />
              </Field>
              <Field label="Header background">
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <input type="color" value={cfg.headerBg || '#54bd95'} onChange={e => set('headerBg', e.target.value)} style={{ width: 36, height: 32, border: '1px solid var(--gray-200)', borderRadius: 6, padding: 2, cursor: 'pointer' }} />
                  <input className="form-input" value={cfg.headerBg || '#54bd95'} onChange={e => { if (/^#[0-9A-Fa-f]{6}$/.test(e.target.value)) set('headerBg', e.target.value); }} style={{ flex: 1, fontFamily: 'var(--font-mono)' }} />
                </div>
              </Field>
            </div>
          </>
        )}
      </div>

      <div className="settings-footer">
        <button className="btn btn-secondary" style={{ flex: 1 }} onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" style={{ flex: 1 }} onClick={apply}>Apply</button>
      </div>
    </div>
  );
}