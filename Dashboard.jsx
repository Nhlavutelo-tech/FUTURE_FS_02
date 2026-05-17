import { useState } from "react";
import { STATUSES } from "../data/constants";
import { formatCurrency, timeAgo } from "../utils/helpers";
import { Avatar, Badge } from "./ui";

export function Dashboard({ leads, onSelectLead }) {
  const [aiLoading, setAiLoading] = useState(false);
  const [aiInsight, setAiInsight] = useState("");

  const stats = {
    total:    leads.length,
    newCount: leads.filter((l) => l.status === "new").length,
    converted: leads.filter((l) => l.status === "converted").length,
    pipeline: leads
      .filter((l) => !["lost", "converted"].includes(l.status))
      .reduce((sum, l) => sum + l.value, 0),
    convRate: leads.length
      ? Math.round((leads.filter((l) => l.status === "converted").length / leads.length) * 100)
      : 0,
  };

  async function getAiInsight() {
    setAiLoading(true);
    setAiInsight("");
    try {
      const summary = leads
        .map((l) => `${l.name} (${l.company}) — Status: ${l.status}, Value: R${l.value}, Source: ${l.source}, Notes: ${l.notes?.map((n) => n.text).join("; ") || "none"}`)
        .join("\n");

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `You are a CRM business analyst. Analyze these leads and give 3–4 sharp, actionable insights. Be specific, brief, and business-focused. Format as bullet points starting with an emoji.\n\nLeads:\n${summary}`,
          }],
        }),
      });

      const data = await res.json();
      setAiInsight(data.content?.[0]?.text || "No insights available.");
    } catch {
      setAiInsight("Unable to load insights. Please try again.");
    }
    setAiLoading(false);
  }

  const STAT_TILES = [
    { label: "Total Leads",      value: stats.total,                      icon: "ti-users"          },
    { label: "New This Week",    value: stats.newCount,                   icon: "ti-user-plus"      },
    { label: "Conversion Rate",  value: `${stats.convRate}%`,             icon: "ti-trending-up"    },
    { label: "Pipeline Value",   value: formatCurrency(stats.pipeline),   icon: "ti-currency-dollar"},
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-header__title">Dashboard</h1>
        <p className="page-header__sub">Your pipeline at a glance</p>
      </div>

      <div className="stats-grid">
        {STAT_TILES.map((s) => (
          <div key={s.label} className="stat-card">
            <i className={`ti ${s.icon} stat-card__icon`} aria-hidden="true" />
            <div className="stat-card__value">{s.value}</div>
            <div className="stat-card__label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        {/* Recent leads */}
        <div className="card">
          <div className="card__header">Recent Leads</div>
          {leads.slice(0, 5).map((lead) => {
            const s = STATUSES[lead.status];
            return (
              <div key={lead.id} className="lead-row" onClick={() => onSelectLead(lead)}>
                <Avatar name={lead.name} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 500, fontSize: 14, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {lead.name}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>{lead.company}</div>
                </div>
                <Badge status={lead.status} label={s.label} bg={s.bg} color={s.color} />
              </div>
            );
          })}
        </div>

        {/* AI Insights */}
        <div className="card">
          <div className="card__header-row">
            <div className="card__header" style={{ marginBottom: 0 }}>AI Insights</div>
            <button className="btn-small" onClick={getAiInsight} disabled={aiLoading}>
              {aiLoading
                ? <><i className="ti ti-loader spin" /> Analyzing…</>
                : <><i className="ti ti-sparkles" /> Analyze</>}
            </button>
          </div>

          {!aiInsight && !aiLoading && (
            <p className="ai-placeholder">
              Click "Analyze" to get AI-powered insights about your leads, pipeline trends, and follow-up recommendations.
            </p>
          )}
          {aiLoading  && <div className="ai-loading">Analyzing your pipeline…</div>}
          {aiInsight  && <div className="ai-result">{aiInsight}</div>}
        </div>
      </div>

      {/* Status overview */}
      <div className="card" style={{ marginTop: 24 }}>
        <div className="card__header">Status Overview</div>
        <div className="status-overview">
          {Object.entries(STATUSES).map(([key, s]) => {
            const count = leads.filter((l) => l.status === key).length;
            const pct   = leads.length ? Math.round((count / leads.length) * 100) : 0;
            return (
              <div key={key} className="status-tile" style={{ background: s.bg }}>
                <div className="status-tile__count"  style={{ color: s.color }}>{count}</div>
                <div className="status-tile__label"  style={{ color: s.color }}>{s.label}</div>
                <div className="status-tile__bar-track">
                  <div className="status-tile__bar-fill" style={{ width: `${pct}%`, background: s.dot }} />
                </div>
                <div className="status-tile__pct" style={{ color: s.color }}>{pct}%</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
