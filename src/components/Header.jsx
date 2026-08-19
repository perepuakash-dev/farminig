import React from "react";
import { TRANSLATIONS } from "../data/i18n";
import { Bell, Menu } from "lucide-react";

export function Header({ lang, setLang, onToggleSidebar, onToggleNotif, onOpenReport }) {
  const t = TRANSLATIONS[lang];

  return (
    <header class="app-topbar">
      <div class="topbar-left">
        <button class="mobile-nav-toggle" onClick={onToggleSidebar}>
          <Menu size={22} />
        </button>
        <div class="topbar-title-wrap">
          <h2>{t.welcomeGreeting}</h2>
          <p>{t.welcomeSub}</p>
        </div>
      </div>

      <div class="topbar-right">
        {/* Language Switcher */}
        <div class="lang-selector-group">
          <button
            class={`lang-btn ${lang === "en" ? "active" : ""}`}
            onClick={() => setLang("en")}
          >
            English
          </button>
          <button
            class={`lang-btn ${lang === "te" ? "active" : ""}`}
            onClick={() => setLang("te")}
          >
            తెలుగు
          </button>
          <button
            class={`lang-btn ${lang === "hi" ? "active" : ""}`}
            onClick={() => setLang("hi")}
          >
            हिन्दी
          </button>
        </div>

        {/* Notification Bell */}
        <div class="icon-btn-wrap">
          <button class="icon-btn" onClick={onToggleNotif} title="Notifications">
            <Bell size={18} />
            <span class="badge-dot"></span>
          </button>
        </div>

        {/* Farmer Profile Pill */}
        <div class="farmer-profile-pill">
          <div class="farmer-avatar">PR</div>
          <div class="farmer-info">
            <span class="farmer-name">Palasani Raghavayya</span>
            <span class="farmer-loc">West Godavari, AP</span>
          </div>
        </div>
      </div>
    </header>
  );
}
