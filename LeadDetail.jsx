import { useState } from "react";
import { STATUSES } from "../data/constants";
import { formatCurrency, timeAgo } from "../utils/helpers";
import { Avatar } from "./ui";

export function LeadDetail({ lead, onUpdateStatus, onAddNote, onDelete, onClose }) {
  const [note, setNote] = useState("");

  function handleAddNote() {
    if (!note.trim()) return;
    onAddNote(lead.id, note.trim());
    setNote("");
  }

  const INFO_ROWS = [
    ["ti-mail",            lead.email                                              ],
    ["ti-phone",           lead.phone                                              ],
    ["ti-world",           lead.source                                             ],
    ["ti-currency-dollar", formatCurrency(lead.value)                             ],
    ["ti-calendar",        new Date(lead.createdAt).toLocaleDateString("en-ZA")   ],
  ];

  return (
    <div className="detail-panel">
      <div className="detail-panel__header">
        <div className="detail-panel__identity">
          <Avatar name={lead.name} size="lg" />
          <div>
            <div className="detail-panel__name">{lead.name}</div>
            <div className="detail-panel__company">{lead.company}</div>
          </div>
        </div>
        <button className="btn-icon" onClick={onClose}>
          <i className="ti ti-x" />
        </button>
      </div>

      {/* Contact info */}
      <div className="card" style={{ marginBottom: 16 }}>
        {INFO_ROWS.filter(([, val]) => val).map(([icon, val]) => (
          <div key={icon} className="detail-panel__info-row">
            <i className={`ti ${icon} detail-panel__info-icon`} aria-hidden="true" />
            <span>{val}</span>
          </div>
        ))}
      </div>

      {/* Status */}
      <div className="detail-panel__section">
        <div className="detail-panel__section-label">Update Status</div>
        <div className="detail-panel__status-btns">
          {Object.entries(STATUSES).map(([key, s]) => (
            <button
              key={key}
              className="btn-status"
              style={{
                background:   lead.status === key ? s.bg          : "transparent",
                color:        lead.status === key ? s.color        : "var(--color-text-secondary)",
                borderColor:  lead.status === key ? s.dot          : "var(--color-border-tertiary)",
              }}
              onClick={() => onUpdateStatus(lead.id, key)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Add note */}
      <div className="detail-panel__section">
        <div className="detail-panel__section-label">Add Note</div>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Write a follow-up note…"
          className="input input--full input--textarea"
        />
        <button className="btn-primary btn-full" onClick={handleAddNote}>
          Save Note
        </button>
      </div>

      {/* Notes history */}
      {lead.notes?.length > 0 && (
        <div className="detail-panel__section">
          <div className="detail-panel__section-label">
            Notes ({lead.notes.length})
          </div>
          {lead.notes.map((n, i) => (
            <div key={i} className="note-item">
              <p className="note-item__text">{n.text}</p>
              <div className="note-item__time">{timeAgo(n.date)}</div>
            </div>
          ))}
        </div>
      )}

      <button className="btn-danger" onClick={() => onDelete(lead.id)}>
        <i className="ti ti-trash" aria-hidden="true" />
        Remove Lead
      </button>
    </div>
  );
}

export function LeadDetailEmpty() {
  return (
    <div className="detail-panel detail-panel__empty">
      <div>
        <i className="ti ti-hand-click detail-panel__empty-icon" aria-hidden="true" />
        <span>Select a lead to view details</span>
      </div>
    </div>
  );
}
