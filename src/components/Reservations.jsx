import React, { useState } from 'react';

export function Reservations({ products, reservations, handleCreateReservation, handleDispatchOrder, handleCancelReservation, showToast }) {
  const [productId, setProductId] = useState(products[0]?.id || '');
  const [qty, setQty] = useState('');
  const [orderRef, setOrderRef] = useState('');
  const [error, setError] = useState('');

  const create = () => {
    setError('');
    if (!qty || qty < 1) { setError('⚠ Please enter a valid quantity'); return; }
    if (!orderRef) { setError('⚠ Please enter an order reference'); return; }
    const err = handleCreateReservation(parseInt(productId), parseInt(qty), orderRef);
    if (err) { setError(err); }
    else { setQty(''); setOrderRef(''); }
  };

  return (
    <div className="page active">
      <div className="page-header">
        <div className="page-header-left">
          <h2>Reservations & Dispatch</h2>
          <p>Soft stock commitment and outbound order management</p>
        </div>
      </div>
      <div className="two-col" style={{ marginBottom: '16px' }}>
        <div className="card">
          <div className="card-title">Create Reservation</div>
          <div className="form-group">
            <label className="form-label">Product</label>
            <select className="form-select" value={productId} onChange={e => setProductId(e.target.value)}>
              {products.map(p => (
                <option key={p.id} value={p.id}>{p.sku} — {p.name.substring(0, 30)} ({p.onHand - p.reserved} avail)</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Quantity to Reserve</label>
            <input className="form-input" type="number" min="1" placeholder="Enter quantity..." value={qty} onChange={e => setQty(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Order Reference</label>
            <input className="form-input" placeholder="e.g. ORD-2026-0055" value={orderRef} onChange={e => setOrderRef(e.target.value)} />
          </div>
          {error && <div style={{ color: 'var(--red)', fontFamily: 'var(--mono)', fontSize: '11px', marginBottom: '10px' }}>{error}</div>}
          <button className="btn btn-primary" style={{ width: '100%' }} onClick={create}>⊞ Reserve Stock</button>
        </div>
        <div className="card">
          <div className="card-title">Reservation Rules</div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
            <div>▸ Only <span style={{ color: 'var(--amber)' }}>available quantity</span> can be reserved</div>
            <div>▸ Reserved qty reduces available, <em>not</em> on-hand</div>
            <div>▸ On dispatch, both on-hand and reserved decrease</div>
            <div>▸ Cancelled reservations restore available qty</div>
            <div style={{ marginTop: '12px', fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--border-bright)' }}>
              SERIALIZABLE isolation enforced at DB level<br />to prevent concurrent overselling
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div style={{ padding: '14px 18px 0', fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--text-secondary)', letterSpacing: '2px', textTransform: 'uppercase' }}>Active Reservations</div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Order Ref</th><th>Product</th><th>SKU</th><th>Reserved Qty</th><th>Status</th><th>Reserved By</th><th>Created</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {reservations.map(r => {
                const p = products.find(x => x.id === r.productId);
                const badgeCls = r.status === 'PENDING' ? 'badge-amber' : r.status === 'FULFILLED' ? 'badge-green' : 'badge-gray';
                return (
                  <tr key={r.id}>
                    <td className="mono">{r.orderRef}</td>
                    <td className="primary">{p ? p.name.substring(0, 28) + '...' : '—'}</td>
                    <td className="mono">{p ? p.sku : '—'}</td>
                    <td className="mono" style={{ color: 'var(--amber)' }}>{r.qty}</td>
                    <td><span className={`badge ${badgeCls}`}>{r.status}</span></td>
                    <td>{r.reservedBy}</td>
                    <td className="mono">{r.createdAt}</td>
                    <td>
                      {r.status === 'PENDING' ? (
                        <>
                          <button className="btn btn-success btn-sm" onClick={() => handleDispatchOrder(r.id)}>↑ Dispatch</button>
                          <button className="btn btn-danger btn-sm" style={{ marginLeft: '4px' }} onClick={() => handleCancelReservation(r.id)}>✕ Cancel</button>
                        </>
                      ) : (
                        <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--mono)', fontSize: '10px' }}>{r.status}</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
