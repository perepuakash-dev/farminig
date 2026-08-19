import React, { useState } from "react";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { MobileBottomNav } from "./components/MobileBottomNav";
import { FilterBar } from "./components/FilterBar";
import { VoiceAssistantBanner } from "./components/VoiceAssistantBanner";
import { WaterHealthBanner } from "./components/WaterHealthBanner";
import { KpiCards } from "./components/KpiCards";
import { PurityMonitor } from "./components/PurityMonitor";
import { AquacultureRiskPanel } from "./components/AquacultureRiskPanel";
import { HotspotMap } from "./components/HotspotMap";
import { TrendAnalysis } from "./components/TrendAnalysis";
import { LocationMatrix } from "./components/LocationMatrix";
import { CropAdvisory } from "./components/CropAdvisory";
import { AIAdvisorChat } from "./components/AIAdvisorChat";
import { ReportModal } from "./components/ReportModal";
import { CommunityWatch } from "./components/CommunityWatch";
import { NotificationDrawer } from "./components/NotificationDrawer";
import { FieldShowcase } from "./components/FieldShowcase";
import GradualBlur from "./components/GradualBlur";

import { LOCATIONS_DATA } from "./data/locationsData";
import { PurityEngine } from "./engines/purityEngine";
import { RiskEngine } from "./engines/riskEngine";
import { DwlrEngine } from "./engines/dwlrEngine";
import { CropEngine } from "./engines/cropEngine";

export default function App() {
  const [lang, setLang] = useState("en");
  const [userRole, setUserRole] = useState("farmer"); // farmer, officer, admin
  const [locationId, setLocationId] = useState("tadepalligudem");
  const [season, setSeason] = useState("Kharif");
  const [simPreset, setSimPreset] = useState("simNormal");
  const [currentTab, setCurrentTab] = useState("dashboard");

  const [customParams, setCustomParams] = useState(null);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Derived calculations
  const locationData = LOCATIONS_DATA[locationId] || LOCATIONS_DATA.tadepalligudem;
  const dwlrObs = DwlrEngine.getObservation(locationData, simPreset);
  const purityResult = PurityEngine.calculatePurityScore(locationData, customParams);
  const riskResult = RiskEngine.assessAquacultureRisk(locationData, purityResult);
  const cropResult = CropEngine.evaluateCrops(locationData, dwlrObs, purityResult, season);

  const handleVoiceQuery = (transcript) => {
    setCurrentTab("aiAdvisor");
  };

  return (
    <div class="app-container">
      {/* Sidebar */}
      <Sidebar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        lang={lang}
        isOpen={isSidebarOpen}
      />

      {/* Main Content Area */}
      <div class="app-main-wrapper">
        {/* Header */}
        <Header
          lang={lang}
          setLang={setLang}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          onToggleNotif={() => setIsNotifOpen(!isNotifOpen)}
          onOpenReport={() => setIsReportOpen(true)}
        />

        {/* Filter Controls Bar */}
        <FilterBar
          locationId={locationId}
          setLocationId={setLocationId}
          season={season}
          setSeason={setSeason}
          simPreset={simPreset}
          setSimPreset={setSimPreset}
          lang={lang}
          onOpenReport={() => setIsReportOpen(true)}
        />

        {/* Content Body Viewport */}
        <main class="app-content-body" style={{ position: "relative" }}>
          <GradualBlur target="parent" position="top" height="2rem" strength={1.5} divCount={4} curve="bezier" opacity={0.85} zIndex={40} />
          <GradualBlur target="parent" position="bottom" height="2rem" strength={1.5} divCount={4} curve="bezier" opacity={0.85} zIndex={40} />

          <NotificationDrawer isOpen={isNotifOpen} />

          {/* TAB 1: DASHBOARD */}
          {currentTab === "dashboard" && (
            <div>
              {/* Voice Assistant & Persona Mode Banner */}
              <VoiceAssistantBanner
                lang={lang}
                userRole={userRole}
                setUserRole={setUserRole}
                onVoiceQuery={handleVoiceQuery}
                purityResult={purityResult}
                locationData={locationData}
              />

              {/* React Bits ScrollExpand Field Showcase */}
              <FieldShowcase locationData={locationData} lang={lang} />

              <WaterHealthBanner purityResult={purityResult} lang={lang} />
              <KpiCards dwlrObs={dwlrObs} purityResult={purityResult} lang={lang} />
              
              <PurityMonitor
                purityResult={purityResult}
                onCalculateCustomTest={(params) => setCustomParams(params)}
                lang={lang}
              />

              <AquacultureRiskPanel riskResult={riskResult} lang={lang} />

              <CropAdvisory
                topCrops={cropResult.topCrops}
                cropsToAvoid={cropResult.cropsToAvoid}
                locationData={locationData}
                dwlrObs={dwlrObs}
                lang={lang}
              />
            </div>
          )}

          {/* TAB: FIELD SHOWCASE */}
          {currentTab === "showcase" && (
            <FieldShowcase locationData={locationData} lang={lang} />
          )}

          {/* TAB 2: PURITY MONITOR */}
          {currentTab === "purityMonitor" && (
            <PurityMonitor
              purityResult={purityResult}
              onCalculateCustomTest={(params) => setCustomParams(params)}
              lang={lang}
            />
          )}

          {/* TAB 3: GROUNDWATER */}
          {currentTab === "groundwater" && (
            <TrendAnalysis locationData={locationData} lang={lang} />
          )}

          {/* TAB 4: HOTSPOT MAP */}
          {currentTab === "map" && (
            <HotspotMap
              locationId={locationId}
              setLocationId={(id) => {
                setLocationId(id);
                setCurrentTab("dashboard");
              }}
              lang={lang}
            />
          )}

          {/* TAB 5: ANALYSIS */}
          {currentTab === "analysis" && (
            <TrendAnalysis locationData={locationData} lang={lang} />
          )}

          {/* TAB 6: LOCATION MATRIX */}
          {currentTab === "matrix" && (
            <LocationMatrix
              onSelectLocation={(id) => {
                setLocationId(id);
                setCurrentTab("dashboard");
              }}
              lang={lang}
            />
          )}

          {/* TAB 7: CROP ADVISORY */}
          {currentTab === "advisory" && (
            <CropAdvisory
              topCrops={cropResult.topCrops}
              cropsToAvoid={cropResult.cropsToAvoid}
              locationData={locationData}
              dwlrObs={dwlrObs}
              lang={lang}
            />
          )}

          {/* TAB 8: AI ADVISOR */}
          {currentTab === "aiAdvisor" && (
            <AIAdvisorChat
              locationData={locationData}
              purityResult={purityResult}
              lang={lang}
            />
          )}

          {/* TAB 9: REPORTS */}
          {currentTab === "reports" && (
            <div class="card" style={{ textAlign: "center", padding: "3rem" }}>
              <span style={{ fontSize: "3rem" }}>📄</span>
              <h3 style={{ marginTop: "1rem" }}>Water Quality & Farming Advisory Report</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "1.5rem" }}>
                Generate and print a certified advisory report for {locationData.name}.
              </p>
              <button
                class="btn-explain-why"
                style={{ background: "var(--primary-blue)", color: "#FFF", padding: "0.75rem 2rem", fontSize: "0.9rem" }}
                onClick={() => setIsReportOpen(true)}
              >
                Download Printable Report (PDF)
              </button>
            </div>
          )}

          {/* TAB 10: COMMUNITY WATCH */}
          {currentTab === "communityWatch" && (
            <CommunityWatch lang={lang} />
          )}
        </main>
      </div>

      {/* Report Modal */}
      <ReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        locationData={locationData}
        purityResult={purityResult}
        riskResult={riskResult}
        cropResult={cropResult}
        lang={lang}
      />

      {/* Mobile Bottom Navigation Bar */}
      <MobileBottomNav currentTab={currentTab} setCurrentTab={setCurrentTab} />
    </div>
  );
}
