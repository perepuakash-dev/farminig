import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { LOCATIONS_DATA } from "../data/locationsData";
import { PurityEngine } from "../engines/purityEngine";

export function HotspotMap({ locationId, setLocationId, lang }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  useEffect(() => {
    if (!mapRef.current) return;

    if (!mapInstance.current) {
      // Centered on West Godavari (16.65, 81.60)
      const map = L.map(mapRef.current).setView([16.65, 81.60], 9);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: "© OpenStreetMap | AquaNexus Intelligence"
      }).addTo(map);

      mapInstance.current = map;
    }

    const map = mapInstance.current;
    
    // Clear existing markers
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker || layer instanceof L.Circle) {
        map.removeLayer(layer);
      }
    });

    for (const key in LOCATIONS_DATA) {
      const loc = LOCATIONS_DATA[key];
      const purity = PurityEngine.calculatePurityScore(loc);
      const score = purity.overallScore;

      let markerColor = "#16A34A"; // Green
      if (score < 55) markerColor = "#DC2626";
      else if (score < 70) markerColor = "#E65100";
      else if (score < 85) markerColor = "#D97706";

      const customIcon = L.divIcon({
        className: "custom-map-pin",
        html: `
          <div style="
            width: 30px;
            height: 30px;
            background: ${markerColor};
            border: 3px solid #FFFFFF;
            border-radius: 50%;
            box-shadow: 0 3px 8px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            color: #FFF;
            font-size: 11px;
            font-weight: 800;
          ">${score}</div>
        `,
        iconSize: [30, 30],
        iconAnchor: [15, 15]
      });

      const marker = L.marker([loc.lat, loc.lng], { icon: customIcon }).addTo(map);

      const title = lang === "te" ? loc.teluguName : lang === "hi" ? loc.hindiName : loc.name;
      const district = lang === "te" ? loc.districtTelugu : loc.district;

      const popupContent = `
        <div style="padding: 6px; font-family: sans-serif; min-width: 200px;">
          <h4 style="margin: 0 0 4px; font-size: 1rem; color: #15803D;">${title}</h4>
          <p style="margin: 0 0 8px; font-size: 0.75rem; color: #4B6B58;">${district} District • ${loc.zone}</p>
          <div style="background: #F4FBF7; border-radius: 6px; padding: 8px; font-size: 0.8rem; margin-bottom: 8px;">
            <div><strong>Groundwater Level:</strong> ${loc.baseDepth} m bgl</div>
            <div><strong>Purity Score:</strong> <span style="color: ${markerColor}; font-weight: 700;">${score}/100</span> (${purity.status})</div>
            <div><strong>Salinity:</strong> ${loc.salinity} ppt</div>
            <div><strong>TDS:</strong> ${loc.TDS} mg/L | <strong>pH:</strong> ${loc.pH}</div>
          </div>
        </div>
      `;

      marker.bindPopup(popupContent);
      marker.on("click", () => setLocationId(loc.id));

      if (loc.isAquacultureZone) {
        L.circle([loc.lat, loc.lng], {
          color: "#16A34A",
          fillColor: "#16A34A",
          fillOpacity: 0.15,
          radius: 2800
        }).addTo(map);
      }
    }
  }, [lang, setLocationId]);

  return (
    <div class="card" style={{ padding: 0, overflow: "hidden", marginBottom: "1.5rem" }}>
      <div style={{ padding: "1rem 1.25rem", background: "var(--bg-card)", borderBottom: "1px solid var(--border-color)" }}>
        <h3>Groundwater Quality & Hotspot Map</h3>
        <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
          Monitoring locations, salinity hotspots, and aquaculture zones in West Godavari. Click markers to select location.
        </p>
      </div>
      <div class="map-view-container">
        <div ref={mapRef} style={{ width: "100%", height: "100%" }} />
      </div>
    </div>
  );
}
