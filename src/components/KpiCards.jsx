import React from "react";
import { TRANSLATIONS } from "../data/i18n";
import { Droplets, CloudRain, Waves, Activity } from "lucide-react";

export function KpiCards({ dwlrObs, purityResult, lang }) {
  const t = TRANSLATIONS[lang];
  const score = purityResult.overallScore;

  return (
    <div class="kpi-cards-grid">
      {/* 1. Groundwater Level */}
      <div class="kpi-card">
        <div class="kpi-header">
          <span class="kpi-title">{t.cardGwLevel}</span>
          <div class="kpi-icon-wrap"><Droplets size={18} /></div>
        </div>
        <div class="kpi-value-row">
          <span class="kpi-main-val">{dwlrObs.currentDepth} m</span>
          <span class="kpi-unit">bgl</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span class="kpi-footer-sub">7-Day Change</span>
          <span class={`kpi-trend-pill ${dwlrObs.sevenDayChangeCm < -15 ? "trend-up-red" : "trend-down-green"}`}>
            {dwlrObs.sevenDayChangeCm > 0 ? "+" : ""}{dwlrObs.sevenDayChangeCm} cm
          </span>
        </div>
      </div>

      {/* 2. Rainfall Forecast */}
      <div class="kpi-card">
        <div class="kpi-header">
          <span class="kpi-title">{t.cardRainfallForecast}</span>
          <div class="kpi-icon-wrap"><CloudRain size={18} /></div>
        </div>
        <div class="kpi-value-row">
          <span class="kpi-main-val">{dwlrObs.forecastRainfall} mm</span>
        </div>
        <span class="kpi-footer-sub">{t.cardRainfallSub}</span>
      </div>

      {/* 3. Canal Availability */}
      <div class="kpi-card">
        <div class="kpi-header">
          <span class="kpi-title">{t.cardCanalStatus}</span>
          <div class="kpi-icon-wrap"><Waves size={18} /></div>
        </div>
        <div class="kpi-value-row">
          <span class="kpi-main-val" style={{ color: "var(--agri-green)" }}>
            {dwlrObs.canalStatus}
          </span>
        </div>
        <span class="kpi-footer-sub">Godavari Western Canal</span>
      </div>

      {/* 4. Groundwater Health */}
      <div class="kpi-card">
        <div class="kpi-header">
          <span class="kpi-title">{t.cardGwHealth}</span>
          <div class="circular-progress-wrap">
            <svg viewBox="0 0 36 36">
              <path class="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path
                class="circle-fill"
                strokeDasharray={`${score}, 100`}
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div class="circle-score-text">{score}</div>
          </div>
        </div>
        <div class="kpi-value-row">
          <span class="kpi-main-val">{score}/100</span>
        </div>
        <span class="kpi-footer-sub">Water Quality Score: {purityResult.status}</span>
      </div>
    </div>
  );
}
