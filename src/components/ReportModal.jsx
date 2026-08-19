import React from "react";
import { Printer, X } from "lucide-react";

export function ReportModal({ isOpen, onClose, locationData, purityResult, riskResult, cropResult, lang }) {
  if (!isOpen) return null;

  const isTe = lang === "te";
  const dateStr = new Date().toLocaleDateString(isTe ? "te-IN" : "en-IN", {
    day: "numeric", month: "long", year: "numeric"
  });

  const farmerName = isTe ? "పలసాని రాఘవయ్య" : "Palasani Raghavayya";
  const locName = isTe ? locationData.teluguName : locationData.name;
  const district = isTe ? locationData.districtTelugu : locationData.district;

  const p = purityResult.rawParams;

  return (
    <div class="modal-overlay show" onClick={onClose}>
      <div class="modal-card" onClick={(e) => e.stopPropagation()}>
        <div class="modal-header-bar">
          <h4>Groundwater Quality & Farming Advisory Report</h4>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button class="btn-explain-why" onClick={() => window.print()}>
              <Printer size={16} /> Print / Save PDF
            </button>
            <button class="prompt-chip" onClick={onClose}>
              <X size={16} />
            </button>
          </div>
        </div>

        <div class="modal-body">
          <div class="printable-document" style={{ padding: "1rem", fontFamily: "'Inter', sans-serif" }}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "2px solid #15803D", paddingBottom: "1rem", marginBottom: "1.5rem" }}>
              <div>
                <h2 style={{ color: "#15803D", fontWeight: 800, margin: 0 }}>💧 AquaNexus</h2>
                <p style={{ color: "#16A34A", fontWeight: 600, fontSize: "0.85rem", margin: 0 }}>Smart Water. Thriving Life.</p>
                <h3 style={{ fontSize: "1.1rem", marginTop: "6px" }}>Groundwater Quality & Farming Advisory Report</h3>
              </div>
              <div style={{ textAlign: "right", fontSize: "0.82rem", color: "#4B6B58" }}>
                <div><strong>Farmer:</strong> {farmerName}</div>
                <div><strong>Location:</strong> {locName} ({district})</div>
                <div><strong>Testing Date:</strong> {dateStr}</div>
                <div><strong>Report ID:</strong> AQ-{locationData.id.toUpperCase()}-2026</div>
              </div>
            </div>

            {/* Score Banner */}
            <div style={{ background: "#F4FBF7", border: "1px solid #D1E7DD", borderRadius: "10px", padding: "1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <div>
                <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "#4B6B58" }}>WATER HEALTH INDEX</span>
                <div style={{ fontSize: "2.2rem", fontWeight: 800, color: "#15803D", lineHeight: 1 }}>
                  {purityResult.overallScore} / 100
                </div>
                <p style={{ fontSize: "0.85rem", marginTop: "4px" }}>{isTe ? purityResult.messageTe : purityResult.messageEn}</p>
              </div>
              <span class={`badge ${purityResult.statusBadgeClass}`} style={{ fontSize: "1rem", padding: "0.5rem 1.25rem" }}>
                {purityResult.status}
              </span>
            </div>

            {/* Table */}
            <h4 style={{ color: "#15803D", marginBottom: "0.75rem" }}>🧪 Water Quality Parameter Analysis</h4>
            <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "1.5rem", fontSize: "0.85rem" }}>
              <thead>
                <tr style={{ background: "#072E1B", color: "#FFF", textAlign: "left" }}>
                  <th style={{ padding: "8px 12px" }}>Parameter</th>
                  <th style={{ padding: "8px 12px" }}>Measured Value</th>
                  <th style={{ padding: "8px 12px" }}>Status</th>
                  <th style={{ padding: "8px 12px" }}>Recommended Range</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid #E2E8F0" }}>
                  <td style={{ padding: "8px 12px" }}><strong>pH Level</strong></td>
                  <td style={{ padding: "8px 12px" }}>{p.pH}</td>
                  <td style={{ padding: "8px 12px", color: "#16A34A", fontWeight: 700 }}>Good</td>
                  <td style={{ padding: "8px 12px" }}>6.5 – 8.5</td>
                </tr>
                <tr style={{ borderBottom: "1px solid #E2E8F0" }}>
                  <td style={{ padding: "8px 12px" }}><strong>TDS (Total Dissolved Solids)</strong></td>
                  <td style={{ padding: "8px 12px" }}>{p.TDS} mg/L</td>
                  <td style={{ padding: "8px 12px", color: p.TDS > 1000 ? "#DC2626" : "#16A34A", fontWeight: 700 }}>
                    {p.TDS > 1000 ? "High" : "Good"}
                  </td>
                  <td style={{ padding: "8px 12px" }}>&lt; 500 mg/L</td>
                </tr>
                <tr style={{ borderBottom: "1px solid #E2E8F0" }}>
                  <td style={{ padding: "8px 12px" }}><strong>Electrical Conductivity (EC)</strong></td>
                  <td style={{ padding: "8px 12px" }}>{p.EC} dS/m</td>
                  <td style={{ padding: "8px 12px", color: p.EC > 1.8 ? "#DC2626" : "#16A34A", fontWeight: 700 }}>
                    {p.EC > 1.8 ? "High" : "Good"}
                  </td>
                  <td style={{ padding: "8px 12px" }}>&lt; 1.0 dS/m</td>
                </tr>
                <tr style={{ borderBottom: "1px solid #E2E8F0" }}>
                  <td style={{ padding: "8px 12px" }}><strong>Salinity</strong></td>
                  <td style={{ padding: "8px 12px" }}>{p.salinity} ppt</td>
                  <td style={{ padding: "8px 12px", color: p.salinity > 1.5 ? "#DC2626" : "#16A34A", fontWeight: 700 }}>
                    {p.salinity > 1.5 ? "High" : "Good"}
                  </td>
                  <td style={{ padding: "8px 12px" }}>&lt; 0.5 ppt</td>
                </tr>
              </tbody>
            </table>

            {/* Recommended Crops */}
            <h4 style={{ color: "#15803D", marginBottom: "0.5rem" }}>🌾 Top Recommended Crops</h4>
            <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
              {cropResult.topCrops.map((c, idx) => (
                <div key={c.id} style={{ flex: 1, border: "1px solid #D1E7DD", borderRadius: "8px", padding: "0.85rem" }}>
                  <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>#{idx + 1} {isTe ? c.teluguName : c.name}</div>
                  <div style={{ fontSize: "0.78rem", color: "#16A34A", fontWeight: 600 }}>Score: {c.score}%</div>
                </div>
              ))}
            </div>

            <div style={{ background: "#FFFBEB", border: "1px solid #FCD34D", borderRadius: "6px", padding: "0.75rem", fontSize: "0.75rem", color: "#92400E" }}>
              <strong>Disclaimer:</strong> This report is generated based on sensor telemetry. Indicative results should not replace certified laboratory testing for high-stakes agricultural investment.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
