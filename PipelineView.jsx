import { STATUSES } from "../data/constants";
import { formatCurrency } from "../utils/helpers";
import { Avatar } from "./ui";

const STATUS_ORDER = ["new", "contacted", "qualified", "converted", "lost"];

export function PipelineView({ leads, onUpdateStatus }) {
  function advance(lead) {
    const advanceable = ["new", "contacted", "qualified"];
    const idx = advanceable.indexOf(lead.status);
    if (idx === -1) return;
    const next = idx < advanceable.length - 1 ? advanceable[idx + 1] : "converted";
    onUpdateStatus(lead.id, next);
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-header__title">Pipeline</h1>
        <p className="page-header__sub">Kanban view — advance leads through each stage</p>
      </div>

      <div className="pipeline-columns">
        {STATUS_ORDER.map((key) => {
          const s           = STATUSES[key];
          const stageLeads  = leads.filter((l) => l.status === key);
          const canAdvance  = !["converted", "lost"].includes(key);

          return (
            <div key={key} className="pipeline-col">
              <div className="pipeline-col__header">
                <div className="pipeline-col__dot" style={{ background: s.dot }} />
                <span className="pipeline-col__label">{s.label}</span>
                <span className="pipeline-col__count">{stageLeads.length}</span>
              </div>

              <div className="pipeline-col__cards">
                {stageLeads.map((lead) => (
                  <div key={lead.id} className="pipeline-card">
                    <div className="pipeline-card__top">
                      <Avatar name={lead.name} />
                      <div className="pipeline-card__meta">
                        <div className="pipeline-card__name">{lead.name}</div>
                        <div className="pipeline-card__company">{lead.company}</div>
                      </div>
                    </div>
                    <div className="pipeline-card__value">{formatCurrency(lead.value)}</div>
                    {canAdvance && (
                      <button className="btn-small" style={{ fontSize: 11, padding: "3px 8px" }} onClick={() => advance(lead)}>
                        <i className="ti ti-arrow-right" style={{ fontSize: 11 }} aria-hidden="true" />
                        Advance
                      </button>
                    )}
                  </div>
                ))}

                {stageLeads.length === 0 && (
                  <div className="pipeline-col__empty">Empty</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
