import { useState } from 'react';

export function ReceiveStock({ products, handleConfirmReceipt, todayReceipts }) {
  const [scanVal, setScanVal] = useState('');
  const [scannedProduct, setScannedProduct] = useState(null);
  const [qty, setQty] = useState('');
  const [warehouse, setWarehouse] = useState('WH-ADAMA-01');
  const [notes, setNotes] = useState('');
  const [suggestedBin, setSuggestedBin] = useState(null);

  const handleScan = (val) => {
    setScanVal(val);
    if (!val || val.length < 5) {
      setScannedProduct(null);
      setSuggestedBin(null);
      return;
    }
    const p = products.find(x => x.sku === val.toUpperCase() || x.barcode === val);
    if (p) setScannedProduct(p);
    else setScannedProduct(null);
  };

  const suggestBin = () => {
    if (!scannedProduct) return;
    const bins = ['Z1-A3-R2-S1','Z2-A2-R3-S2','Z3-A1-R1-S3','Z1-A1-R4-S2'];
    const reasons = ['Optimal capacity — 78% utilization','Category match — adjacent SKUs','Nearest to receiving dock','Highest available capacity'];
    const idx = Math.floor(Math.random()*4);
    setSuggestedBin({ code: bins[idx], reason: reasons[idx] });
  };

  const confirm = () => {
    if (!scannedProduct) return;
    handleConfirmReceipt({ sku: scannedProduct.sku, qty: parseInt(qty), warehouse, notes, bin: suggestedBin?.code || 'Z1-A1-R1-S1' });
    setScanVal('');
    setScannedProduct(null);
    setQty('');
    setNotes('');
    setSuggestedBin(null);
  };

  return (
    <div className="page active">
      <div className="page-header">
        <div className="page-header-left">
          <h2>Receive Stock</h2>
          <p>Scan barcode or enter SKU to record inbound goods</p>
        </div>
      </div>
      <div className="two-col">
        <div>
          <div className="card">
            <div className="card-title">Barcode / SKU Scanner</div>
            <div className="scan-field-wrap">
              <span className="scan-icon scan-pulse">▤</span>
              <input className="scan-field" placeholder="Scan barcode or type SKU..." value={scanVal} onChange={e => handleScan(e.target.value)} autoComplete="off" />
            </div>
            {scannedProduct && (
              <div className="scan-result show">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span style={{ color: 'var(--green)', fontSize: '16px' }}>✓</span>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: '12px', color: 'var(--green)' }}>PRODUCT IDENTIFIED</span>
                </div>
                <div className="scan-result-grid">
                  <div className="scan-result-field"><label>SKU</label><span>{scannedProduct.sku}</span></div>
                  <div className="scan-result-field"><label>Product</label><span style={{ fontSize: '11px' }}>{scannedProduct.name}</span></div>
                  <div className="scan-result-field"><label>On Hand</label><span>{scannedProduct.onHand} {scannedProduct.unit}</span></div>
                  <div className="scan-result-field"><label>Available</label><span style={{ color: 'var(--green)' }}>{scannedProduct.onHand - scannedProduct.reserved} {scannedProduct.unit}</span></div>
                </div>
              </div>
            )}

            {scannedProduct && (
              <div>
                <div className="form-group">
                  <label className="form-label">Quantity Received</label>
                  <input className="form-input" type="number" min="1" placeholder="Enter quantity..." value={qty} onChange={e => setQty(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Destination Warehouse</label>
                  <select className="form-select" value={warehouse} onChange={e => setWarehouse(e.target.value)}>
                    <option value="WH-ADAMA-01">WH-ADAMA-01 — Main Warehouse</option>
                    <option value="WH-ADAMA-02">WH-ADAMA-02 — Cold Storage</option>
                    <option value="WH-ADAMA-03">WH-ADAMA-03 — Hazmat Zone</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Notes (optional)</label>
                  <textarea className="form-textarea" placeholder="Lot number, condition, supplier info..." value={notes} onChange={e => setNotes(e.target.value)}></textarea>
                </div>
                <button className="btn btn-secondary" style={{ marginBottom: '10px', width: '100%' }} onClick={suggestBin}>⊕ Suggest Put-Away Bin</button>
                {suggestedBin && (
                  <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--amber)', padding: '12px', marginBottom: '12px' }}>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--text-muted)', letterSpacing: '2px', marginBottom: '6px' }}>SUGGESTED BIN</div>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: '18px', color: 'var(--amber)', fontWeight: 700 }}>{suggestedBin.code}</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>{suggestedBin.reason}</div>
                  </div>
                )}
                <button className="btn btn-primary" style={{ width: '100%' }} onClick={confirm}>✓ Confirm Receipt</button>
              </div>
            )}
          </div>
        </div>
        <div>
          <div className="card" style={{ marginBottom: '16px' }}>
            <div className="card-title">Quick Reference — Valid SKUs</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--text-muted)', lineHeight: 2 }}>
              SKU-00101 · SKU-00102 · SKU-00103 · SKU-00104 · SKU-00105<br />
              SKU-00106 · SKU-00107 · SKU-00108 · SKU-00109 · SKU-00110
            </div>
          </div>
          <div className="card">
            <div className="card-title">Today's Receipts</div>
            <div>
              {todayReceipts.length === 0 ? (
                <div className="empty-state">No receipts yet today</div>
              ) : (
                todayReceipts.slice(0, 5).map((r, i) => (
                  <div key={i} className="activity-item">
                    <div className="activity-dot receipt"></div>
                    <div className="activity-main">
                      <div className="activity-action">{r.sku} — {r.qty} units</div>
                      <div className="activity-meta">{r.name.substring(0, 30)} → {r.bin}</div>
                    </div>
                    <div className="activity-time">{r.ts.substring(0, 5)}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
