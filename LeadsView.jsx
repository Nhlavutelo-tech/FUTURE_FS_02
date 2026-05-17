import { useState } from "react";
import { STATUSES } from "../data/constants";
import { formatCurrency, timeAgo } from "../utils/helpers";
import { Avatar, Badge } from "./ui";
import { LeadDetail, LeadDetailEmpty } from "./LeadDetail";

export function LeadsView({ leads, onUpdateStatus, onAddNote, onDeleteLead }) {
  const [search,       setSearch]       = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedLead, setSelectedLead] = useState(null);

  function handleUpdateStatus(id, status) {
    onUpdateStatus(id, status);
    setSelectedLead((prev) => (prev?.id === id ? { ...prev, status } : prev));
  }

  function handleAddNote(id, text) {
    onAddNote(id, text);
    const note = { text, date: new Date().toISOString() };
    setSelectedLead((prev) =>
      prev?.id === id ? { ...prev, notes: [note, ...(prev.notes || [])] } : prev
    );
  }

  function handleDelete(id) {
    onDeleteLead(id);
    setSelectedLead(null);
  }

  const filtered = leads.filter((l) => {
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      l.name.toLowerCase().includes(q) ||
      l.email.toLowerCase().includes(q) ||
      l.company?.toLowerCase().includes(q);
    const matchStatus = filterStatus === "all" || l.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="leads-layout">
      {/* List pane */}
      <div className="leads-list">
        <div className="page-header">
          <h1 className="page-header__title">Leads</h1>
          <p className="page-header__sub">{filtered.length} lead{filtered.length !== 1 ? "s" : ""}</p>
        </div>

        <div className="leads-list__toolbar">
          <div className="search-wrap">
            <i className="ti ti-search search-icon" aria-hidden="true" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search leads…"
              className="input input--full input--search"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="input"
            style={{ minWidth: 130 }}
          >
            <option value="all">All Status</option>
            {Object.entries(STATUSES).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </div>

        {filtered.map((lead) => {
          const s = STATUSES[lead.status];
          return (
            <div
              key={lead.id}
              className={`lead-card ${selectedLead?.id === lead.id ? "lead-card--active" : ""}`}
              onClick={() => setSelectedLead(lead)}
            >
              <div className="lead-card__inner">
                <Avatar name={lead.name} size="lg" />
                <div className="lead-card__meta">
                  <div className="lead-card__name-row">
                    <span className="lead-card__name">{lead.name}</span>
                    <Badge status={lead.status} label={s.label} bg={s.bg} color={s.color} />
                  </div>
                  <div className="lead-card__sub">{lead.company} · {lead.email}</div>
                </div>
                <div className="lead-card__value">
                  <div className="lead-card__value-number">{formatCurrency(lead.value)}</div>
                  <div className="lead-card__value-time">{timeAgo(lead.createdAt)}</div>
                </div>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="leads-list__empty">No leads found</div>
        )}
      </div>

      {/* Detail pane */}
      {selectedLead ? (
        <LeadDetail
          lead={selectedLead}
          onUpdateStatus={handleUpdateStatus}
          onAddNote={handleAddNote}
          onDelete={handleDelete}
          onClose={() => setSelectedLead(null)}
        />
      ) : (
        <LeadDetailEmpty />
      )}
    </div>
  );
}
