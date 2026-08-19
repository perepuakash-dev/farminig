/* ==========================================================================
   AquaNexus — Crop Suitability & Decision Engine (React)
   ========================================================================== */

import { CROPS_DATA } from "../data/cropsData";

export class CropEngine {
  static evaluateCrops(locationData, dwlrObs, purityResult, currentSeason = "Kharif") {
    const evaluated = [];
    const salinityPpt = locationData.salinity || 0.7;
    const depthM = dwlrObs.currentDepth;
    const canalAvailable = dwlrObs.canalStatus === "Available";

    for (const key in CROPS_DATA) {
      const crop = CROPS_DATA[key];
      let score = 85;

      if (!crop.seasons.includes(currentSeason)) {
        score -= 25;
      }

      if (salinityPpt > crop.salinityTolerancePpt) {
        const penalty = (salinityPpt - crop.salinityTolerancePpt) * 35;
        score -= Math.min(45, penalty);
      } else {
        score += 5;
      }

      if (crop.waterDemand === "High" && depthM > 10.0 && !canalAvailable) {
        score -= 40;
      } else if (crop.waterDemand === "High" && canalAvailable) {
        score += 10;
      }

      if (crop.waterDemand === "Low" && (depthM > 8.0 || salinityPpt > 1.2)) {
        score += 15;
      }

      score = Math.min(98, Math.max(15, Math.round(score)));

      let suitability = "High Suitability";
      let badgeClass = "badge-safe";

      if (score < 50) {
        suitability = "Avoid / High Risk";
        badgeClass = "badge-critical";
      } else if (score < 72) {
        suitability = "Moderate Suitability";
        badgeClass = "badge-caution";
      }

      evaluated.push({ ...crop, score, suitability, badgeClass });
    }

    evaluated.sort((a, b) => b.score - a.score);

    const topCrops = evaluated.slice(0, 3);
    const cropsToAvoid = evaluated.filter(c => c.score < 55).slice(0, 2);

    if (cropsToAvoid.length === 0) {
      cropsToAvoid.push(evaluated[evaluated.length - 1]);
    }

    return { allEvaluated: evaluated, topCrops, cropsToAvoid };
  }
}
