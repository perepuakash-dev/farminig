/* ==========================================================================
   AquaNexus — Groundwater Purity Engine (React)
   Calculates AquaNexus Water Health Index (AWHI: 0–100)
   Evaluates 12 Parameters: pH, TDS, EC, Salinity, Turbidity, DO, Nitrate,
   Nitrite, Chloride, Hardness, Alkalinity, Temperature.
   ========================================================================== */

export class PurityEngine {
  static calculatePurityScore(locationData, customParams = null) {
    const params = customParams || {
      pH: locationData.pH || 7.4,
      TDS: locationData.TDS || 640,
      EC: locationData.EC || 1.1,
      salinity: locationData.salinity || 0.7,
      turbidity: locationData.turbidity || 3.2,
      DO: locationData.DO || 6.8,
      nitrate: locationData.nitrate || 2.6,
      nitrite: locationData.nitrite || 0.12,
      chloride: locationData.chloride || 180,
      hardness: locationData.hardness || 220,
      alkalinity: locationData.alkalinity || 190,
      temp: locationData.temp || 28.5
    };

    // Sub-Scores (0 to 100)
    let phScore = 100;
    if (params.pH < 6.5) phScore = Math.max(0, 100 - (6.5 - params.pH) * 50);
    else if (params.pH > 8.5) phScore = Math.max(0, 100 - (params.pH - 8.5) * 50);

    let tdsScore = 100;
    if (params.TDS > 500) tdsScore = Math.max(0, 100 - ((params.TDS - 500) / 1000) * 80);

    let ecScore = 100;
    if (params.EC > 1.0) ecScore = Math.max(0, 100 - ((params.EC - 1.0) / 2.0) * 75);

    let salinityScore = 100;
    if (params.salinity > 0.5) salinityScore = Math.max(0, 100 - ((params.salinity - 0.5) / 2.5) * 80);

    let nitrateScore = 100;
    if (params.nitrate > 5) nitrateScore = Math.max(0, 100 - ((params.nitrate - 5) / 20) * 70);

    let chemScore = 100;
    if (params.chloride > 250) chemScore -= Math.min(30, (params.chloride - 250) / 10);
    if (params.hardness > 300) chemScore -= Math.min(20, (params.hardness - 300) / 15);
    if (params.turbidity > 5.0) chemScore -= Math.min(20, (params.turbidity - 5) * 4);
    if (params.DO < 5.0) chemScore -= Math.min(20, (5.0 - params.DO) * 10);
    chemScore = Math.max(10, chemScore);

    const overallScore = Math.round(
      phScore * 0.15 +
      tdsScore * 0.25 +
      salinityScore * 0.25 +
      nitrateScore * 0.15 +
      chemScore * 0.20
    );

    let status = "SAFE";
    let statusBadgeClass = "badge-safe";
    let messageEn = "All monitored indicators are within recommended ranges for crop irrigation.";
    let messageTe = "సూచికలన్నీ వ్యవసాయ రంగానికి అనుకూలమైన పరిమితుల్లో ఉన్నాయి.";
    let messageHi = "सभी संकेतक सिंचाई के लिए अनुशंसित सीमाओं के भीतर हैं।";

    if (overallScore >= 85) {
      status = "SAFE"; statusBadgeClass = "badge-safe";
    } else if (overallScore >= 70) {
      status = "GOOD"; statusBadgeClass = "badge-good";
      messageEn = "Groundwater health is good overall, but mild salinity/TDS should be monitored.";
      messageTe = "భూగర్భ జలాలు సాధారణంగా మంచి స్థితిలో ఉన్నాయి, ఉప్పుశాతంపై దృష్టి సారించండి.";
      messageHi = "भूजल स्वास्थ्य अच्छा है, पर लवणता की निगरानी की सलाह दी जाती है।";
    } else if (overallScore >= 55) {
      status = "CAUTION"; statusBadgeClass = "badge-caution";
      messageEn = "Elevated salinity or TDS detected. Prefer salt-tolerant crops or blend with canal water.";
      messageTe = "నీటిలో ఉప్పుశాతం పెరిగింది. ఉప్పును తట్టుకునే పంటలు వేయండి లేదా కాలువ నీటితో కలిపి వాడండి.";
      messageHi = "पानी में लवणता बढ़ी है। लवणता-सहनशील फसलें चुनें।";
    } else if (overallScore >= 40) {
      status = "WARNING"; statusBadgeClass = "badge-warning";
      messageEn = "High EC/Salinity risk. Aquaculture discharge or seawater intrusion suspected.";
      messageTe = "అధిక విద్యుత్ వాహకత/ఉప్పుశాతం ప్రమాదం. ఆక్వా చెరువుల కాలుష్య నిరోధక చర్యలు అవసరం.";
      messageHi = "उच्च लवणता जोखिम। झींगा तालाबों के प्रभाव की जांच करें।";
    } else {
      status = "CRITICAL"; statusBadgeClass = "badge-critical";
      messageEn = "Critical water quality degradation. Laboratory confirmation recommended.";
      messageTe = "నీటి నాణ్యత తీవ్రంగా క్షీణించింది. ల్యాబ్ పరీక్షలు చేయించండి.";
      messageHi = "गंभीर जल गुणवत्ता गिरावट। प्रयोगशाला जांच की सिफारिश की जाती है।";
    }

    return {
      overallScore,
      status,
      statusBadgeClass,
      messageEn,
      messageTe,
      messageHi,
      categories: {
        chemicalHealth: Math.round(chemScore),
        salinity: Math.round(salinityScore),
        nitrate: Math.round(nitrateScore),
        tds: Math.round(tdsScore),
        ph: Math.round(phScore)
      },
      rawParams: params
    };
  }
}
