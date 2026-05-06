export function Dashboard({ products, reservations, transactions }) {
  const available = products.reduce((s, p) => s + (p.onHand - p.reserved), 0);
  const total = products.reduce((s, p) => s + p.onHand, 0);
  const lowItems = products.filter(p => (p.onHand - p.reserved) < p.threshold);
  const lowCount = lowItems.length;
  const pendRes = reservations.filter(r => r.status === 'PENDING').length;
  const recent = [...transactions].slice(-7).reverse();

  return (
    <div className="page active" id="page-dashboard">
      <div className="page-header">
        <div className="page-header-left">
          <h2>Operations Overview</h2>
          <p>Real-time warehouse status — last updated just now</p>
        </div>
        <button className="btn btn-secondary btn-sm" onClick={() => window.location.reload()}>⟳ Refresh</button>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <span className="stat-icon">▦</span>
          <div className="stat-label">Total Products</div>
          <div className="stat-value">{products.length}</div>
          <div className="stat-sub">Across 3 categories</div>
        </div>
        <div className="stat-card green">
          <span className="stat-icon">⊕</span>
          <div className="stat-label">Total Stock Units</div>
          <div className="stat-value">{total.toLocaleString()}</div>
          <div className="stat-sub">Available + Reserved</div>
        </div>
        <div className="stat-card red">
          <span className="stat-icon">⚠</span>
          <div className="stat-label">Low Stock Alerts</div>
          <div className="stat-value">{lowCount}</div>
          <div className="stat-sub">Below reorder threshold</div>
        </div>
        <div className="stat-card blue">
          <span className="stat-icon">⊞</span>
          <div className="stat-label">Pending Reservations</div>
          <div className="stat-value">{pendRes}</div>
          <div className="stat-sub">Awaiting dispatch</div>
        </div>
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-title">Recent Activity <span>Last 7 events</span></div>
          <div>
            {recent.map(t => {
              const p = products.find(x => x.id === t.productId);
              const colors = { RECEIPT: 'receipt', DISPATCH: 'dispatch', TRANSFER: 'transfer', ADJUSTMENT: 'adjustment' };
              const labels = { RECEIPT: 'Stock Received', DISPATCH: 'Stock Dispatched', TRANSFER: 'Bin Transfer', ADJUSTMENT: 'Adjustment' };
              return (
                <div key={t.id} className="activity-item">
                  <div className={`activity-dot ${colors[t.type]}`}></div>
                  <div className="activity-main">
                    <div className="activity-action">{labels[t.type]} — {p ? p.name.substring(0, 30) + '...' : ''}</div>
                    <div className="activity-meta">{t.id} · {t.toBin || t.fromBin || '—'} · {t.qty} units · {t.user}</div>
                  </div>
                  <div className="activity-time">{t.ts.split(' ')[1]}</div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="card">
          <div className="card-title">Low Stock Alerts <span>Action required</span></div>
          <div>
            {lowItems.length > 0 ? lowItems.map(p => {
              const avail = p.onHand - p.reserved;
              const pct = Math.round((avail / p.threshold) * 100);
              const isAmber = pct > 40;
              return (
                <div key={p.id} className="low-stock-item">
                  <div className="low-stock-bar-wrap" style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '12px', color: 'var(--text-primary)', fontWeight: 500 }}>{p.name.substring(0, 28)}...</span>
                      <span className={`badge ${avail === 0 ? 'badge-red' : isAmber ? 'badge-amber' : 'badge-red'}`}>{avail === 0 ? 'OUT OF STOCK' : isAmber ? 'LOW' : 'CRITICAL'}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '3px' }}>
                      <span style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--text-muted)' }}>{p.sku}</span>
                      <span style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--text-muted)' }}>{avail}/{p.threshold}</span>
                    </div>
                    <div className="low-stock-bar-bg">
                      <div className={`low-stock-bar-fill ${isAmber ? 'amber' : ''}`} style={{ width: `${Math.min(pct, 100)}%` }}></div>
                    </div>
                  </div>
                </div>
              );
            }) : <div className="empty-state">All products above threshold ✓</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
