/* ==========================================================================
   AquaNexus — DWLR Hydrograph Telemetry Engine (React)
   ========================================================================== */

export class DwlrEngine {
  static getObservation(locationData, simulationPreset = "simNormal") {
    let depth = locationData.baseDepth;
    let change = locationData.sevenDayChangeCm;
    let trend = "Stable";

    if (simulationPreset === "simDroughtStress") {
      depth += 2.2;
      change = -28;
      trend = "Rapidly Declining";
    } else if (simulationPreset === "simMonsoonSurge") {
      depth = Math.max(1.2, depth - 1.8);
      change = +45;
      trend = "Rising";
    } else if (simulationPreset === "simRapidPumping") {
      depth += 1.4;
      change = -22;
      trend = "Declining";
    } else {
      if (change < -10) trend = "Declining";
      else if (change > 10) trend = "Rising";
    }

    return {
      currentDepth: Number(depth.toFixed(2)),
      prevDepth: locationData.prevDepth,
      sevenDayChangeCm: change,
      trend,
      forecastRainfall: locationData.forecastRainfall,
      canalStatus: locationData.canalAvailability
    };
  }

  static generate30DaySeries(locationData, currentDepth, forecastRainfall) {
    const labels = [];
    const depths = [];
    const rainfalls = [];

    const today = new Date();
    const baseDepth = currentDepth;

    for (let i = 23; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      labels.push(`${d.getDate()}/${d.getMonth() + 1}`);

      const noise = (Math.sin(i * 0.5) * 0.15);
      const rainVal = i === 12 ? 18 : i === 18 ? 25 : i === 3 ? 12 : 0;
      rainfalls.push(rainVal);

      const calculatedDepth = baseDepth + (i * 0.04) + noise - (rainVal > 0 ? 0.25 : 0);
      depths.push(Number(calculatedDepth.toFixed(2)));
    }

    for (let f = 1; f <= 6; f++) {
      const d = new Date(today);
      d.setDate(d.getDate() + f);
      labels.push(`F-${f}`);
      const fRain = f === 2 ? forecastRainfall : 0;
      rainfalls.push(fRain);

      const fDepth = baseDepth - (fRain > 10 ? 0.3 : -0.05 * f);
      depths.push(Number(fDepth.toFixed(2)));
    }

    return { labels, depths, rainfalls };
  }
}
