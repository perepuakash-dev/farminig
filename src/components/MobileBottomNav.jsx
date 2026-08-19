import React from "react";
import { Home, ShieldAlert, LineChart, MapPin, Bot } from "lucide-react";

export function MobileBottomNav({ currentTab, setCurrentTab }) {
  const items = [
    { id: "dashboard", label: "Home", icon: Home },
    { id: "purityMonitor", label: "Water", icon: ShieldAlert },
    { id: "analysis", label: "Analysis", icon: LineChart },
    { id: "map", label: "Map", icon: MapPin },
    { id: "aiAdvisor", label: "AI Help", icon: Bot }
  ];

  return (
    <nav class="mobile-bottom-nav">
      {items.map(item => {
        const Icon = item.icon;
        return (
          <a
            key={item.id}
            class={`mobile-nav-item ${currentTab === item.id ? "active" : ""}`}
            onClick={() => setCurrentTab(item.id)}
          >
            <Icon size={20} />
            <span>{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
