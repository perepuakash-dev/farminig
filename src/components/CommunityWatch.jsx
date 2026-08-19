import React, { useState } from "react";
import { Users, Plus, ThumbsUp } from "lucide-react";

export function CommunityWatch({ lang }) {
  const isTe = lang === "te";
  const [reports, setReports] = useState([
    {
      id: "rep-101",
      farmer: "Venkateswara Rao",
      location: "Rayalam, Bhimavaram",
      date: "2026-08-18",
      observation: "Water became slightly salty after recent shrimp pond water discharge near the main drainage channel.",
      status: "User Report",
      statusBadge: "badge-caution",
      likes: 14
    },
    {
      id: "rep-102",
      farmer: "Subba Raju",
      location: "Mogaltur Road, Narasapuram",
      date: "2026-08-17",
      observation: "Groundwater level dropped by ~15 cm over the last 10 days due to heavy borewell extraction.",
      status: "Verified",
      statusBadge: "badge-safe",
      likes: 22
    },
    {
      id: "rep-103",
      farmer: "Srinivasulu",
      location: "Yagarlapalli, Tadepalligudem",
      date: "2026-08-16",
      observation: "Godavari Western Canal water arrived on schedule! Borewell usage reduced for Paddy.",
      status: "Verified",
      statusBadge: "badge-safe",
      likes: 35
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newObs, setNewObs] = useState("");

  const handleAddReport = (e) => {
    e.preventDefault();
    if (!newObs) return;
    const newRep = {
      id: `rep-${Date.now()}`,
      farmer: "Palasani Raghavayya",
      location: "Tadepalligudem",
      date: new Date().toISOString().split("T")[0],
      observation: newObs,
      status: "User Report",
      statusBadge: "badge-caution",
      likes: 1
    };
    setReports([newRep, ...reports]);
    setNewObs("");
    setShowForm(false);
  };

  return (
    <div class="card" style={{ marginBottom: "1.5rem" }}>
      <div class="section-header">
        <div class="section-title">
          <Users size={24} color="var(--primary-blue)" />
          <div>
            <h3>{isTe ? "ప్రజా నీటి నిఘా (Community Water Watch)" : "Community Water Watch"}</h3>
            <p>{isTe ? "రైతులు తమ భూమిలోని నీటి నాణ్యత పరిశీలనలను పంచుకునే వేదిక." : "Crowdsourced water observations from farmers across West Godavari."}</p>
          </div>
        </div>
        <button class="btn-explain-why" onClick={() => setShowForm(!showForm)}>
          <Plus size={16} /> {isTe ? "సమాచారం నమోదు చేయండి" : "Submit Water Observation"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAddReport} style={{ background: "var(--bg-app)", padding: "1rem", borderRadius: "8px", marginBottom: "1rem" }}>
          <label style={{ fontSize: "0.85rem", fontWeight: 600 }}>Your Observation in West Godavari:</label>
          <textarea
            class="custom-select"
            rows="3"
            value={newObs}
            onChange={(e) => setNewObs(e.target.value)}
            placeholder="e.g. Salinity increased after canal closure, or groundwater depth changed..."
            style={{ width: "100%", marginTop: "6px", marginBottom: "8px" }}
          />
          <button type="submit" class="btn-explain-why" style={{ background: "var(--primary-blue)", color: "#FFF" }}>
            Submit Report
          </button>
        </form>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "1rem" }}>
        {reports.map((r) => (
          <div key={r.id} style={{ background: "var(--bg-app)", border: "1px solid var(--border-color)", borderRadius: "8px", padding: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
              <div>
                <strong>{r.farmer}</strong>
                <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginLeft: "0.5rem" }}>📍 {r.location} • {r.date}</span>
              </div>
              <span class={`badge ${r.statusBadge}`}>{r.status}</span>
            </div>
            <p style={{ fontSize: "0.88rem", color: "var(--text-main)", lineHeight: "1.4" }}>"{r.observation}"</p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "0.75rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
              <span><ThumbsUp size={14} style={{ display: "inline", marginRight: "4px" }} /> {r.likes} {isTe ? "మంది రైతులు నిర్ధారించారు" : "farmers found this helpful"}</span>
              <small style={{ color: "#94A3B8" }}>Indicative Community Observation</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
