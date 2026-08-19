import React, { useState } from "react";
import { TRANSLATIONS } from "../data/i18n";
import { HelpCircle } from "lucide-react";

export function AquacultureRiskPanel({ riskResult, lang }) {
  const t = TRANSLATIONS[lang];
  const [showModal, setShowModal] = useState(false);

  const isTe = lang === "te";
  const explainText = isTe ? riskResult.explanationTe : riskResult.explanationEn;

  return (
    <div class="aquaculture-risk-card">
      <div class="risk-header-row">
        <div>
          <h3 style={{ fontSize: "1.1rem", color: "var(--text-main)" }}>{t.aquaRiskTitle}</h3>
          <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{t.aquaRiskSub}</p>
        </div>
        <span class={`badge ${riskResult.riskBadgeClass}`}>
          {riskResult.riskLevel} RISK
        </span>
      </div>

      <div class="risk-indicators-grid">
        <div class="risk-indicator-item">
          <span>{t.pondDist}</span>
          <strong>{riskResult.indicators.distanceKm} km</strong>
        </div>
        <div class="risk-indicator-item">
          <span>{t.salinityTrend}</span>
          <strong>{riskResult.indicators.salinityTrend}</strong>
        </div>
        <div class="risk-indicator-item">
          <span>EC / Conductivity</span>
          <strong>{riskResult.indicators.ecTrend}</strong>
        </div>
        <div class="risk-indicator-item">
          <span>Chloride Level</span>
          <strong>{riskResult.indicators.chlorideMgL} mg/L</strong>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", maxWidth: "80%" }}>
          {explainText}
        </p>
        <button class="btn-explain-why" onClick={() => setShowModal(true)}>
          <HelpCircle size={16} /> {t.btnWhySeeingThis}
        </button>
      </div>

      {/* Explanatory Modal */}
      {showModal && (
        <div class="modal-overlay show" onClick={() => setShowModal(false)}>
          <div class="modal-card" style={{ maxWidth: "550px" }} onClick={(e) => e.stopPropagation()}>
            <div class="modal-header-bar">
              <h4>Why Am I Seeing This Aquaculture Risk Warning?</h4>
              <button class="prompt-chip" onClick={() => setShowModal(false)}>Close</button>
            </div>
            <div class="modal-body">
              <p style={{ fontSize: "0.88rem", marginBottom: "1rem", lineHeight: "1.5" }}>
                In regions of West Godavari like Bhimavaram, Narasapuram, and Palakollu, shrimp aquaculture ponds operate alongside traditional agriculture.
              </p>
              <div class="scientific-disclaimer-box" style={{ marginBottom: "1rem" }}>
                <div class="disclaimer-text">
                  <strong style={{ fontSize: "0.82rem", color: "#92400E" }}>Potential Contributing Environmental Factors:</strong>
                  <ul style={{ paddingLeft: "1.2rem", marginTop: "4px", fontSize: "0.8rem" }}>
                    <li>Proximity to active brackish shrimp ponds (&lt; 1.5 km).</li>
                    <li>Drainage canal discharge containing elevated TDS and Electrical Conductivity (EC).</li>
                    <li>Excessive borewell pumping during dry season causing saltwater interface movement.</li>
                  </ul>
                </div>
              </div>
              <p style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                Note: AquaNexus flags this as an indicative risk model. Laboratory testing of your specific borewell water is recommended before changing crop management.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
