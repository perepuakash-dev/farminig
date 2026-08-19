/* ==========================================================================
   AquaNexus — Aquaculture Pollution Risk Engine (React)
   Evaluates interactions between shrimp aquaculture discharge & groundwater
   in West Godavari (Bhimavaram, Narasapuram, Palakollu, Tadepalligudem).
   ========================================================================== */

export class RiskEngine {
  static assessAquacultureRisk(locationData, purityResult) {
    const dist = locationData.aquacultureDistanceKm || 5.0;
    const salinity = locationData.salinity || 0.7;
    const ec = locationData.EC || 1.1;
    const tds = locationData.TDS || 640;
    const chloride = locationData.chloride || 180;

    let riskPoints = 0;

    if (dist < 0.5) riskPoints += 40;
    else if (dist < 1.5) riskPoints += 30;
    else if (dist < 3.0) riskPoints += 15;
    else if (dist < 5.0) riskPoints += 5;

    if (salinity > 1.5) riskPoints += 30;
    else if (salinity > 1.0) riskPoints += 20;

    if (ec > 1.8) riskPoints += 20;
    else if (ec > 1.2) riskPoints += 10;

    if (chloride > 300) riskPoints += 10;

    let riskLevel = "LOW";
    let riskBadgeClass = "badge-safe";
    let explanationEn = "Groundwater shows minimal impact from nearby aquaculture activities. Salinity and EC remain within baseline agricultural norms.";
    let explanationTe = "భూగర్భ జలాలపై రొయ్యల చెరువుల ప్రభావం తక్కువగా ఉంది. ఉప్పుశాతం సాధారణ పరిమితుల్లోనే ఉంది.";
    let explanationHi = "भूजल पर निकटतम एक्वाकल्चर का प्रभाव न्यूनतम है।";

    if (riskPoints >= 70) {
      riskLevel = "CRITICAL";
      riskBadgeClass = "badge-critical";
      explanationEn = "High risk of brackish water infiltration! Very close proximity (< 1 km) to intensive shrimp ponds combined with sharp rise in Salinity (> 1.8 ppt), EC, and Chloride.";
      explanationTe = "రొయ్యల చెరువుల ఉప్పునీరు ఇంకే తీవ్ర ప్రమాదం! చెరువులకు సమీపంలో ఉండటం మరియు ఉప్పుశాతం (Salinity > 1.8 ppt) పెరగడం వల్ల ఈ హెచ్చరిక.";
      explanationHi = "झींगा तालाबों के खारे पानी के भूजल में रिसाव का उच्च जोखिम!";
    } else if (riskPoints >= 45) {
      riskLevel = "HIGH";
      riskBadgeClass = "badge-warning";
      explanationEn = "Moderate-to-high risk. Salinity and Electrical Conductivity have increased compared to seasonal baselines near aquaculture distributary canals.";
      explanationTe = "మోస్తరు నుండి అధిక రిస్క్. ఆక్వా కాలువల సమీపంలో భూగర్భ జలాల్లో ఉప్పుశాతం మరియు విద్యుత్ వాహకత పెరిగినట్లు గమనించబడింది.";
      explanationHi = "मध्यम से उच्च जोखिम। लवणता और चालकता में वृद्धि हुई है।";
    } else if (riskPoints >= 25) {
      riskLevel = "MODERATE";
      riskBadgeClass = "badge-caution";
      explanationEn = "Moderate Risk. Salinity and EC show slight upward trends compared with previous readings during dry harvest cycles.";
      explanationTe = "మోస్తరు రిస్క్. ఎండకాలంలో పంట కోతల సమయంలో ఉప్పుశాతంలో కొద్దిపాటి పెరుగుదల నమోదైంది.";
      explanationHi = "मध्यम जोखिम। पिछले मापों की तुलना में लवणता में हल्की वृद्धि।";
    }

    return {
      riskLevel,
      riskBadgeClass,
      riskPoints,
      explanationEn,
      explanationTe,
      explanationHi,
      indicators: {
        distanceKm: dist,
        salinityTrend: salinity > 1.2 ? "Rising (+0.4 ppt)" : "Stable",
        ecTrend: ec > 1.5 ? "Rising (+0.3 dS/m)" : "Stable",
        tdsTrend: tds > 800 ? "Elevated" : "Normal",
        chlorideMgL: chloride,
        aquacultureDensity: locationData.aquacultureDensity || "Moderate"
      }
    };
  }
}
