export function Topbar({ title, crumb, roles, role, alertCount, showToast }) {
  return (
    <div className="topbar">
      <div className="topbar-title">{title}</div>
      <div className="topbar-crumb">{crumb}</div>
      <div className="topbar-spacer"></div>
      <div className="topbar-user">
        <div className="notif-bell" onClick={() => showToast(`${alertCount} low-stock alerts require attention`, 'warning')}>
          🔔{alertCount > 0 && <span className="notif-dot">{alertCount}</span>}
        </div>
        <span className="user-name">{roles[role].name}</span>
        <span className="user-role-badge">{roles[role].badge}</span>
      </div>
    </div>
  );
}
