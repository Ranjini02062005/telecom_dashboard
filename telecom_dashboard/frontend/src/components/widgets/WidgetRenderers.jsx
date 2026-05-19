import React from 'react';
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area,
  ScatterChart, Scatter, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, LabelList
} from 'recharts';

const PALETTE = ['#00f5a0','#00d9f5','#7c3aed','#f59e0b','#f87171','#a78bfa','#34d399'];

const groupAndAggregate = (orders, xField, yField) => {
  const map = {};
  orders.forEach(o => {
    const key = String(o[xField] || 'Unknown');
    if (!map[key]) map[key] = { name: key, value: 0, count: 0 };
    map[key].value += Number(o[yField]) || 0;
    map[key].count += 1;
  });
  return Object.values(map);
};

const computeKPI = (orders, metric, aggregation) => {
  if (!orders.length) return 0;
  const vals = orders.map(o => Number(o[metric]) || 0);
  if (aggregation === 'Sum')     return vals.reduce((a,b) => a+b, 0);
  if (aggregation === 'Average') return vals.reduce((a,b) => a+b, 0) / vals.length;
  return orders.length;
};

const formatKPI = (val, dataFormat, precision) => {
  const num = Number(val.toFixed(precision || 0));
  if (dataFormat === 'currency') return new Intl.NumberFormat('en-US', { style:'currency', currency:'USD', maximumFractionDigits: precision||0 }).format(num);
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: precision||0 }).format(num);
};

const TOOLTIP_STYLE = {
  contentStyle: { background:'#0f0f2e', border:'1px solid rgba(0,245,160,0.2)', borderRadius:10, fontFamily:'Outfit,sans-serif', fontSize:12 },
  labelStyle: { color:'rgba(255,255,255,0.7)' },
  itemStyle: { color:'#00f5a0' },
};

const AXIS_STYLE = { tick: { fill:'rgba(255,255,255,0.3)', fontSize:11, fontFamily:'Outfit,sans-serif' }, axisLine: { stroke:'rgba(255,255,255,0.06)' }, tickLine: false };
const GRID_STYLE = { stroke:'rgba(255,255,255,0.04)', strokeDasharray:'4 4' };

export function KPIWidget({ config, orders }) {
  const val = computeKPI(orders, config.metric || 'totalAmount', config.aggregation || 'Sum');
  const formatted = formatKPI(val, config.dataFormat, config.decimalPrecision);
  return (
    <div className="kpi-card">
      <div className="kpi-metric">{(config.metric||'value').replace(/([A-Z])/g,' $1')}</div>
      <div className="kpi-value">{formatted}</div>
      <div className="kpi-meta">
        <span className="kpi-badge">{config.aggregation||'Sum'}</span>
        {orders.length} records
      </div>
    </div>
  );
}

export function BarChartWidget({ config, orders }) {
  const data = groupAndAggregate(orders, config.xAxis||'product', config.yAxis||'totalAmount');
  const color = config.chartColor || '#00f5a0';
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top:4, right:4, left:-16, bottom:4 }}>
        <CartesianGrid {...GRID_STYLE} />
        <XAxis dataKey="name" {...AXIS_STYLE} />
        <YAxis {...AXIS_STYLE} />
        <Tooltip {...TOOLTIP_STYLE} />
        <Bar dataKey="value" fill={color} radius={[6,6,0,0]}
          style={{ filter:`drop-shadow(0 4px 12px ${color}40)` }}>
          {config.showDataLabel && <LabelList dataKey="value" position="top" style={{ fill:'rgba(255,255,255,0.5)', fontSize:10 }} />}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function LineChartWidget({ config, orders }) {
  const data = groupAndAggregate(orders, config.xAxis||'product', config.yAxis||'totalAmount');
  const color = config.chartColor || '#00d9f5';
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top:4, right:4, left:-16, bottom:4 }}>
        <CartesianGrid {...GRID_STYLE} />
        <XAxis dataKey="name" {...AXIS_STYLE} />
        <YAxis {...AXIS_STYLE} />
        <Tooltip {...TOOLTIP_STYLE} />
        <Line type="monotone" dataKey="value" stroke={color} strokeWidth={2.5}
          dot={{ fill:color, strokeWidth:0, r:4 }}
          style={{ filter:`drop-shadow(0 0 8px ${color}60)` }}>
          {config.showDataLabel && <LabelList dataKey="value" position="top" style={{ fill:'rgba(255,255,255,0.5)', fontSize:10 }} />}
        </Line>
      </LineChart>
    </ResponsiveContainer>
  );
}

export function AreaChartWidget({ config, orders }) {
  const data = groupAndAggregate(orders, config.xAxis||'product', config.yAxis||'totalAmount');
  const color = config.chartColor || '#7c3aed';
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top:4, right:4, left:-16, bottom:4 }}>
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor={color} stopOpacity={0.3} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid {...GRID_STYLE} />
        <XAxis dataKey="name" {...AXIS_STYLE} />
        <YAxis {...AXIS_STYLE} />
        <Tooltip {...TOOLTIP_STYLE} />
        <Area type="monotone" dataKey="value" stroke={color} fill="url(#areaGrad)" strokeWidth={2.5} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function ScatterChartWidget({ config, orders }) {
  const data = orders.map(o => ({ x: Number(o[config.xAxis||'quantity'])||0, y: Number(o[config.yAxis||'totalAmount'])||0 }));
  const color = config.chartColor || '#f59e0b';
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart margin={{ top:4, right:4, left:-16, bottom:4 }}>
        <CartesianGrid {...GRID_STYLE} />
        <XAxis dataKey="x" {...AXIS_STYLE} />
        <YAxis dataKey="y" {...AXIS_STYLE} />
        <Tooltip {...TOOLTIP_STYLE} />
        <Scatter data={data} fill={color} style={{ filter:`drop-shadow(0 0 6px ${color}60)` }} />
      </ScatterChart>
    </ResponsiveContainer>
  );
}

export function PieChartWidget({ config, orders }) {
  const map = {};
  orders.forEach(o => { const k=String(o[config.chartData||'product']||'Unknown'); map[k]=(map[k]||0)+1; });
  const data = Object.entries(map).map(([name,value]) => ({ name, value }));
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius="70%"
          paddingAngle={3} strokeWidth={0}>
          {data.map((_,i) => <Cell key={i} fill={PALETTE[i%PALETTE.length]} style={{ filter:`drop-shadow(0 0 8px ${PALETTE[i%PALETTE.length]}60)` }} />)}
        </Pie>
        <Tooltip {...TOOLTIP_STYLE} />
        {config.showLegend && <Legend wrapperStyle={{ fontSize:11, color:'rgba(255,255,255,0.5)' }} />}
      </PieChart>
    </ResponsiveContainer>
  );
}

export function TableWidget({ config, orders }) {
  const [page, setPage] = React.useState(0);
  const cols = config.columns || ['orderId','customerName','product','status'];
  const perPage = config.pagination || 10;
  let rows = [...orders];
  if (config.sortBy==='Ascending')  rows.sort((a,b)=>a.totalAmount-b.totalAmount);
  if (config.sortBy==='Descending') rows.sort((a,b)=>b.totalAmount-a.totalAmount);
  if (config.sortBy==='Order date') rows.sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt));
  const totalPages = Math.ceil(rows.length/perPage);
  const visible = rows.slice(page*perPage,(page+1)*perPage);

  const getVal = (o,col) => {
    if (col==='customerName') return `${o.firstName||''} ${o.lastName||''}`.trim();
    if (col==='totalAmount'||col==='unitPrice') return `$${Number(o[col]||0).toFixed(2)}`;
    return String(o[col]||'—');
  };
  const colLabel = c => c.replace(/([A-Z])/g,' $1').replace(/^./,s=>s.toUpperCase());

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column', fontSize:config.fontSize||13 }}>
      <div style={{ overflowX:'auto', flex:1 }}>
        <table style={{ width:'100%', borderCollapse:'collapse' }}>
          <thead>
            <tr>
              {cols.map(c=>(
                <th key={c} style={{ padding:'7px 10px', textAlign:'left', fontSize:10, fontWeight:700, background:config.headerBg||'#00f5a0', color:'#0a0a1a', whiteSpace:'nowrap', letterSpacing:'0.05em', textTransform:'uppercase' }}>
                  {colLabel(c)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.length===0 ? (
              <tr><td colSpan={cols.length} style={{ textAlign:'center', padding:20, color:'var(--text-3)', fontSize:12 }}>No data</td></tr>
            ) : visible.map(o=>(
              <tr key={o._id||o.id}>
                {cols.map(c=><td key={c} style={{ padding:'6px 10px', borderBottom:'1px solid rgba(255,255,255,0.04)', whiteSpace:'nowrap', color:'rgba(255,255,255,0.7)' }}>{getVal(o,c)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalPages>1&&(
        <div style={{ display:'flex', alignItems:'center', justifyContent:'flex-end', gap:6, padding:'6px 0 0', borderTop:'1px solid rgba(255,255,255,0.06)' }}>
          <span style={{ fontSize:11, color:'var(--text-3)' }}>Page {page+1} of {totalPages}</span>
          <button className="btn btn-secondary btn-sm" disabled={page===0} onClick={()=>setPage(p=>p-1)}>‹</button>
          <button className="btn btn-secondary btn-sm" disabled={page>=totalPages-1} onClick={()=>setPage(p=>p+1)}>›</button>
        </div>
      )}
    </div>
  );
}