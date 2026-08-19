import React from "react";
import { Droplets, AlertTriangle, CloudRain } from "lucide-react";

export function NotificationDrawer({ isOpen }) {
  if (!isOpen) return null;

  return (
    <div class="notification-drawer show">
      <div class="notification-header">
        <h4 style={{ fontSize: "0.85rem" }}>Notifications Center</h4>
        <span class="badge badge-info">3 New</span>
      </div>
      <div class="notification-list">
        <div class="notification-item unread">
          <Droplets size={18} color="var(--primary-blue)" />
          <div>
            <strong style={{ fontSize: "0.8rem" }}>Groundwater level updated</strong>
            <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Tadepalligudem table stable at 5.8 m bgl.</p>
          </div>
        </div>
        <div class="notification-item unread">
          <AlertTriangle size={18} color="var(--status-caution)" />
          <div>
            <strong style={{ fontSize: "0.8rem" }}>Salinity alert in Bhimavaram</strong>
            <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>EC increased to 1.9 dS/m near tail-end canal.</p>
          </div>
        </div>
        <div class="notification-item">
          <CloudRain size={18} color="var(--aqua-cyan)" />
          <div>
            <strong style={{ fontSize: "0.8rem" }}>Rain expected in 48h</strong>
            <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>IMD predicts 18 mm rainfall in West Godavari.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
