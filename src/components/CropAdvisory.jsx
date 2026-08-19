import React from "react";
import { CropIcon } from "./CropIcon";
import { CheckCircle2, AlertTriangle } from "lucide-react";

export function CropAdvisory({ topCrops, cropsToAvoid, locationData, dwlrObs, lang }) {
  const isTe = lang === "te";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
      {/* Top 3 Suitable Crops */}
      <div class="card" style={{ boxShadow: "var(--shadow-md)", border: "1.5px solid var(--border-color)" }}>
        <div class="section-header">
          <div class="section-title">
            <CheckCircle2 size={26} color="var(--agri-green)" />
            <div>
              <h3 style={{ fontSize: "1.2rem", color: "var(--primary-blue)" }}>Top Recommended Suitable Crops</h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                Ranked for {locationData.name} ({dwlrObs.currentDepth} m bgl, Salinity: {locationData.salinity} ppt)
              </p>
            </div>
          </div>
        </div>

        <div class="crops-grid">
          {topCrops.map((crop, idx) => (
            <div key={crop.id} class="crop-card" style={{ border: "1.5px solid #D1E7DD", background: "linear-gradient(145deg, #FFFFFF, #F4FBF7)" }}>
              <div class="crop-card-top">
                <CropIcon cropId={crop.id} size={56} />
                <div class="crop-info">
                  <h4 style={{ fontSize: "1.1rem" }}>#{idx + 1} {isTe ? crop.teluguName : crop.name}</h4>
                  <span class={`crop-suitability-pill ${crop.badgeClass}`}>
                    {crop.suitability} ({crop.score}%)
                  </span>
                </div>
              </div>

              <p style={{ fontSize: "0.84rem", color: "var(--text-muted)", lineHeight: "1.45" }}>
                {isTe ? crop.idealSeasonTipTe : crop.idealSeasonTipEn}
              </p>

              <div style={{ fontSize: "0.78rem", color: "var(--text-main)", background: "#ECFDF5", padding: "8px 12px", borderRadius: "8px", border: "1px solid #A7F3D0", display: "flex", alignItems: "center", gap: "6px" }}>
                <span>💧</span> <strong>Water Requirement:</strong> {crop.waterRequirementMm} mm
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Crops to Avoid */}
      <div class="card" style={{ boxShadow: "var(--shadow-md)", border: "1.5px solid #FCA5A5" }}>
        <div class="section-header">
          <div class="section-title">
            <AlertTriangle size={26} color="var(--status-critical)" />
            <div>
              <h3 style={{ color: "var(--status-critical)", fontSize: "1.2rem" }}>Crops to Avoid / High Water Stress Risk</h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>High water demand or low salinity tolerance under current local groundwater trends.</p>
            </div>
          </div>
        </div>

        <div class="crops-grid">
          {cropsToAvoid.map((crop) => (
            <div key={crop.id} class="crop-card" style={{ borderColor: "#FCA5A5", background: "linear-gradient(145deg, #FFFFFF, #FEF2F2)" }}>
              <div class="crop-card-top">
                <CropIcon cropId={crop.id} size={56} />
                <div class="crop-info">
                  <h4 style={{ fontSize: "1.1rem" }}>{isTe ? crop.teluguName : crop.name}</h4>
                  <span class="crop-suitability-pill badge-critical">
                    High Stress Risk ({crop.score}%)
                  </span>
                </div>
              </div>

              <p style={{ fontSize: "0.84rem", color: "var(--text-muted)", lineHeight: "1.45" }}>
                High water demand ({crop.waterRequirementMm} mm) creates risk during declining groundwater trends.
              </p>

              <div style={{ fontSize: "0.78rem", color: "#DC2626", background: "#FEE2E2", padding: "8px 12px", borderRadius: "8px", border: "1px solid #FCA5A5" }}>
                ⚠️ <strong>High Water Dependency:</strong> {crop.waterRequirementMm} mm/year
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
