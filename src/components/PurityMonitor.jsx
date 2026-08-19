import React, { useState } from "react";
import { TRANSLATIONS } from "../data/i18n";
import { Info } from "lucide-react";

export function PurityMonitor({ purityResult, onCalculateCustomTest, lang }) {
  const t = TRANSLATIONS[lang];
  const score = purityResult.overallScore;

  const [formData, setFormData] = useState({
    pH: purityResult.rawParams.pH,
    TDS: purityResult.rawParams.TDS,
    EC: purityResult.rawParams.EC,
    salinity: purityResult.rawParams.salinity,
    turbidity: purityResult.rawParams.turbidity,
    DO: purityResult.rawParams.DO,
    nitrate: purityResult.rawParams.nitrate,
    chloride: purityResult.rawParams.chloride
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onCalculateCustomTest(formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: parseFloat(e.target.value) || 0
    });
  };

  return (
    <div>
      <div class="purity-section-grid">
        {/* Gauge Card */}
        <div class="purity-score-card">
          <h4 style={{ fontSize: "0.95rem", color: "var(--text-muted)" }}>
            {t.purityScoreLabel}
          </h4>

          <div class="purity-gauge-container">
            <svg class="purity-gauge-svg" viewBox="0 0 160 160">
              <defs>
                <linearGradient id="purityGradReact" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#16A34A" />
                  <stop offset="100%" stopColor="#0284C7" />
                </linearGradient>
              </defs>
              <circle class="gauge-bg" cx="80" cy="80" r="70" />
              <circle
                class="gauge-fill"
                cx="80"
                cy="80"
                r="70"
                style={{
                  stroke: "url(#purityGradReact)",
                  strokeDashoffset: 440 - 440 * (score / 100)
                }}
              />
            </svg>
            <div class="gauge-center-content">
              <span class="gauge-score-num">{score}</span>
              <span class="gauge-score-max">/ 100</span>
              <span class={`badge ${purityResult.statusBadgeClass}`} style={{ marginTop: "4px" }}>
                {purityResult.status}
              </span>
            </div>
          </div>

          <div class="scientific-disclaimer-box">
            <Info size={18} class="disclaimer-icon" />
            <div class="disclaimer-text">
              <p>{t.scientificDisclaimer}</p>
            </div>
          </div>
        </div>

        {/* Category Breakdown Bars */}
        <div class="purity-breakdown-card">
          <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>{t.purityTitle}</h3>
          <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{t.puritySub}</p>

          <div class="purity-category-list">
            {[
              { key: "chem", label: t.chemHealth, val: purityResult.categories.chemicalHealth },
              { key: "salinity", label: t.salinity, val: purityResult.categories.salinity },
              { key: "nitrate", label: t.nitrate, val: purityResult.categories.nitrate },
              { key: "tds", label: t.tds, val: purityResult.categories.tds },
              { key: "ph", label: t.ph, val: purityResult.categories.ph }
            ].map(cat => (
              <div key={cat.key} class="purity-category-item">
                <div class="category-label-row">
                  <span>{cat.label}</span>
                  <span>{cat.val}%</span>
                </div>
                <div class="progress-bar-track">
                  <div class="progress-bar-fill" style={{ width: `${cat.val}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Test My Water Form */}
      <div class="card" style={{ marginTop: "1.5rem" }}>
        <h3 style={{ marginBottom: "0.5rem" }}>🧪 Test My Water — Interactive Parameter Calculator</h3>
        <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginBottom: "1.25rem" }}>
          Enter field test kit or laboratory results below to recalculate your location's Purity Score & Advisory.
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", marginBottom: "1.25rem" }}>
            <div>
              <label style={{ fontSize: "0.78rem", fontWeight: 600 }}>pH Level (6.5 - 8.5)</label>
              <input type="number" step="0.1" name="pH" class="custom-select" value={formData.pH} onChange={handleChange} style={{ width: "100%" }} />
            </div>
            <div>
              <label style={{ fontSize: "0.78rem", fontWeight: 600 }}>TDS (mg/L)</label>
              <input type="number" name="TDS" class="custom-select" value={formData.TDS} onChange={handleChange} style={{ width: "100%" }} />
            </div>
            <div>
              <label style={{ fontSize: "0.78rem", fontWeight: 600 }}>EC (dS/m)</label>
              <input type="number" step="0.1" name="EC" class="custom-select" value={formData.EC} onChange={handleChange} style={{ width: "100%" }} />
            </div>
            <div>
              <label style={{ fontSize: "0.78rem", fontWeight: 600 }}>Salinity (ppt)</label>
              <input type="number" step="0.1" name="salinity" class="custom-select" value={formData.salinity} onChange={handleChange} style={{ width: "100%" }} />
            </div>
            <div>
              <label style={{ fontSize: "0.78rem", fontWeight: 600 }}>Turbidity (NTU)</label>
              <input type="number" step="0.1" name="turbidity" class="custom-select" value={formData.turbidity} onChange={handleChange} style={{ width: "100%" }} />
            </div>
            <div>
              <label style={{ fontSize: "0.78rem", fontWeight: 600 }}>Dissolved Oxygen (mg/L)</label>
              <input type="number" step="0.1" name="DO" class="custom-select" value={formData.DO} onChange={handleChange} style={{ width: "100%" }} />
            </div>
            <div>
              <label style={{ fontSize: "0.78rem", fontWeight: 600 }}>Nitrate NO3 (mg/L)</label>
              <input type="number" step="0.1" name="nitrate" class="custom-select" value={formData.nitrate} onChange={handleChange} style={{ width: "100%" }} />
            </div>
            <div>
              <label style={{ fontSize: "0.78rem", fontWeight: 600 }}>Chloride (mg/L)</label>
              <input type="number" name="chloride" class="custom-select" value={formData.chloride} onChange={handleChange} style={{ width: "100%" }} />
            </div>
          </div>

          <button type="submit" class="btn-explain-why" style={{ background: "var(--primary-blue)", color: "#FFF", fontSize: "0.9rem", padding: "0.6rem 1.5rem" }}>
            Calculate Purity & Risk Assessment
          </button>
        </form>
      </div>
    </div>
  );
}
