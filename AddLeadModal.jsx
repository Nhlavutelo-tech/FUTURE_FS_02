import { useState } from "react";
import { SOURCES } from "../data/constants";

const EMPTY = { name: "", email: "", company: "", phone: "", source: "Website", value: "" };

export function AddLeadModal({ onAdd, onClose }) {
  const [form, setForm] = useState(EMPTY);

  function set(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleAdd() {
    if (!form.name || !form.email) return;
    onAdd(form);
    setForm(EMPTY);
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <span className="modal__title">New Lead</span>
          <button className="btn-icon" onClick={onClose}>
            <i className="ti ti-x" />
          </button>
        </div>

        <div className="form-grid">
          {[
            ["name",    "Full Name", "text" ],
            ["email",   "Email",     "email"],
            ["company", "Company",   "text" ],
            ["phone",   "Phone",     "text" ],
          ].map(([key, label, type]) => (
            <div key={key} className="form-field">
              <label className="form-label">{label}</label>
              <input
                type={type}
                value={form[key]}
                onChange={(e) => set(key, e.target.value)}
                className="input"
                placeholder={label}
              />
            </div>
          ))}

          <div className="form-field">
            <label className="form-label">Source</label>
            <select
              value={form.source}
              onChange={(e) => set("source", e.target.value)}
              className="input"
            >
              {SOURCES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>

          <div className="form-field">
            <label className="form-label">Deal Value (ZAR)</label>
            <input
              type="number"
              value={form.value}
              onChange={(e) => set("value", e.target.value)}
              className="input"
              placeholder="0"
            />
          </div>
        </div>

        <div className="modal__actions">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={handleAdd}>Add Lead</button>
        </div>
      </div>
    </div>
  );
}
