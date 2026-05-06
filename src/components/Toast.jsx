export function ToastContainer({ toasts }) {
  return (
    <div className="toast-container" id="toast-container">
      {toasts.map((t) => {
        const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
        return (
          <div key={t.id} className={`toast ${t.type}`}>
            <span>{icons[t.type]}</span>
            {t.msg}
          </div>
        );
      })}
    </div>
  );
}
