import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useOrders } from '../context/OrderContext_updated';

const COUNTRIES  = ['United States','Canada','Australia','Singapore','Hong Kong'];
const PRODUCTS   = ['Fiber Internet 300 Mbps','5G Unlimited Mobile Plan','Fiber Internet 1 Gbps','Business Internet 500 Mbps','VoIP Corporate Package'];
const STATUSES   = ['Pending','In progress','Completed'];
const CREATED_BY = ['Mr. Michael Harris','Mr. Ryan Cooper','Ms. Olivia Carter','Mr. Lucas Martin'];
const EMPTY_FORM = { firstName:'',lastName:'',email:'',phone:'',streetAddress:'',city:'',state:'',postalCode:'',country:'',product:'',quantity:1,unitPrice:'',status:'Pending',createdBy:'' };

const statusBadge = s => {
  const m = { 'Pending':'pending','In progress':'progress','Completed':'completed' };
  return <span className={`badge badge-${m[s]||'pending'}`}>{s}</span>;
};
const fmt     = n => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
const fmtDate = d => new Date(d).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});

/* ─────────────────────────────────────────────
   Reusable field components defined at
   MODULE level — never re-created on render
───────────────────────────────────────────── */
const TextInput = ({ label, name, value, onChange, error, type='text', min }) => (
  <div className="form-group">
    <label className="form-label">{label} <span>*</span></label>
    <input
      className={`form-input${error ? ' error' : ''}`}
      type={type}
      value={value}
      min={min}
      onChange={e => onChange(name, e.target.value)}
      autoComplete="off"
    />
    {error && <span className="form-error">{error}</span>}
  </div>
);

const SelectInput = ({ label, name, value, onChange, error, options }) => (
  <div className="form-group">
    <label className="form-label">{label} <span>*</span></label>
    <select
      className={`form-select${error ? ' error' : ''}`}
      value={value}
      onChange={e => onChange(name, e.target.value)}
    >
      <option value="">Select {label}</option>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
    {error && <span className="form-error">{error}</span>}
  </div>
);

const ReadOnlyField = ({ label, value }) => (
  <div className="form-group">
    <label className="form-label">{label}</label>
    <div className="form-readonly">{value}</div>
  </div>
);

/* ─────────────────────────────────────────────
   Order Form — defined outside CustomerOrders
   so it NEVER remounts on parent re-render
───────────────────────────────────────────── */
function OrderForm({ initial, onSubmit, onClose }) {
  const [form, setForm]     = useState(() => initial ? { ...EMPTY_FORM, ...initial } : { ...EMPTY_FORM });
  const [errors, setErrors] = useState({});

  // Stable handler — useCallback prevents recreation
  const handleChange = useCallback((name, value) => {
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  }, []);

  const total = (Number(form.quantity) * Number(form.unitPrice)) || 0;

  const validate = () => {
    const e = {};
    ['firstName','lastName','email','phone','streetAddress','city','state',
     'postalCode','country','product','quantity','unitPrice','status','createdBy']
      .forEach(k => { if (!String(form[k]).trim()) e[k] = 'Please fill the field'; });
    if (Number(form.quantity) < 1) e.quantity = 'Minimum quantity is 1';
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    onSubmit({ ...form, quantity: Number(form.quantity), unitPrice: Number(form.unitPrice) });
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <span className="modal-title">{initial ? 'Edit Order' : 'Create New Order'}</span>
          <button className="btn-icon" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          {/* ── Customer Information ── */}
          <div style={{ marginBottom: 22 }}>
            <div className="section-divider">Customer Information</div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
              <TextInput label="First name"    name="firstName"    value={form.firstName}    onChange={handleChange} error={errors.firstName} />
              <TextInput label="Last name"     name="lastName"     value={form.lastName}     onChange={handleChange} error={errors.lastName} />
              <TextInput label="Email"         name="email"        value={form.email}        onChange={handleChange} error={errors.email}     type="email" />
              <TextInput label="Phone number"  name="phone"        value={form.phone}        onChange={handleChange} error={errors.phone} />
              <div style={{ gridColumn:'1/-1' }}>
                <TextInput label="Street Address" name="streetAddress" value={form.streetAddress} onChange={handleChange} error={errors.streetAddress} />
              </div>
              <TextInput label="City"           name="city"        value={form.city}         onChange={handleChange} error={errors.city} />
              <TextInput label="State / Province" name="state"     value={form.state}        onChange={handleChange} error={errors.state} />
              <TextInput label="Postal code"   name="postalCode"   value={form.postalCode}   onChange={handleChange} error={errors.postalCode} />
              <SelectInput label="Country"     name="country"      value={form.country}      onChange={handleChange} error={errors.country}  options={COUNTRIES} />
            </div>
          </div>

          {/* ── Order Information ── */}
          <div>
            <div className="section-divider">Order Information</div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
              <div style={{ gridColumn:'1/-1' }}>
                <SelectInput label="Choose product" name="product" value={form.product} onChange={handleChange} error={errors.product} options={PRODUCTS} />
              </div>
              <TextInput label="Quantity"       name="quantity"   value={form.quantity}   onChange={handleChange} error={errors.quantity}  type="number" min={1} />
              <TextInput label="Unit price ($)" name="unitPrice"  value={form.unitPrice}  onChange={handleChange} error={errors.unitPrice} type="number" />
              <div style={{ gridColumn:'1/-1' }}>
                <ReadOnlyField label="Total amount" value={fmt(total)} />
              </div>
              <SelectInput label="Status"      name="status"     value={form.status}     onChange={handleChange} error={errors.status}    options={STATUSES} />
              <SelectInput label="Created by"  name="createdBy"  value={form.createdBy}  onChange={handleChange} error={errors.createdBy} options={CREATED_BY} />
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary"   onClick={handleSubmit}>Submit Order</button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Confirm Delete Dialog
───────────────────────────────────────────── */
function ConfirmDialog({ onConfirm, onCancel }) {
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onCancel()}>
      <div className="modal" style={{ maxWidth: 420 }}>
        <div className="modal-header"><span className="modal-title">Confirm Delete</span></div>
        <div className="modal-body">
          <div style={{ display:'flex', gap:16, alignItems:'flex-start' }}>
            <div style={{
              width:48, height:48, borderRadius:12,
              background:'rgba(248,113,113,0.1)',
              border:'1px solid rgba(248,113,113,0.2)',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:22, flexShrink:0,
            }}>🗑️</div>
            <div>
              <div style={{ fontFamily:'var(--font-display)', fontSize:16, fontWeight:700, color:'var(--text-1)', marginBottom:6 }}>Delete this order?</div>
              <div style={{ fontSize:13, color:'var(--text-3)', lineHeight:1.6 }}>This action cannot be undone. The order will be permanently removed.</div>
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
          <button className="btn btn-danger"    onClick={onConfirm}>Delete Permanently</button>
        </div>
      </div>
    </div>
  );
}

const COLS = ['Order ID','Customer','Email','Product','Qty','Unit Price','Total','Status','Created By','Date'];

/* ─────────────────────────────────────────────
   Main Page
───────────────────────────────────────────── */
export default function CustomerOrders() {
  const { orders, addOrder, updateOrder, deleteOrder } = useOrders();
  const [showForm,  setShowForm]  = useState(false);
  const [editOrder, setEditOrder] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [ctxMenu,   setCtxMenu]   = useState(null);
  const ctxRef = useRef();

  useEffect(() => {
    const close = e => { if (ctxRef.current && !ctxRef.current.contains(e.target)) setCtxMenu(null); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const handleSubmit = useCallback((data) => {
    if (editOrder) {
      updateOrder(editOrder._id || editOrder.id, data);
      setEditOrder(null);
    } else {
      addOrder(data);
      setShowForm(false);
    }
  }, [editOrder, updateOrder, addOrder]);

  const totalRevenue = orders.reduce((s, o) => s + (o.totalAmount || 0), 0);

  return (
    <div style={{ padding:'32px', minHeight:'100vh' }}>

      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Customer Orders</h1>
          <p className="page-subtitle">{orders.length} orders · Total revenue {fmt(totalRevenue)}</p>
        </div>
        <button className="btn btn-primary anim-fade-up" onClick={() => setShowForm(true)}>
          + Create Order
        </button>
      </div>

      {/* Table */}
      <div className="card anim-fade-up" style={{ animationDelay:'0.15s', overflow:'hidden' }}>
        {orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <div className="empty-title">No orders yet</div>
            <div className="empty-desc">Create your first customer order to start<br/>building your analytics dashboard.</div>
            <button className="btn btn-primary" onClick={() => setShowForm(true)}>Create First Order</button>
          </div>
        ) : (
          <div style={{ overflowX:'auto' }}>
            <table className="data-table">
              <thead>
                <tr>{COLS.map(c => <th key={c}>{c}</th>)}<th>Actions</th></tr>
              </thead>
              <tbody>
                {orders.map((o, i) => (
                  <tr key={o._id || o.id} className="anim-fade-up" style={{ animationDelay:`${0.04 * i}s` }}>
                    <td>
                      <span style={{ fontFamily:'var(--font-mono)', fontSize:12, color:'var(--brand-1)', background:'rgba(110,231,183,0.08)', padding:'2px 8px', borderRadius:6 }}>
                        {o.orderId}
                      </span>
                    </td>
                    <td style={{ fontWeight:600, color:'var(--text-1)' }}>{o.firstName} {o.lastName}</td>
                    <td style={{ color:'var(--text-3)' }}>{o.email}</td>
                    <td style={{ maxWidth:160, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{o.product}</td>
                    <td style={{ textAlign:'center' }}>{o.quantity}</td>
                    <td>{fmt(o.unitPrice)}</td>
                    <td style={{ fontWeight:700, color:'var(--brand-1)' }}>{fmt(o.totalAmount)}</td>
                    <td>{statusBadge(o.status)}</td>
                    <td style={{ color:'var(--text-3)', whiteSpace:'nowrap' }}>{o.createdBy}</td>
                    <td style={{ color:'var(--text-3)', fontSize:12, whiteSpace:'nowrap' }}>{fmtDate(o.createdAt)}</td>
                    <td>
                      <button className="btn-icon" style={{ fontSize:18 }}
                        onClick={e => { e.stopPropagation(); setCtxMenu({ id: o._id||o.id, x: e.clientX, y: e.clientY, order: o }); }}>
                        ⋯
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Context menu */}
      {ctxMenu && (
        <div ref={ctxRef} className="ctx-menu" style={{ top: ctxMenu.y, left: ctxMenu.x }}>
          <div className="ctx-item" onClick={() => { setEditOrder(ctxMenu.order); setCtxMenu(null); }}>
            ✏️ Edit Order
          </div>
          <div className="ctx-item danger" onClick={() => { setConfirmId(ctxMenu.id); setCtxMenu(null); }}>
            🗑️ Delete
          </div>
        </div>
      )}

      {/* Modals */}
      {showForm && (
        <OrderForm
          key="create"
          initial={null}
          onSubmit={handleSubmit}
          onClose={() => setShowForm(false)}
        />
      )}
      {editOrder && (
        <OrderForm
          key={editOrder._id || editOrder.id}
          initial={editOrder}
          onSubmit={handleSubmit}
          onClose={() => setEditOrder(null)}
        />
      )}
      {confirmId && (
        <ConfirmDialog
          onConfirm={() => { deleteOrder(confirmId); setConfirmId(null); }}
          onCancel={() => setConfirmId(null)}
        />
      )}
    </div>
  );
}