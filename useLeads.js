import { useState, useEffect, useCallback } from "react";
import { STORAGE_KEY, SAMPLE_LEADS } from "../data/constants";

export function useLeads() {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const r = await window.storage.get(STORAGE_KEY);
        setLeads(r?.value ? JSON.parse(r.value) : SAMPLE_LEADS);
      } catch {
        setLeads(SAMPLE_LEADS);
      }
    }
    load();
  }, []);

  const persist = useCallback(async (updated) => {
    setLeads(updated);
    try {
      await window.storage.set(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // storage unavailable — state still updates in memory
    }
  }, []);

  function addLead(data) {
    const lead = {
      ...data,
      id: Date.now().toString(),
      value: Number(data.value) || 0,
      createdAt: new Date().toISOString(),
      notes: [],
    };
    persist([lead, ...leads]);
    return lead;
  }

  function updateStatus(id, status) {
    persist(leads.map((l) => (l.id === id ? { ...l, status } : l)));
  }

  function addNote(id, text) {
    const note = { text, date: new Date().toISOString() };
    persist(
      leads.map((l) =>
        l.id === id ? { ...l, notes: [note, ...(l.notes || [])] } : l
      )
    );
    return note;
  }

  function deleteLead(id) {
    persist(leads.filter((l) => l.id !== id));
  }

  return { leads, addLead, updateStatus, addNote, deleteLead };
}
