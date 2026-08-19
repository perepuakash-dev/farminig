import React, { useState } from "react";
import ScrollExpand from "./ScrollExpand";
import GradualBlur from "./GradualBlur";
import LineSidebar from "./LineSidebar";
import { ShieldCheck, Sparkles, Sliders, Eye, Layers, Compass } from "lucide-react";

export function FieldShowcase({ locationData }) {
  const [selectedCrop, setSelectedCrop] = useState("paddy");
  const [useWindow] = useState(false);
  const [startWidth, setStartWidth] = useState(45);
  const [startHeight, setStartHeight] = useState(60);
  const [mediaZoom, setMediaZoom] = useState(1.35);

  // GradualBlur state controls
  const [blurPosition, setBlurPosition] = useState("bottom");
  const [blurStrength, setBlurStrength] = useState(2.5);
  const [blurDivCount, setBlurDivCount] = useState(6);
  const [blurCurve, setBlurCurve] = useState("bezier");
  const [blurExponential, setBlurExponential] = useState(true);

  // LineSidebar state controls
  const [accentColor, setAccentColor] = useState("#16A34A");
  const [proximityRadius, setProximityRadius] = useState(120);
  const [maxShift, setMaxShift] = useState(35);
  const [falloff, setFalloff] = useState("smooth");
  const [activeSidebarIndex, setActiveSidebarIndex] = useState(0);

  const cropMedia = {
    paddy: {
      src: "/paddy_rice_crop.jpg",
      title: "Paddy Field Water Management",
      subtitle: "West Godavari Delta Irrigation & Salinity Protection",
      alt: "Paddy Rice Field",
      details: {
        salinityLimit: "1.5 dS/m",
        idealDepth: "5-7 cm",
        gwContribution: "68%"
      }
    },
    oilpalm: {
      src: "/oil_palm_crop.jpg",
      title: "Oil Palm Drip Irrigation",
      subtitle: "Precision Fertigation & Soil Aquifer Replenishment",
      alt: "Oil Palm Plantation",
      details: {
        salinityLimit: "2.0 dS/m",
        idealDepth: "20-25 cm",
        gwContribution: "82%"
      }
    },
    sugarcane: {
      src: "/sugarcane_crop.jpg",
      title: "Sugarcane Canals & Aquifer Watch",
      subtitle: "High-yield Water Reclamation Zone",
      alt: "Sugarcane Field",
      details: {
        salinityLimit: "1.8 dS/m",
        idealDepth: "12-15 cm",
        gwContribution: "74%"
      }
    }
  };

  const activeMedia = cropMedia[selectedCrop];

  return (
    <div className="card" style={{ padding: "1.5rem", marginBottom: "1.75rem" }}>
      <div className="section-header" style={{ marginBottom: "1rem" }}>
        <div className="section-title">
          <div className="kpi-icon-wrap" style={{ background: "linear-gradient(135deg, #16A34A, #0284C7)", color: "#fff" }}>
            <Sparkles size={22} />
          </div>
          <div>
            <h3 style={{ fontSize: "1.25rem", margin: 0 }}>Interactive Field Expansion Showcase</h3>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", margin: 0 }}>
              Powered by React Bits <code>&lt;ScrollExpand /&gt;</code> component • Dynamic smooth scroll frame reveal
            </p>
          </div>
        </div>

        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <button
            className={`btn-explain-why ${selectedCrop === "paddy" ? "active" : ""}`}
            style={{
              padding: "0.45rem 0.85rem",
              fontSize: "0.8rem",
              borderRadius: "var(--radius-sm)",
              background: selectedCrop === "paddy" ? "var(--primary-blue)" : "var(--bg-app)",
              color: selectedCrop === "paddy" ? "#fff" : "var(--text-main)",
              border: "1px solid var(--border-color)"
            }}
            onClick={() => setSelectedCrop("paddy")}
          >
            🌾 Paddy Rice
          </button>
          <button
            className={`btn-explain-why ${selectedCrop === "oilpalm" ? "active" : ""}`}
            style={{
              padding: "0.45rem 0.85rem",
              fontSize: "0.8rem",
              borderRadius: "var(--radius-sm)",
              background: selectedCrop === "oilpalm" ? "var(--primary-blue)" : "var(--bg-app)",
              color: selectedCrop === "oilpalm" ? "#fff" : "var(--text-main)",
              border: "1px solid var(--border-color)"
            }}
            onClick={() => setSelectedCrop("oilpalm")}
          >
            🌴 Oil Palm
          </button>
          <button
            className={`btn-explain-why ${selectedCrop === "sugarcane" ? "active" : ""}`}
            style={{
              padding: "0.45rem 0.85rem",
              fontSize: "0.8rem",
              borderRadius: "var(--radius-sm)",
              background: selectedCrop === "sugarcane" ? "var(--primary-blue)" : "var(--bg-app)",
              color: selectedCrop === "sugarcane" ? "#fff" : "var(--text-main)",
              border: "1px solid var(--border-color)"
            }}
            onClick={() => setSelectedCrop("sugarcane")}
          >
            🎋 Sugarcane
          </button>
        </div>
      </div>

      {/* Control Tweaks Bar */}
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "1.25rem",
        padding: "0.85rem 1.15rem",
        background: "var(--bg-app)",
        borderRadius: "var(--radius-sm)",
        marginBottom: "1.25rem",
        alignItems: "center",
        border: "1px solid var(--border-color)",
        fontSize: "0.82rem"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontWeight: 700, color: "var(--primary-blue)" }}>
          <Sliders size={16} /> Scroll Controls:
        </div>

        <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer" }}>
          <span>Start Width ({startWidth}%):</span>
          <input
            type="range"
            min="30"
            max="70"
            value={startWidth}
            onChange={(e) => setStartWidth(Number(e.target.value))}
            style={{ accentColor: "var(--primary-blue)", width: "90px" }}
          />
        </label>

        <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer" }}>
          <span>Start Height ({startHeight}%):</span>
          <input
            type="range"
            min="40"
            max="80"
            value={startHeight}
            onChange={(e) => setStartHeight(Number(e.target.value))}
            style={{ accentColor: "var(--primary-blue)", width: "90px" }}
          />
        </label>

        <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer" }}>
          <span>Zoom ({mediaZoom}x):</span>
          <input
            type="range"
            min="1"
            max="2"
            step="0.05"
            value={mediaZoom}
            onChange={(e) => setMediaZoom(Number(e.target.value))}
            style={{ accentColor: "var(--primary-blue)", width: "90px" }}
          />
        </label>
      </div>

      {/* Embedded Container Scroll Expand Viewport */}
      <div style={{
        height: "540px",
        borderRadius: "var(--radius-md)",
        overflow: "hidden",
        border: "1px solid var(--border-color)",
        boxShadow: "inset 0 0 20px rgba(0,0,0,0.08)",
        background: "#051A0E"
      }}>
        <ScrollExpand
          key={`${selectedCrop}-${startWidth}-${startHeight}-${mediaZoom}`}
          src={activeMedia.src}
          alt={activeMedia.alt}
          title={activeMedia.title}
          scrollHint="Scroll down inside frame to expand field view"
          startWidth={startWidth}
          startHeight={startHeight}
          startRadius={20}
          endRadius={0}
          mediaZoom={mediaZoom}
          scrollDistance={1.2}
          holdDistance={0.35}
          smoothing={0.12}
          overlayScrim={0.55}
          useWindowScroll={useWindow}
        >
          <div style={{
            background: "rgba(5, 36, 21, 0.85)",
            backdropFilter: "blur(12px)",
            padding: "2rem 2.5rem",
            borderRadius: "var(--radius-lg)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            maxWidth: "680px",
            color: "#FFF",
            boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
            textAlign: "center"
          }}>
            <span className="badge badge-safe" style={{ marginBottom: "0.75rem", fontSize: "0.8rem" }}>
              <ShieldCheck size={14} /> Full Bleed Field Inspection Active
            </span>
            <h2 style={{ fontSize: "2rem", margin: "0.5rem 0", color: "#FFF", lineHeight: "1.2" }}>
              {activeMedia.title}
            </h2>
            <p style={{ fontSize: "0.95rem", color: "#A7F3D0", marginBottom: "1.5rem" }}>
              {activeMedia.subtitle} in {locationData?.name || "West Godavari"}.
            </p>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1rem",
              background: "rgba(255, 255, 255, 0.08)",
              padding: "1rem",
              borderRadius: "var(--radius-sm)",
              textAlign: "center",
              marginBottom: "1.25rem"
            }}>
              <div>
                <div style={{ fontSize: "0.72rem", color: "rgba(255, 255, 255, 0.7)", textTransform: "uppercase" }}>Salinity Threshold</div>
                <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "#38BDF8" }}>{activeMedia.details.salinityLimit}</div>
              </div>
              <div>
                <div style={{ fontSize: "0.72rem", color: "rgba(255, 255, 255, 0.7)", textTransform: "uppercase" }}>Optimum Water Depth</div>
                <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "#4ADE80" }}>{activeMedia.details.idealDepth}</div>
              </div>
              <div>
                <div style={{ fontSize: "0.72rem", color: "rgba(255, 255, 255, 0.7)", textTransform: "uppercase" }}>Aquifer Supply</div>
                <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "#FACC15" }}>{activeMedia.details.gwContribution}</div>
              </div>
            </div>

            <p style={{ fontSize: "0.82rem", color: "rgba(255, 255, 255, 0.7)", margin: 0 }}>
              💡 Scroll up to collapse back into frame or switch crops above.
            </p>
          </div>
        </ScrollExpand>
      </div>

      {/* GradualBlur Component Showcase Section */}
      <div style={{ marginTop: "2.5rem", borderTop: "1px dashed var(--border-color)", paddingTop: "1.75rem" }}>
        <div className="section-header" style={{ marginBottom: "1rem" }}>
          <div className="section-title">
            <div className="kpi-icon-wrap" style={{ background: "linear-gradient(135deg, #0284C7, #15803D)", color: "#fff" }}>
              <Layers size={22} />
            </div>
            <div>
              <h3 style={{ fontSize: "1.25rem", margin: 0 }}>Interactive Gradual Blur Overlay Showcase</h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", margin: 0 }}>
                Powered by React Bits <code>&lt;GradualBlur /&gt;</code> component • Multi-layer backdrop-filter fading mask
              </p>
            </div>
          </div>
        </div>

        {/* GradualBlur Controls */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1.25rem",
          padding: "0.85rem 1.15rem",
          background: "var(--bg-app)",
          borderRadius: "var(--radius-sm)",
          marginBottom: "1.25rem",
          alignItems: "center",
          border: "1px solid var(--border-color)",
          fontSize: "0.82rem"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontWeight: 700, color: "var(--aqua-cyan)" }}>
            <Sliders size={16} /> Blur Tuning:
          </div>

          <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer" }}>
            <span>Position:</span>
            <select
              value={blurPosition}
              onChange={(e) => setBlurPosition(e.target.value)}
              className="custom-select"
              style={{ padding: "0.25rem 0.6rem", fontSize: "0.8rem" }}
            >
              <option value="bottom">Bottom Edge</option>
              <option value="top">Top Edge</option>
              <option value="left">Left Edge</option>
              <option value="right">Right Edge</option>
            </select>
          </label>

          <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer" }}>
            <span>Strength ({blurStrength}):</span>
            <input
              type="range"
              min="0.5"
              max="5"
              step="0.5"
              value={blurStrength}
              onChange={(e) => setBlurStrength(Number(e.target.value))}
              style={{ accentColor: "var(--aqua-cyan)", width: "80px" }}
            />
          </label>

          <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer" }}>
            <span>Layers ({blurDivCount}):</span>
            <input
              type="range"
              min="2"
              max="10"
              value={blurDivCount}
              onChange={(e) => setBlurDivCount(Number(e.target.value))}
              style={{ accentColor: "var(--aqua-cyan)", width: "70px" }}
            />
          </label>

          <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer" }}>
            <span>Curve:</span>
            <select
              value={blurCurve}
              onChange={(e) => setBlurCurve(e.target.value)}
              className="custom-select"
              style={{ padding: "0.25rem 0.6rem", fontSize: "0.8rem" }}
            >
              <option value="bezier">Bezier</option>
              <option value="linear">Linear</option>
              <option value="ease-in">Ease-In</option>
              <option value="ease-out">Ease-Out</option>
            </select>
          </label>

          <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer" }}>
            <input
              type="checkbox"
              checked={blurExponential}
              onChange={(e) => setBlurExponential(e.target.checked)}
              style={{ accentColor: "var(--aqua-cyan)" }}
            />
            <span>Exponential</span>
          </label>
        </div>

        {/* Live Gradual Blur Preview Box */}
        <section style={{
          position: "relative",
          height: "380px",
          borderRadius: "var(--radius-md)",
          overflow: "hidden",
          border: "1px solid var(--border-color)",
          background: "linear-gradient(135deg, #052415, #0D5427)"
        }}>
          <div style={{
            height: "100%",
            overflowY: "auto",
            padding: "2.5rem 2rem",
            color: "#FFF"
          }}>
            <div style={{ maxWidth: "700px", margin: "0 auto" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                <span className="badge badge-good" style={{ background: "rgba(2, 132, 199, 0.2)", color: "#7DD3FC", border: "1px solid rgba(2, 132, 199, 0.4)" }}>
                  <Eye size={14} /> Live GradualBlur Overlay Container
                </span>
              </div>
              <h3 style={{ fontSize: "1.6rem", color: "#FFF", marginBottom: "0.75rem" }}>
                West Godavari Aquifer & Canal Monitoring Feed
              </h3>
              <p style={{ color: "#A7F3D0", lineHeight: "1.6", marginBottom: "1.25rem" }}>
                Scroll up and down this feed to observe how <code>&lt;GradualBlur /&gt;</code> seamlessly softens the edges of text, images, and telemetry data. It creates a modern glassmorphic fade effect with stacked backdrop-filter layers.
              </p>

              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: "1rem",
                marginBottom: "1.5rem"
              }}>
                <div style={{ background: "rgba(255, 255, 255, 0.08)", padding: "1.25rem", borderRadius: "var(--radius-sm)" }}>
                  <div style={{ fontSize: "0.8rem", color: "#86EFAC", fontWeight: 700 }}>Telemetry Sensor #48</div>
                  <div style={{ fontSize: "1.3rem", fontWeight: 800, marginTop: "0.25rem" }}>Tadepalligudem DWLR</div>
                  <p style={{ fontSize: "0.78rem", color: "rgba(255, 255, 255, 0.7)", marginTop: "0.5rem" }}>
                    Water Level: 6.42m bgl • pH: 7.4 • EC: 1.15 dS/m
                  </p>
                </div>
                <div style={{ background: "rgba(255, 255, 255, 0.08)", padding: "1.25rem", borderRadius: "var(--radius-sm)" }}>
                  <div style={{ fontSize: "0.8rem", color: "#38BDF8", fontWeight: 700 }}>Telemetry Sensor #52</div>
                  <div style={{ fontSize: "1.3rem", fontWeight: 800, marginTop: "0.25rem" }}>Bhimavaram Aqua Zone</div>
                  <p style={{ fontSize: "0.78rem", color: "rgba(255, 255, 255, 0.7)", marginTop: "0.5rem" }}>
                    Salinity: 3.8 ppt • Dissolved O₂: 6.2 mg/L
                  </p>
                </div>
              </div>

              <div style={{ background: "rgba(0, 0, 0, 0.3)", padding: "1.25rem", borderRadius: "var(--radius-sm)", borderLeft: "4px solid var(--agri-green)" }}>
                <h4 style={{ color: "#FFF", margin: "0 0 0.5rem 0" }}>Recent Advisory Log</h4>
                <p style={{ fontSize: "0.82rem", color: "rgba(255, 255, 255, 0.8)", margin: 0 }}>
                  Canal discharge from Godavari Barrage is scheduled to increase by 15% tomorrow. Farmers in low-lying bunds are advised to monitor salinity dilution.
                </p>
              </div>

              <div style={{ height: "180px" }} /> {/* Extra padding for scroll demonstration */}
            </div>
          </div>

          {/* Active GradualBlur Component Overlay */}
          <GradualBlur
            key={`${blurPosition}-${blurStrength}-${blurDivCount}-${blurCurve}-${blurExponential}`}
            target="parent"
            position={blurPosition}
            height="7rem"
            strength={blurStrength}
            divCount={blurDivCount}
            curve={blurCurve}
            exponential={blurExponential}
            opacity={1}
            hoverIntensity={1.2}
          />
        </section>
      </div>

      {/* LineSidebar Component Showcase Section */}
      <div style={{ marginTop: "2.5rem", borderTop: "1px dashed var(--border-color)", paddingTop: "1.75rem" }}>
        <div className="section-header" style={{ marginBottom: "1rem" }}>
          <div className="section-title">
            <div className="kpi-icon-wrap" style={{ background: "linear-gradient(135deg, #16A34A, #9333EA)", color: "#fff" }}>
              <Compass size={22} />
            </div>
            <div>
              <h3 style={{ fontSize: "1.25rem", margin: 0 }}>Interactive Proximity Line Sidebar Showcase</h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", margin: 0 }}>
                Powered by React Bits <code>&lt;LineSidebar /&gt;</code> component • Physics rAF exponential smoothing & cursor proximity shift
              </p>
            </div>
          </div>
        </div>

        {/* LineSidebar Controls */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1.25rem",
          padding: "0.85rem 1.15rem",
          background: "var(--bg-app)",
          borderRadius: "var(--radius-sm)",
          marginBottom: "1.25rem",
          alignItems: "center",
          border: "1px solid var(--border-color)",
          fontSize: "0.82rem"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontWeight: 700, color: "var(--primary-blue)" }}>
            <Sliders size={16} /> Physics Controls:
          </div>

          <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer" }}>
            <span>Accent:</span>
            <input
              type="color"
              value={accentColor}
              onChange={(e) => setAccentColor(e.target.value)}
              style={{ width: "32px", height: "26px", border: "none", cursor: "pointer", borderRadius: "4px" }}
            />
          </label>

          <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer" }}>
            <span>Proximity Radius ({proximityRadius}px):</span>
            <input
              type="range"
              min="50"
              max="250"
              value={proximityRadius}
              onChange={(e) => setProximityRadius(Number(e.target.value))}
              style={{ accentColor: "var(--primary-blue)", width: "90px" }}
            />
          </label>

          <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer" }}>
            <span>Max Shift ({maxShift}px):</span>
            <input
              type="range"
              min="10"
              max="60"
              value={maxShift}
              onChange={(e) => setMaxShift(Number(e.target.value))}
              style={{ accentColor: "var(--primary-blue)", width: "80px" }}
            />
          </label>

          <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer" }}>
            <span>Falloff:</span>
            <select
              value={falloff}
              onChange={(e) => setFalloff(e.target.value)}
              className="custom-select"
              style={{ padding: "0.25rem 0.6rem", fontSize: "0.8rem" }}
            >
              <option value="smooth">Smooth</option>
              <option value="linear">Linear</option>
              <option value="sharp">Sharp</option>
            </select>
          </label>
        </div>

        {/* Live LineSidebar Preview Box */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "320px 1fr",
          gap: "1.5rem",
          background: "#051D11",
          borderRadius: "var(--radius-md)",
          padding: "2rem 1.5rem",
          border: "1px solid var(--border-color)",
          color: "#FFF"
        }}>
          {/* Active LineSidebar */}
          <div style={{ borderRight: "1px solid rgba(255, 255, 255, 0.1)", paddingRight: "1.5rem" }}>
            <div style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "#86EFAC", fontWeight: 700, marginBottom: "1rem", letterSpacing: "0.08em" }}>
              MOVE CURSOR NEAR ITEMS ➔
            </div>
            <LineSidebar
              items={[
                "Groundwater Telemetry",
                "Canal Flow Status",
                "Aquaculture Risk",
                "Soil Salinity Monitor",
                "Rainfall Model (IMD)",
                "Paddy Rice Advisory",
                "Oil Palm Fertigation",
                "Community Watch Reports"
              ]}
              accentColor={accentColor}
              textColor="#9CA3AF"
              markerColor="#4B5563"
              showIndex={true}
              showMarker={true}
              proximityRadius={proximityRadius}
              maxShift={maxShift}
              falloff={falloff}
              markerLength={50}
              markerGap={12}
              tickScale={0.4}
              scaleTick={true}
              itemGap={18}
              fontSize={0.95}
              smoothing={90}
              defaultActive={activeSidebarIndex}
              onItemClick={(idx) => setActiveSidebarIndex(idx)}
            />
          </div>

          {/* Active Selection Details Display */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "1rem" }}>
            <span className="badge badge-safe" style={{ alignSelf: "flex-start", marginBottom: "1rem" }}>
              Active Module #{String(activeSidebarIndex + 1).padStart(2, "0")} Selected
            </span>

            <h3 style={{ fontSize: "1.8rem", color: "#FFF", margin: "0 0 0.5rem 0" }}>
              {[
                "Groundwater Telemetry",
                "Canal Flow Status",
                "Aquaculture Risk",
                "Soil Salinity Monitor",
                "Rainfall Model (IMD)",
                "Paddy Rice Advisory",
                "Oil Palm Fertigation",
                "Community Watch Reports"
              ][activeSidebarIndex]}
            </h3>

            <p style={{ color: "#A7F3D0", lineHeight: "1.6", fontSize: "0.95rem", marginBottom: "1.5rem" }}>
              Move your mouse vertically along the sidebar entries to observe the smooth rAF proximity animation in real time. Items react dynamically as your cursor approaches and ease smoothly to rest.
            </p>

            <div style={{
              background: "rgba(255, 255, 255, 0.08)",
              borderRadius: "var(--radius-sm)",
              padding: "1rem 1.25rem",
              display: "flex",
              gap: "2rem"
            }}>
              <div>
                <div style={{ fontSize: "0.72rem", color: "rgba(255, 255, 255, 0.6)", textTransform: "uppercase" }}>Selected Index</div>
                <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "#38BDF8" }}>{activeSidebarIndex}</div>
              </div>
              <div>
                <div style={{ fontSize: "0.72rem", color: "rgba(255, 255, 255, 0.6)", textTransform: "uppercase" }}>Active Accent Color</div>
                <div style={{ fontSize: "1.2rem", fontWeight: 800, color: accentColor }}>{accentColor}</div>
              </div>
              <div>
                <div style={{ fontSize: "0.72rem", color: "rgba(255, 255, 255, 0.6)", textTransform: "uppercase" }}>Proximity Falloff</div>
                <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "#FACC15" }}>{falloff}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
