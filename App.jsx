import { useState } from "react";
import { useLeads } from "./hooks/useLeads";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";
import { LeadsView } from "./components/LeadsView";
import { PipelineView } from "./components/PipelineView";
import { AddLeadModal } from "./components/AddLeadModal";
import { Toast } from "./components/ui";

// CSS is bundled separately as crm.css (or imported here if using a bundler):
// import "./styles/crm.css";

export default function App() {
  const { leads, addLead, updateStatus, addNote, deleteLead } = useLeads();

  const [view,      setView]      = useState("dashboard");
  const [showForm,  setShowForm]  = useState(false);
  const [toast,     setToast]     = useState(null);

  function showToast(msg, type = "success") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  function handleAddLead(data) {
    addLead(data);
    setShowForm(false);
    showToast("Lead added successfully");
  }

  function handleUpdateStatus(id, status) {
    updateStatus(id, status);
    showToast(`Status updated`);
  }

  function handleDeleteLead(id) {
    deleteLead(id);
    showToast("Lead removed", "danger");
  }

  function handleSelectLead(lead) {
    setView("leads");
  }

  return (
    <div className="crm-root">
      <h2 className="sr-only">LeadFlow — Mini CRM</h2>

      <Toast msg={toast?.msg} type={toast?.type} />

      <Sidebar view={view} setView={setView} onAddClick={() => setShowForm(true)} />

      <main className="crm-main">
        {view === "dashboard" && (
          <Dashboard leads={leads} onSelectLead={handleSelectLead} />
        )}
        {view === "leads" && (
          <LeadsView
            leads={leads}
            onUpdateStatus={handleUpdateStatus}
            onAddNote={addNote}
            onDeleteLead={handleDeleteLead}
          />
        )}
        {view === "pipeline" && (
          <PipelineView leads={leads} onUpdateStatus={handleUpdateStatus} />
        )}
      </main>

      {showForm && (
        <AddLeadModal onAdd={handleAddLead} onClose={() => setShowForm(false)} />
      )}
    </div>
  );
}
