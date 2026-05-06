import React, { useState } from 'react';

export function Inventory({ products }) {
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [expandedRow, setExpandedRow] = useState(null);

  const filtered = products.filter(p => {
    const avail = p.onHand - p.reserved;
    const status = avail === 0 ? 'Out of Stock' : avail < p.threshold ? 'Low Stock' : 'In Stock';
    const matchSearch = p.sku.toLowerCase().includes(search.toLowerCase()) || p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = !cat || p.category === cat;
    const matchStatus = !statusFilter || status === statusFilter;
    return matchSearch && matchCat && matchStatus;
  });

  return (
    <div className="page active">
      <div className="page-header">
        <div className="page-header-left">
          <h2>Inventory</h2>
          <p>All products — click a row to view bin breakdown</p>
        </div>
      </div>
      <div className="filter-bar">
        <input className="search-input" placeholder="Search SKU, product name..." value={search} onChange={e => setSearch(e.target.value)} />
        <select className="filter-select" value={cat} onChange={e => setCat(e.target.value)}>
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Packaging">Packaging</option>
          <option value="Raw Materials">Raw Materials</option>
          <option value="Chemicals">Chemicals</option>
        </select>
        <select className="filter-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="">All Status</option>
          <option value="In Stock">In Stock</option>
          <option value="Low Stock">Low Stock</option>
          <option value="Out of Stock">Out of Stock</option>
        </select>
      </div>
      <div className="card" style={{ padding: 0 }}>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>SKU</th><th>Product Name</th><th>Category</th>
                <th>On Hand</th><th>Reserved</th><th>Available</th>
                <th>Threshold</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => {
                const avail = p.onHand - p.reserved;
                const status = avail === 0 ? 'Out of Stock' : avail < p.threshold ? 'Low Stock' : 'In Stock';
                const badgeCls = avail === 0 ? 'badge-red' : avail < p.threshold ? 'badge-amber' : 'badge-green';
                const isExpanded = expandedRow === p.id;
                
                return (
                  <React.Fragment key={p.id}>
                    <tr onClick={() => setExpandedRow(isExpanded ? null : p.id)}>
                      <td className="mono">{p.sku}</td>
                      <td className="primary">{p.name}</td>
                      <td><span className="badge badge-gray">{p.category}</span></td>
                      <td className="mono">{p.onHand}</td>
                      <td className="mono" style={{ color: 'var(--amber)' }}>{p.reserved}</td>
                      <td className="mono" style={{ color: 'var(--green)' }}>{avail}</td>
                      <td className="mono">{p.threshold}</td>
                      <td><span className={`badge ${badgeCls}`}>{status}</span></td>
                    </tr>
                    {isExpanded && (
                      <tr className="expanded-row">
                        <td colSpan="8">
                          <div className="expanded-content">
                            <div style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: 'var(--text-muted)', letterSpacing: '2px', marginBottom: '6px' }}>BIN LOCATIONS</div>
                            <div className="bin-chips">
                              {p.bins.length ? p.bins.map((b, idx) => (
                                <div key={idx} className="bin-chip"><strong>{b.code}</strong> — {b.qty} {p.unit}</div>
                              )) : <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>No bins assigned</span>}
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
