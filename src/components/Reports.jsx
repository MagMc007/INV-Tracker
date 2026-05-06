import { useState } from 'react';

export function Reports({ products, transactions, auditLogs, showToast }) {
  const [tab, setTab] = useState('movement');
  const [movSearch, setMovSearch] = useState('');
  const [movType, setMovType] = useState('');

  const renderMovement = () => {
    const search = movSearch.toLowerCase();
    const colors = { RECEIPT: 'badge-green', DISPATCH: 'badge-amber', TRANSFER: 'badge-blue', ADJUSTMENT: 'badge-red' };
    const filtered = [...transactions].reverse().filter(t => {
      const p = products.find(x => x.id === t.productId);
      const matchSearch = !search || (p && (p.name.toLowerCase().includes(search) || p.sku.toLowerCase().includes(search)));
      const matchType = !movType || t.type === movType;
      return matchSearch && matchType;
    });

    return (
      <div>
        <div className="filter-bar">
          <input className="search-input" placeholder="Search product, SKU..." value={movSearch} onChange={e => setMovSearch(e.target.value)} style={{ width: '200px' }} />
          <select className="filter-select" value={movType} onChange={e => setMovType(e.target.value)}>
            <option value="">All Types</option>
            <option value="RECEIPT">Receipt</option>
            <option value="DISPATCH">Dispatch</option>
            <option value="TRANSFER">Transfer</option>
            <option value="ADJUSTMENT">Adjustment</option>
          </select>
        </div>
        <div className="card" style={{ padding: 0 }}>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Txn ID</th><th>Type</th><th>Product</th><th>SKU</th><th>Qty</th><th>From Bin</th><th>To Bin</th><th>Performed By</th><th>Timestamp</th></tr></thead>
              <tbody>
                {filtered.map(t => {
                  const p = products.find(x => x.id === t.productId);
                  return (
                    <tr key={t.id}>
                      <td className="mono">{t.id}</td>
                      <td><span className={`badge ${colors[t.type]}`}>{t.type}</span></td>
                      <td className="primary">{p ? p.name.substring(0, 25) + '...' : '—'}</td>
                      <td className="mono">{p ? p.sku : '—'}</td>
                      <td className="mono">{t.qty}</td>
                      <td className="mono">{t.fromBin || '—'}</td>
                      <td className="mono">{t.toBin || '—'}</td>
                      <td>{t.user}</td>
                      <td className="mono">{t.ts}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderLowStock = () => {
    const lowItems = products.filter(p => (p.onHand - p.reserved) < p.threshold);
    const outItems = products.filter(p => p.onHand === 0);
    const critItems = products.filter(p => p.onHand > 0 && (p.onHand - p.reserved) < p.threshold * 0.5);

    return (
      <div>
        <div className="three-col" style={{ marginBottom: '16px' }}>
          <div className="stat-card red"><span className="stat-icon">⚠</span><div className="stat-label">Low Stock Products</div><div className="stat-value">{lowItems.length}</div><div className="stat-sub">Below reorder threshold</div></div>
          <div className="stat-card red"><span className="stat-icon">✕</span><div className="stat-label">Out of Stock</div><div className="stat-value">{outItems.length}</div><div className="stat-sub">Zero on-hand quantity</div></div>
          <div className="stat-card"><span className="stat-icon">!</span><div className="stat-label">Critical (&lt; 50%)</div><div className="stat-value">{critItems.length}</div><div className="stat-sub">Immediate reorder required</div></div>
        </div>
        <div className="card" style={{ padding: 0 }}>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Product</th><th>SKU</th><th>Category</th><th>Available</th><th>Threshold</th><th>Deficit</th><th>Status</th></tr></thead>
              <tbody>
                {lowItems.map(p => {
                  const avail = p.onHand - p.reserved;
                  const deficit = p.threshold - avail;
                  const isCrit = avail < p.threshold * 0.5;
                  return (
                    <tr key={p.id}>
                      <td className="primary">{p.name}</td>
                      <td className="mono">{p.sku}</td>
                      <td><span className="badge badge-gray">{p.category}</span></td>
                      <td className="mono" style={{ color: avail === 0 ? 'var(--red)' : 'var(--amber)' }}>{avail}</td>
                      <td className="mono">{p.threshold}</td>
                      <td className="mono" style={{ color: 'var(--red)' }}>-{deficit}</td>
                      <td><span className={`badge ${avail === 0 ? 'badge-red' : isCrit ? 'badge-red' : 'badge-amber'}`}>{avail === 0 ? 'OUT OF STOCK' : isCrit ? 'CRITICAL' : 'LOW STOCK'}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderAuditLog = () => {
    const actionColors = {
      STOCK_RECEIPT: 'badge-green', STOCK_DISPATCH: 'badge-amber', STOCK_ADJUSTMENT: 'badge-red',
      RESERVATION_CREATED: 'badge-blue', RESERVATION_FULFILLED: 'badge-green', CYCLE_COUNT_APPROVED: 'badge-green',
      LOGIN_SUCCESS: 'badge-gray', LOGIN_FAILURE: 'badge-red', ROLE_CHANGE: 'badge-amber'
    };
    return (
      <div className="card" style={{ padding: 0 }}>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Audit ID</th><th>Action</th><th>Entity</th><th>Old Value</th><th>New Value</th><th>User</th><th>IP</th><th>Timestamp</th></tr></thead>
            <tbody>
              {auditLogs.map(a => (
                <tr key={a.id}>
                  <td className="mono">{a.id}</td>
                  <td><span className={`badge ${actionColors[a.action] || 'badge-gray'}`}>{a.action}</span></td>
                  <td className="mono">{a.entity}</td>
                  <td><span className="diff-old">{a.oldVal}</span></td>
                  <td><span className="diff-new">{a.newVal}</span></td>
                  <td>{a.user}</td>
                  <td className="mono">{a.ip}</td>
                  <td className="mono">{a.ts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="page active">
      <div className="page-header">
        <div className="page-header-left">
          <h2>Reports & Analytics</h2>
          <p>Inventory intelligence and compliance records</p>
        </div>
        <button className="btn btn-secondary btn-sm" onClick={() => showToast('Export started — file will download shortly', 'info')}>↓ Export PDF/Excel</button>
      </div>
      <div className="tabs">
        <div className={`tab ${tab === 'movement' ? 'active' : ''}`} onClick={() => setTab('movement')}>Movement History</div>
        <div className={`tab ${tab === 'lowstock' ? 'active' : ''}`} onClick={() => setTab('lowstock')}>Low Stock Report</div>
        <div className={`tab ${tab === 'audit' ? 'active' : ''}`} onClick={() => setTab('audit')}>Audit Log</div>
      </div>

      {tab === 'movement' && renderMovement()}
      {tab === 'lowstock' && renderLowStock()}
      {tab === 'audit' && renderAuditLog()}
    </div>
  );
}
