import { useState } from 'react';

export function CycleCount({ products, cycleBins, handleSubmitCount, handleApproveAdj, handleRejectAdj }) {
  const [counts, setCounts] = useState({});

  return (
    <div className="page active">
      <div className="page-header">
        <div className="page-header-left">
          <h2>Cycle Count</h2>
          <p>Physical verification and stock adjustment workflows</p>
        </div>
      </div>
      <div>
        {cycleBins.map((b, i) => {
          const p = products.find(x => x.id === b.productId);
          const variance = b.physicalQty !== null ? b.physicalQty - b.systemQty : null;
          const varClass = variance === null ? 'pending' : variance === 0 ? 'zero' : 'positive';
          const varDisplay = variance === null ? '—' : (variance > 0 ? `+${variance}` : `${variance}`);

          let statusBadge = '';
          if (b.status === 'pending') statusBadge = <span className="badge badge-gray">PENDING COUNT</span>;
          else if (b.status === 'match') statusBadge = <span className="badge badge-green">NO VARIANCE</span>;
          else if (b.status === 'variance') statusBadge = <span className="badge badge-red">VARIANCE DETECTED</span>;
          else if (b.status === 'approved') statusBadge = <span className="badge badge-green">APPROVED</span>;
          else if (b.status === 'rejected') statusBadge = <span className="badge badge-amber">RECOUNT REQUESTED</span>;

          return (
            <div key={i} className="count-bin-card">
              <div className="count-bin-header">
                <div>
                  <div className="count-bin-code">{b.code}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>{b.warehouse} · {p ? p.name : '—'} · {p ? p.sku : '—'}</div>
                </div>
                {statusBadge}
              </div>

              <div className="count-entry" style={{ borderTop: '1px solid var(--border)', paddingTop: '10px' }}>
                <div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--text-muted)', letterSpacing: '1px' }}>SYSTEM QTY</div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: '16px', color: 'var(--text-primary)', fontWeight: 700 }}>{b.systemQty}</div>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--text-muted)', letterSpacing: '1px' }}>PHYSICAL COUNT</div>
                  {b.status === 'pending' || b.status === 'rejected' ? (
                    <input className="inline-qty" type="number" placeholder="Enter..." min="0" value={counts[i] || ''} onChange={e => setCounts({ ...counts, [i]: e.target.value })} />
                  ) : (
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '16px', color: 'var(--amber)', fontWeight: 700 }}>{b.physicalQty !== null ? b.physicalQty : '—'}</div>
                  )}
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--text-muted)', letterSpacing: '1px' }}>VARIANCE</div>
                  <div className={`count-variance ${varClass}`}>{varDisplay}</div>
                </div>
                <div>
                  {b.status === 'pending' || b.status === 'rejected' ? (
                    <button className="btn btn-secondary btn-sm" onClick={() => { handleSubmitCount(i, parseInt(counts[i])); setCounts({ ...counts, [i]: '' }); }}>Submit Count</button>
                  ) : b.status === 'variance' ? (
                    <>
                      <button className="btn btn-primary btn-sm" onClick={() => handleApproveAdj(i)} style={{ marginRight: '4px' }}>✓ Approve</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleRejectAdj(i)}>↺ Recount</button>
                    </>
                  ) : null}
                </div>
                <div></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
