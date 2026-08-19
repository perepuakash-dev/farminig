import React from "react";

export function WaterHealthBanner({ purityResult, lang }) {
  const isTe = lang === "te";
  const isHi = lang === "hi";

  const msg = isTe ? purityResult.messageTe : isHi ? purityResult.messageHi : purityResult.messageEn;
  const isSafe = purityResult.status === "SAFE" || purityResult.status === "GOOD";

  return (
    <div class={`water-health-banner banner-${purityResult.status.toLowerCase()}`}>
      <div class="banner-left">
        <div class="banner-status-badge">
          {isSafe ? "✓" : "⚠️"}
        </div>
        <div class="banner-info">
          <h3>{purityResult.status} — Groundwater Health</h3>
          <p>{msg}</p>
        </div>
      </div>
      <span class={`badge ${purityResult.statusBadgeClass}`} style={{ fontSize: "0.9rem" }}>
        {purityResult.status}
      </span>
    </div>
  );
}
