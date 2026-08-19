/* ==========================================================================
   AquaNexus — AI Water Advisor Engine (React)
   Context-aware hydro-agricultural assistant in English, Telugu & Hindi.
   ========================================================================== */

export class AIAdvisorEngine {
  static getResponse(questionText, locationData, purityResult, lang = "en") {
    const q = questionText.toLowerCase();
    const locName = lang === "te" ? locationData.teluguName : lang === "hi" ? locationData.hindiName : locationData.name;
    const salinity = locationData.salinity || 0.7;
    const tds = locationData.TDS || 640;
    const score = purityResult.overallScore;

    if (q.includes("irrigation") || q.includes("use") || q.includes("సాగు") || q.includes("सिंचाई")) {
      if (score >= 75) {
        if (lang === "te") {
          return `ప్రస్తుత భూగర్భ జల నాణ్యత ప్యూరిటీ స్కోరు ${score}/100 తో ${locName} లో సాధారణ పంటల సాగుకు చాలా అనుకూలంగా ఉంది. కాలువ నీరు అందుబాటులో ఉంటే బోర్లను తగ్గించండి.`;
        } else if (lang === "hi") {
          return `वर्तमान भूजल गुणवत्ता स्कोर ${score}/100 के साथ ${locName} में सामान्य फसलों की सिंचाई के लिए सुरक्षित है।`;
        } else {
          return `Yes! The groundwater in ${locName} has a healthy Purity Score of ${score}/100. It is suitable for most seasonal crops like Paddy, Black Gram, and Maize. Prioritize canal water if active.`;
        }
      } else {
        if (lang === "te") {
          return `జాగ్రత్త! నీటిలో ఉప్పుశాతం (${salinity} ppt) మరియు TDS (${tds} mg/L) ఎక్కువగా ఉన్నందున ఆరుతడి పంటలైన మినుములు లేదా కొబ్బరి తోటలకు ప్రాధాన్యం ఇవ్వండి.`;
        } else if (lang === "hi") {
          return `सावधान! लवणता (${salinity} ppt) बढ़ी हुई है। उड़द या नारियल जैसी सहनशील फसलें चुनें।`;
        } else {
          return `Caution! Salinity is elevated at ${salinity} ppt (TDS: ${tds} mg/L). High-water crops like Paddy may experience yield drops. We recommend low-water pulses or coconut.`;
        }
      }
    }

    if (q.includes("worse") || q.includes("salinity") || q.includes("ఉప్పు") || q.includes("लवणता")) {
      if (locationData.isAquacultureZone) {
        if (lang === "te") {
          return `${locName} రొయ్యల సాగు మండలం కావడం మరియు ఎండకాలంలో బోర్లను ఎక్కువగా తోడటం వలన భూగర్భంలోకి ఆక్వా ఉప్పునీరు ఇంకే ప్రమాదం ఉంది. నీటి నమూనాను ల్యాబ్‌లో పరీక్షించండి.`;
        } else if (lang === "hi") {
          return `${locName} में निकटतम झींगा तालाबों और अत्यधिक पंपिंग के कारण लवणता बढ़ सकती है।`;
        } else {
          return `In ${locName}, groundwater salinity (${salinity} ppt) can fluctuate due to nearby shrimp aquaculture effluent seepage and dry season pumping. Reduce borewell runtimes.`;
        }
      } else {
        if (lang === "te") {
          return `వర్షాలు తగ్గడం మరియు భూగర్భ నీటి మట్టం లోతుకి పడిపోవడం వలన నాణ్యత మారుతోంది. వర్షపు నీటి ఇంకుడు గుంతలు ఏర్పాటు చేయండి.`;
        } else {
          return `Water quality changes are primarily linked to seasonal groundwater drawdown and low monsoon recharge in ${locName}.`;
        }
      }
    }

    if (q.includes("crop") || q.includes("grow") || q.includes("పంట") || q.includes("फसल")) {
      if (lang === "te") {
        return `ప్రస్తుత నాణ్యత ప్రకారం మినుములు (Urad), మొక్కజొన్న (Maize) మరియు ఆయిల్ పామ్/కొబ్బరి అత్యంత అనుకూలం. అధిక నీరు మరియు తక్కువ ఉప్పు తట్టుకునే వరి వేసేముందు ఉప్పుశాతం గమనించండి.`;
      } else if (lang === "hi") {
        return `उड़द, मक्का और नारियल आपकी वर्तमान जल गुणवत्ता के लिए सबसे उपयुक्त हैं।`;
      } else {
        return `Based on your groundwater Purity Score (${score}/100) and salinity (${salinity} ppt), the top 3 recommended crops are: 1. Black Gram (Urad), 2. Maize, 3. Coconut/Oil Palm.`;
      }
    }

    if (q.includes("test") || q.includes("next") || q.includes("పరీక్ష") || q.includes("जांच")) {
      if (lang === "te") {
        return `తదుపరిగా EC (విద్యుత్ వాహకత) మరియు నైట్రేట్ (Nitrate) స్థాయిలను పరీక్షించాలని సిఫార్సు చేస్తున్నాము. AquaNexus "Test My Water" ఫారమ్‌లో వివరాలు ఎంటర్ చేయండి.`;
      } else if (lang === "hi") {
        return `हम आपको EC (विद्युत चालकता) और नाइट्रेट स्तरों का अगला परीक्षण करने की सलाह देते हैं।`;
      } else {
        return `We recommend testing Electrical Conductivity (EC) and Nitrate levels next to ensure fertilizer runoff or aquaculture discharge is within safe bounds.`;
      }
    }

    if (lang === "te") {
      return `AquaNexus ఏఐకి ధన్యవాదాలు. ${locName} లో భూగర్భ జలాల నాణ్యత స్కోరు ${score}/100. మరింత సమాచారం కోసం ల్యాబ్ పరీక్షలు చేయించండి.`;
    } else if (lang === "hi") {
      return `AquaNexus AI का उपयोग करने के लिए धन्यवाद। ${locName} में भूजल स्कोर ${score}/100 है।`;
    } else {
      return `Thank you for asking AquaNexus AI. Groundwater Purity Score for ${locName} is ${score}/100 (${purityResult.status}). Always confirm critical water changes with certified laboratory testing.`;
    }
  }
}
