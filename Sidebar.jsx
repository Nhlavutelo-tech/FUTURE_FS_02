export function Sidebar({ view, setView, onAddClick }) {
  const navItems = [
    { id: "dashboard", icon: "ti-layout-dashboard", label: "Dashboard" },
    { id: "leads",     icon: "ti-users",             label: "Leads"     },
    { id: "pipeline",  icon: "ti-chart-bar",          label: "Pipeline"  },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__brand-icon">⬡</div>
        <span className="sidebar__brand-name">LeadFlow</span>
      </div>

      <nav className="sidebar__nav">
        {navItems.map(({ id, icon, label }) => (
          <button
            key={id}
            className={`nav-btn ${view === id ? "nav-btn--active" : ""}`}
            onClick={() => setView(id)}
          >
            <i className={`ti ${icon}`} style={{ fontSize: 16 }} aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar__bottom">
        <button className="btn-add" onClick={onAddClick}>
          <i className="ti ti-plus" aria-hidden="true" />
          Add Lead
        </button>
      </div>
    </aside>
  );
}
