import React from "react";
import { LOCATIONS_DATA } from "../data/locationsData";

export function FilterBar({ 
  locationId, setLocationId, 
  season, setSeason, 
  simPreset, setSimPreset, 
  lang, onOpenReport 
}) {
  return (
    <div class="control-filter-bar">
      <div class="control-filter-group">
        <label>State</label>
        <select class="custom-select" disabled>
          <option selected>Andhra Pradesh (ఆంధ్రప్రదేశ్)</option>
        </select>
      </div>

      <div class="control-filter-group">
        <label>Location / Mandal</label>
        <select
          class="custom-select"
          value={locationId}
          onChange={(e) => setLocationId(e.target.value)}
        >
          {Object.keys(LOCATIONS_DATA).map((key) => {
            const loc = LOCATIONS_DATA[key];
            const name = lang === "te" ? loc.teluguName : lang === "hi" ? loc.hindiName : loc.name;
            const dist = lang === "te" ? loc.districtTelugu : lang === "hi" ? loc.districtHindi : loc.district;
            return (
              <option key={loc.id} value={loc.id}>
                {name} ({dist})
              </option>
            );
          })}
        </select>
      </div>

      <div class="control-filter-group">
        <label>Crop Season</label>
        <select
          class="custom-select"
          value={season}
          onChange={(e) => setSeason(e.target.value)}
        >
          <option value="Kharif">Kharif (Monsoon)</option>
          <option value="Rabi">Rabi (Winter)</option>
          <option value="Summer">Summer (Zaid)</option>
        </select>
      </div>

      <div class="control-filter-group">
        <label>Simulation Preset</label>
        <select
          class="custom-select"
          value={simPreset}
          onChange={(e) => setSimPreset(e.target.value)}
        >
          <option value="simNormal">Standard Conditions</option>
          <option value="simDroughtStress">Summer Water Stress</option>
          <option value="simMonsoonSurge">Heavy Monsoon Surge</option>
          <option value="simRapidPumping">Rapid Borewell Pumping</option>
        </select>
      </div>

      <div style={{ marginLeft: "auto" }}>
        <button class="btn-explain-why" onClick={onOpenReport}>
          + Generate Advisory Report
        </button>
      </div>
    </div>
  );
}
