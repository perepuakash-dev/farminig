import React, { useState } from "react";
import { LOCATIONS_DATA } from "../data/locationsData";
import { PurityEngine } from "../engines/purityEngine";
import { RiskEngine } from "../engines/riskEngine";

export function LocationMatrix({ onSelectLocation, lang }) {
  const [searchTerm, setSearchTerm] = useState("");
  const isTe = lang === "te";

  const rows = Object.keys(LOCATIONS_DATA)
    .map(key => {
      const loc = LOCATIONS_DATA[key];
      const purity = PurityEngine.calculatePurityScore(loc);
      const risk = RiskEngine.assessAquacultureRisk(loc, purity);
      return { loc, purity, risk };
    })
    .filter(({ loc }) => {
      if (!searchTerm) return true;
      const term = searchTerm.toLowerCase();
      return (
        loc.name.toLowerCase().includes(term) ||
        loc.teluguName.includes(term) ||
        loc.district.toLowerCase().includes(term)
      );
    });

  return (
    <div class="card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
        <div>
          <h3>Location Comparison Matrix</h3>
          <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Hierarchy: Andhra Pradesh → West Godavari & AP Mandals → Monitoring Points
          </p>
        </div>

        <input
          type="text"
          class="custom-select"
          placeholder="Search location or district..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ width: "240px" }}
        />
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
          <thead>
            <tr style={{ background: "var(--bg-sidebar)", color: "#FFF", textAlign: "left" }}>
              <th style={{ padding: "10px" }}>Location</th>
              <th style={{ padding: "10px" }}>District</th>
              <th style={{ padding: "10px" }}>Groundwater Depth</th>
              <th style={{ padding: "10px" }}>Salinity</th>
              <th style={{ padding: "10px" }}>Purity Score</th>
              <th style={{ padding: "10px" }}>Aquaculture Risk</th>
              <th style={{ padding: "10px" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ loc, purity, risk }) => (
              <tr key={loc.id} style={{ borderBottom: "1px solid var(--border-color)" }}>
                <td style={{ padding: "10px" }}>
                  <strong>{isTe ? loc.teluguName : loc.name}</strong>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{loc.mandal}</div>
                </td>
                <td style={{ padding: "10px" }}>{isTe ? loc.districtTelugu : loc.district}</td>
                <td style={{ padding: "10px" }}>{loc.baseDepth} m bgl</td>
                <td style={{ padding: "10px" }}>{loc.salinity} ppt</td>
                <td style={{ padding: "10px" }}>
                  <span class={`badge ${purity.statusBadgeClass}`}>
                    {purity.overallScore} / 100 ({purity.status})
                  </span>
                </td>
                <td style={{ padding: "10px" }}>
                  <span class={`badge ${risk.riskBadgeClass}`}>{risk.riskLevel}</span>
                </td>
                <td style={{ padding: "10px" }}>
                  <button
                    class="prompt-chip"
                    onClick={() => onSelectLocation(loc.id)}
                    style={{ background: "var(--primary-blue-light)", color: "var(--primary-blue)" }}
                  >
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
