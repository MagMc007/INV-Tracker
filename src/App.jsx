import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { Dashboard } from './components/Dashboard';
import { Inventory } from './components/Inventory';
import { ReceiveStock } from './components/ReceiveStock';
import { Reservations } from './components/Reservations';
import { CycleCount } from './components/CycleCount';
import { Reports } from './components/Reports';
import { ToastContainer } from './components/Toast';
import { initialProducts, initialReservations, initialTransactions, initialAuditLogs, initialCycleBins, roles } from './data/mockData';

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [role, setRole] = useState('manager');
  const [products, setProducts] = useState(initialProducts);
  const [reservations, setReservations] = useState(initialReservations);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [auditLogs, setAuditLogs] = useState(initialAuditLogs);
  const [cycleBins, setCycleBins] = useState(initialCycleBins);
  const [todayReceipts, setTodayReceipts] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [nextResId, setNextResId] = useState(5);
  const [nextTxnId, setNextTxnId] = useState(213);

  const showToast = (msg, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3200);
  };

  const getPageTitleAndCrumb = () => {
    const titles = {
      dashboard: ['Dashboard', '/ Overview'],
      inventory: ['Inventory', '/ Stock Levels'],
      receive: ['Receive Stock', '/ Scan & Receive'],
      reservations: ['Reservations', '/ Dispatch Management'],
      cyclecount: ['Cycle Count', '/ Physical Verification'],
      reports: ['Reports', '/ Analytics & Compliance']
    };
    return titles[page];
  };

  const [title, crumb] = getPageTitleAndCrumb();

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    if (newRole === 'staff' && page === 'reports') {
      setPage('dashboard');
    }
    showToast(`Role switched to ${roles[newRole].badge}`, 'info');
  };

  const addAuditLog = (action, entity, entityId, oldVal, newVal) => {
    const newLog = {
      id: `AUD-005${String(auditLogs.length + 1).padStart(2, '0')}`,
      action, entity, entityId, oldVal, newVal,
      user: roles[role].name, ip: '192.168.1.10',
      ts: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setAuditLogs([newLog, ...auditLogs]);
  };

  const handleConfirmReceipt = (data) => {
    const { sku, qty, warehouse, notes, bin } = data;
    const pIndex = products.findIndex(p => p.sku === sku);
    if (pIndex === -1) return;
    const p = { ...products[pIndex] };
    const oldQty = p.onHand;
    p.onHand += qty;
    
    const binIndex = p.bins.findIndex(b => b.code === bin);
    if (binIndex !== -1) {
      p.bins[binIndex].qty += qty;
    } else {
      p.bins.push({ code: bin, qty });
    }

    const newProducts = [...products];
    newProducts[pIndex] = p;
    setProducts(newProducts);

    const txnId = `TXN-002${nextTxnId}`;
    setNextTxnId(prev => prev + 1);
    setTransactions(prev => [...prev, {
      id: txnId, type: 'RECEIPT', productId: p.id, qty, fromBin: null, toBin: bin, user: roles[role].name, ts: new Date().toISOString().replace('T', ' ').substring(0, 16)
    }]);

    setTodayReceipts(prev => [{ sku: p.sku, name: p.name, qty, bin, wh: warehouse, ts: new Date().toLocaleTimeString() }, ...prev]);
    showToast(`Receipt confirmed — ${qty} × ${p.name.substring(0, 25)}`, 'success');
    addAuditLog('STOCK_RECEIPT', 'stock_balances', p.id, `qty_on_hand: ${oldQty}`, `qty_on_hand: ${p.onHand}`);
  };

  const handleCreateReservation = (productId, qty, orderRef) => {
    const p = products.find(x => x.id === productId);
    const avail = p.onHand - p.reserved;
    if (qty > avail) {
      showToast('Reservation rejected — insufficient available stock', 'error');
      return `⚠ Insufficient stock — only ${avail} ${p.unit} available (${p.reserved} already reserved)`;
    }
    if (reservations.find(r => r.orderRef === orderRef)) {
      return `⚠ Order reference ${orderRef} already exists`;
    }

    const newProducts = products.map(x => x.id === productId ? { ...x, reserved: x.reserved + qty } : x);
    setProducts(newProducts);

    setReservations(prev => [...prev, {
      id: nextResId, orderRef, productId, qty, status: 'PENDING', reservedBy: roles[role].name, createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    }]);
    setNextResId(prev => prev + 1);
    showToast(`Reservation created — ${qty} × ${p.name.substring(0, 25)} (${orderRef})`, 'success');
    addAuditLog('RESERVATION_CREATED', 'reservations', nextResId, '—', `qty_reserved: ${qty}`);
    return null;
  };

  const handleDispatchOrder = (resId) => {
    const res = reservations.find(r => r.id === resId);
    if (!res || res.status !== 'PENDING') return;
    const pIndex = products.findIndex(x => x.id === res.productId);
    const p = { ...products[pIndex] };
    const oldQty = p.onHand;
    
    const newRes = reservations.map(r => r.id === resId ? { ...r, status: 'FULFILLED' } : r);
    setReservations(newRes);

    p.onHand -= res.qty;
    p.reserved -= res.qty;
    
    const srcBin = p.bins[0]?.code || 'Z1-A1-R1-S1';
    if (p.bins[0]) p.bins[0].qty -= res.qty;

    const newProducts = [...products];
    newProducts[pIndex] = p;
    setProducts(newProducts);

    const txnId = `TXN-002${nextTxnId}`;
    setNextTxnId(prev => prev + 1);
    setTransactions(prev => [...prev, {
      id: txnId, type: 'DISPATCH', productId: p.id, qty: res.qty, fromBin: srcBin, toBin: null, user: roles[role].name, ts: new Date().toISOString().replace('T', ' ').substring(0, 16)
    }]);

    showToast(`Order ${res.orderRef} dispatched — ${res.qty} × ${p.name.substring(0, 20)}`, 'success');
    addAuditLog('STOCK_DISPATCH', 'stock_balances', p.id, `qty_on_hand: ${oldQty}`, `qty_on_hand: ${p.onHand}`);
  };

  const handleCancelReservation = (resId) => {
    const res = reservations.find(r => r.id === resId);
    if (!res || res.status !== 'PENDING') return;
    
    const newRes = reservations.map(r => r.id === resId ? { ...r, status: 'CANCELLED' } : r);
    setReservations(newRes);

    setProducts(products.map(p => p.id === res.productId ? { ...p, reserved: p.reserved - res.qty } : p));
    showToast(`Reservation ${res.orderRef} cancelled — stock released`, 'warning');
  };

  const handleSubmitCount = (index, val) => {
    if (isNaN(val) || val < 0) { showToast('Enter a valid physical count', 'error'); return; }
    const newBins = [...cycleBins];
    newBins[index] = { ...newBins[index], physicalQty: val, status: val === newBins[index].systemQty ? 'match' : 'variance' };
    setCycleBins(newBins);
    showToast(val === newBins[index].systemQty ? 'Count matches — no adjustment needed ✓' : `Variance of ${val - newBins[index].systemQty} detected — awaiting approval`, val === newBins[index].systemQty ? 'success' : 'warning');
  };

  const handleApproveAdj = (index) => {
    const b = cycleBins[index];
    const pIndex = products.findIndex(x => x.id === b.productId);
    const p = { ...products[pIndex] };
    const diff = b.physicalQty - b.systemQty;
    const oldQty = p.onHand;
    p.onHand += diff;
    
    const binIndex = p.bins.findIndex(x => x.code === b.code);
    if (binIndex !== -1) p.bins[binIndex].qty = b.physicalQty;

    const newProducts = [...products];
    newProducts[pIndex] = p;
    setProducts(newProducts);

    const newBins = [...cycleBins];
    newBins[index] = { ...b, systemQty: b.physicalQty, status: 'approved' };
    setCycleBins(newBins);

    showToast(`Adjustment approved — ${p.name.substring(0, 25)} updated to ${b.physicalQty}`, 'success');
    addAuditLog('CYCLE_COUNT_APPROVED', 'stock_balances', p.id, `qty_on_hand: ${oldQty}`, `qty_on_hand: ${p.onHand}`);
  };

  const handleRejectAdj = (index) => {
    const newBins = [...cycleBins];
    newBins[index] = { ...newBins[index], status: 'rejected', physicalQty: null };
    setCycleBins(newBins);
    showToast('Recount requested — bin reset for re-verification', 'warning');
  };

  const alertBadge = products.filter(p => (p.onHand - p.reserved) < p.threshold).length;
  const resBadge = reservations.filter(r => r.status === 'PENDING').length;

  return (
    <>
      <Sidebar page={page} setPage={setPage} role={role} setRole={handleRoleChange} roles={roles} alertBadge={alertBadge} resBadge={resBadge} />
      <div className="main">
        <Topbar title={title} crumb={crumb} roles={roles} role={role} alertCount={alertBadge} showToast={showToast} />
        <div className="content">
          {page === 'dashboard' && <Dashboard products={products} reservations={reservations} transactions={transactions} />}
          {page === 'inventory' && <Inventory products={products} />}
          {page === 'receive' && <ReceiveStock products={products} handleConfirmReceipt={handleConfirmReceipt} todayReceipts={todayReceipts} />}
          {page === 'reservations' && <Reservations products={products} reservations={reservations} handleCreateReservation={handleCreateReservation} handleDispatchOrder={handleDispatchOrder} handleCancelReservation={handleCancelReservation} showToast={showToast} />}
          {page === 'cyclecount' && <CycleCount products={products} cycleBins={cycleBins} handleSubmitCount={handleSubmitCount} handleApproveAdj={handleApproveAdj} handleRejectAdj={handleRejectAdj} />}
          {page === 'reports' && <Reports products={products} transactions={transactions} auditLogs={auditLogs} showToast={showToast} />}
        </div>
      </div>
      <ToastContainer toasts={toasts} />
    </>
  );
}
