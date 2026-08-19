import React from "react";
import { TRANSLATIONS } from "../data/i18n";
import { 
  LayoutDashboard, ShieldAlert, Droplets, MapPin, 
  LineChart, Table, Sprout, Bot, FileText, Users, Maximize2 
} from "lucide-react";

export function Sidebar({ currentTab, setCurrentTab, lang, isOpen }) {
  const t = TRANSLATIONS[lang];

  const navItems = [
    { id: "dashboard", label: t.navDashboard, icon: LayoutDashboard },
    { id: "showcase", label: t.navShowcase || "Field Showcase", icon: Maximize2 },
    { id: "purityMonitor", label: t.navPurityMonitor, icon: ShieldAlert },
    { id: "groundwater", label: t.navGroundwater, icon: Droplets },
    { id: "map", label: t.mapTitle, icon: MapPin },
    { id: "analysis", label: t.navAnalysis, icon: LineChart },
    { id: "matrix", label: t.navMatrix, icon: Table },
    { id: "advisory", label: t.navAdvisory, icon: Sprout },
    { id: "aiAdvisor", label: t.navAIAdvisor, icon: Bot },
    { id: "reports", label: t.navReports, icon: FileText },
    { id: "communityWatch", label: t.navCommunityWatch, icon: Users }
  ];

  return (
    <aside class={`app-sidebar ${isOpen ? "show" : ""}`}>
      <div class="sidebar-header">
        <div class="brand-logo-icon">💧</div>
        <div class="brand-title-wrap">
          <h1>{t.appTitle}</h1>
          <p>{t.tagline}</p>
        </div>
      </div>

      <nav class="sidebar-nav">
        <div class="nav-section-title">Aqua Intelligence</div>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.id}
              class={`sidebar-nav-item ${currentTab === item.id ? "active" : ""}`}
              onClick={() => setCurrentTab(item.id)}
            >
              <span class="nav-icon"><Icon size={18} /></span>
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>

      <div class="sidebar-footer">
        <div class="sidebar-footer-card">
          <h5>West Godavari Focus</h5>
          <p>Bhimavaram • Tanuku • Palakollu • Narasapuram • Tadepalligudem</p>
        </div>
      </div>
    </aside>
  );
}
