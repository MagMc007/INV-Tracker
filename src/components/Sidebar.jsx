export function Sidebar({ page, setPage, role, setRole, roles, alertBadge, resBadge }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-name">INV <span>Tracker</span></div>
      </div>

      <div className="nav-section-label">Operations</div>
      <div className={`nav-item ${page === 'dashboard' ? 'active' : ''}`} onClick={() => setPage('dashboard')}>
        <span className="nav-icon">⬡</span> Dashboard
        {alertBadge > 0 && <span className="nav-badge">{alertBadge}</span>}
      </div>
      <div className={`nav-item ${page === 'inventory' ? 'active' : ''}`} onClick={() => setPage('inventory')}>
        <span className="nav-icon">▦</span> Inventory
      </div>
      <div className={`nav-item ${page === 'receive' ? 'active' : ''}`} onClick={() => setPage('receive')}>
        <span className="nav-icon">↓</span> Receive Stock
      </div>
      <div className={`nav-item ${page === 'reservations' ? 'active' : ''}`} onClick={() => setPage('reservations')}>
        <span className="nav-icon">⊞</span> Reservations
        {resBadge > 0 && <span className="nav-badge">{resBadge}</span>}
      </div>

      <div className="nav-section-label">Compliance</div>
      <div className={`nav-item ${page === 'cyclecount' ? 'active' : ''}`} onClick={() => setPage('cyclecount')}>
        <span className="nav-icon">↺</span> Cycle Count
      </div>
      {role !== 'staff' && (
        <div className={`nav-item ${page === 'reports' ? 'active' : ''}`} onClick={() => setPage('reports')}>
          <span className="nav-icon">≡</span> Reports
        </div>
      )}

      <div className="sidebar-footer">
        <div className="role-switcher">
          <label>Active Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="manager">Inventory Manager</option>
            <option value="staff">Warehouse Staff</option>
            <option value="auditor">Auditor</option>
            <option value="admin">System Admin</option>
          </select>
        </div>
      </div>
    </aside>
  );
}
