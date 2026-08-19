import React, { useState } from "react";
import { Sprout, Wheat, TreePalm, Trees, Droplets, Sun } from "lucide-react";

export function CropIcon({ cropId, size = 56 }) {
  const [imgError, setImgError] = useState(false);

  // Custom Local High-Definition Photography Image Assets
  const cropImages = {
    paddy: "/paddy_rice_crop.jpg",
    sugarcane: "/sugarcane_crop.jpg",
    oilPalm: "/oil_palm_crop.jpg",
    coconut: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=200&q=80",
    maize: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=200&q=80",
    blackGram: "https://images.unsplash.com/photo-1515543904379-3d757afe72e3?auto=format&fit=crop&w=200&q=80",
    bengalGram: "https://images.unsplash.com/photo-1515543904379-3d757afe72e3?auto=format&fit=crop&w=200&q=80",
    groundnut: "https://images.unsplash.com/photo-1515543904379-3d757afe72e3?auto=format&fit=crop&w=200&q=80"
  };

  const cropColors = {
    paddy: { bg: "#ECFDF5", border: "#16A34A", text: "#15803D" },
    sugarcane: { bg: "#FEF9C3", border: "#15803D", text: "#064E3B" },
    oilPalm: { bg: "#FFEDD5", border: "#D97706", text: "#B45309" },
    coconut: { bg: "#E0F2FE", border: "#0284C7", text: "#0369A1" },
    maize: { bg: "#FEF3C7", border: "#D97706", text: "#9A3412" }
  };

  const config = cropColors[cropId] || { bg: "#ECFDF5", border: "#16A34A", text: "#15803D" };
  const imageUrl = cropImages[cropId];

  if (imageUrl && !imgError) {
    return (
      <div
        style={{
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: "50%",
          overflow: "hidden",
          border: `2.5px solid ${config.border}`,
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.18)",
          flexShrink: 0,
          background: config.bg,
          position: "relative"
        }}
      >
        <img
          src={imageUrl}
          alt={cropId}
          onError={() => setImgError(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block"
          }}
        />
      </div>
    );
  }

  // Fallback to Sleek Lucide Icons
  const renderLucideIcon = () => {
    switch (cropId) {
      case "paddy": return <Wheat size={size * 0.5} color={config.text} />;
      case "sugarcane": return <Trees size={size * 0.5} color={config.text} />;
      case "oilPalm": return <TreePalm size={size * 0.5} color={config.text} />;
      case "coconut": return <Droplets size={size * 0.5} color={config.text} />;
      case "maize": return <Sun size={size * 0.5} color={config.text} />;
      default: return <Sprout size={size * 0.5} color={config.text} />;
    }
  };

  return (
    <div
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: "50%",
        background: config.bg,
        border: `2.5px solid ${config.border}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 12px rgba(22, 163, 74, 0.2)",
        flexShrink: 0
      }}
    >
      {renderLucideIcon()}
    </div>
  );
}
