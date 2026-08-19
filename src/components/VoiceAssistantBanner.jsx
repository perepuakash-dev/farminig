import React, { useState } from "react";
import { VoiceAssistant } from "../utils/voiceAssistant";
import { Mic, MicOff, Volume2, Globe, Cpu, Smartphone, Sparkles, Activity } from "lucide-react";

export function VoiceAssistantBanner({ lang, userRole, setUserRole, onVoiceQuery, purityResult, locationData }) {
  const [isListening, setIsListening] = useState(false);
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);
  const [spokenText, setSpokenText] = useState("");

  const isTe = lang === "te";

  const handleMicClick = () => {
    if (isListening) return;

    setIsListening(true);
    setSpokenText(isTe ? "వాయిస్ వింటోంది..." : "Listening to your voice...");

    VoiceAssistant.listen(
      lang,
      (transcript) => {
        setIsListening(false);
        setSpokenText(transcript);
        if (onVoiceQuery) onVoiceQuery(transcript);
      },
      (error) => {
        setIsListening(false);
        setSpokenText(isTe ? "వాయిస్ గుర్తించబడలేదు. మళ్ళీ ప్రయత్నించండి." : "Voice not recognized. Please try again.");
      },
      () => {
        setIsListening(false);
      }
    );
  };

  const handleSpeakAdvisory = () => {
    if (isPlayingVoice) {
      VoiceAssistant.stopSpeaking();
      setIsPlayingVoice(false);
      return;
    }

    const locName = isTe ? locationData.teluguName : locationData.name;
    const summary = isTe ? purityResult.messageTe : purityResult.messageEn;
    const textToSpeak = `${isTe ? "ఆక్వానెక్సస్ జల సలహా." : "AquaNexus Water Advisory."} ${locName}. ${summary}`;

    setIsPlayingVoice(true);
    VoiceAssistant.speak(textToSpeak, lang, () => setIsPlayingVoice(false));
  };

  return (
    <div class="card" style={{ marginBottom: "1.75rem", background: "linear-gradient(135deg, #FFFFFF 0%, #F4FBF7 100%)", border: "1px solid var(--border-color)", boxShadow: "var(--shadow-md)" }}>
      {/* Top Feature Badges */}
      <div style={{ display: "flex", justifyContent: "center", gap: "2rem", paddingBottom: "1.15rem", borderBottom: "1px solid var(--border-color)", marginBottom: "1.35rem", flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", fontSize: "0.88rem", fontWeight: 700, color: "var(--primary-blue)" }}>
          <Smartphone size={20} />
          <span>Mobile-first</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", fontSize: "0.88rem", fontWeight: 700, color: "var(--primary-blue)" }}>
          <Globe size={20} />
          <span>Multilingual (తెలుగు / English / हिन्दी)</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", fontSize: "0.88rem", fontWeight: 700, color: "var(--primary-blue)" }}>
          <Cpu size={20} />
          <span>AI-enabled Intelligence</span>
        </div>
      </div>

      {/* Voice Assistant & Translation Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.35rem", marginBottom: "1.5rem" }}>
        {/* Translation Banner */}
        <div style={{ background: "linear-gradient(135deg, #ECFDF5, #F4FBF7)", border: "1.5px solid #A7F3D0", borderRadius: "16px", padding: "1.15rem", display: "flex", alignItems: "center", gap: "1.15rem" }}>
          <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "linear-gradient(135deg, #16A34A, #15803D)", color: "#FFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem", fontWeight: 800, boxShadow: "0 4px 12px rgba(22, 163, 74, 0.3)" }}>
            A/అ
          </div>
          <div>
            <h4 style={{ fontSize: "1rem", color: "var(--primary-blue)", display: "flex", alignItems: "center", gap: "6px" }}>
              <span>తెలుగు అనువాదం</span> <Sparkles size={16} color="#16A34A" />
            </h4>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "2px" }}>Instant regional Telugu translation across all advisories.</p>
          </div>
        </div>

        {/* Voice Assistant Banner */}
        <div style={{ background: "linear-gradient(135deg, #E0F2FE, #F4FBF7)", border: "1.5px solid #BAE6FD", borderRadius: "16px", padding: "1.15rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <button
              onClick={handleSpeakAdvisory}
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                background: isPlayingVoice ? "var(--status-critical)" : "linear-gradient(135deg, #0284C7, #0369A1)",
                color: "#FFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 12px rgba(2, 132, 199, 0.35)",
                transition: "transform 0.2s ease"
              }}
              title="Click to listen to spoken advisory"
            >
              <Volume2 size={26} />
            </button>
            <div>
              <h4 style={{ fontSize: "1rem", color: "var(--aqua-cyan)", display: "flex", alignItems: "center", gap: "6px" }}>
                <span>వాయిస్ సహాయకుడు</span> <Activity size={16} color="#0284C7" />
              </h4>
              <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "2px" }}>
                {isPlayingVoice ? (isTe ? "వాయిస్ చదువుతోంది..." : "Speaking advisory aloud...") : (isTe ? "సలహా వినడానికి స్పీకర్ నొక్కండి" : "Click speaker to listen to your advisory")}
              </p>
            </div>
          </div>

          <button
            onClick={handleMicClick}
            style={{
              padding: "0.75rem 1.4rem",
              background: isListening ? "var(--status-critical)" : "linear-gradient(135deg, #16A34A, #15803D)",
              color: "#FFF",
              borderRadius: "9999px",
              fontWeight: 700,
              fontSize: "0.88rem",
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              boxShadow: isListening ? "0 0 20px rgba(220, 38, 38, 0.6)" : "0 4px 15px rgba(22, 163, 74, 0.4)",
              transition: "all 0.3s ease"
            }}
          >
            {isListening ? <MicOff size={20} /> : <Mic size={20} />}
            <span>{isListening ? (isTe ? "వింటోంది..." : "Listening...") : (isTe ? "మాట్లాడండి" : "Speak Query")}</span>
          </button>
        </div>
      </div>

      {spokenText && (
        <div style={{ background: "#FFF", border: "1.5px solid var(--border-color)", padding: "0.85rem 1.15rem", borderRadius: "12px", marginBottom: "1.35rem", fontSize: "0.88rem", boxShadow: "var(--shadow-sm)" }}>
          🗣️ <strong>{isTe ? "మాట్లాడిన వాక్యం:" : "Spoken Output:"}</strong> "{spokenText}"
        </div>
      )}

      {/* User Persona Selector Cards */}
      <div>
        <h4 style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginBottom: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 800 }}>
          Select Access Persona Mode
        </h4>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.15rem" }}>
          {/* Farmer Card */}
          <div
            onClick={() => setUserRole("farmer")}
            style={{
              border: `2px solid ${userRole === "farmer" ? "var(--primary-blue)" : "var(--border-color)"}`,
              borderRadius: "16px",
              padding: "1.15rem",
              background: userRole === "farmer" ? "linear-gradient(145deg, #ECFDF5, #FFFFFF)" : "#FFF",
              cursor: "pointer",
              boxShadow: userRole === "farmer" ? "var(--shadow-md)" : "var(--shadow-sm)",
              transition: "all 0.3s ease"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", marginBottom: "0.85rem" }}>
              <div style={{ width: "42px", height: "42px", borderRadius: "50%", background: "linear-gradient(135deg, #16A34A, #15803D)", color: "#FFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "1.1rem" }}>
                F
              </div>
              <div>
                <h5 style={{ fontSize: "1rem", fontWeight: 800 }}>Farmer</h5>
                <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 600 }}>Agricultural Mode</span>
              </div>
            </div>
            <ul style={{ fontSize: "0.8rem", color: "var(--text-muted)", listStyle: "none", paddingLeft: 0, marginBottom: "1rem", display: "flex", flexDirection: "column", gap: "5px" }}>
              <li>✓ Groundwater telemetry data</li>
              <li>✓ Crop suitability advisories</li>
              <li>✓ Multilingual & Voice UI</li>
            </ul>
            <button class="btn-explain-why" style={{ width: "100%", justifyContent: "center", background: "linear-gradient(135deg, #16A34A, #15803D)", color: "#FFF" }}>
              View as Farmer →
            </button>
          </div>

          {/* Agri Officer Card */}
          <div
            onClick={() => setUserRole("officer")}
            style={{
              border: `2px solid ${userRole === "officer" ? "var(--agri-green)" : "var(--border-color)"}`,
              borderRadius: "16px",
              padding: "1.15rem",
              background: userRole === "officer" ? "linear-gradient(145deg, #ECFDF5, #FFFFFF)" : "#FFF",
              cursor: "pointer",
              boxShadow: userRole === "officer" ? "var(--shadow-md)" : "var(--shadow-sm)",
              transition: "all 0.3s ease"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", marginBottom: "0.85rem" }}>
              <div style={{ width: "42px", height: "42px", borderRadius: "50%", background: "linear-gradient(135deg, #0284C7, #0369A1)", color: "#FFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "1.1rem" }}>
                A
              </div>
              <div>
                <h5 style={{ fontSize: "1rem", fontWeight: 800 }}>Agri Officer</h5>
                <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 600 }}>Inspection Mode</span>
              </div>
            </div>
            <ul style={{ fontSize: "0.8rem", color: "var(--text-muted)", listStyle: "none", paddingLeft: 0, marginBottom: "1rem", display: "flex", flexDirection: "column", gap: "5px" }}>
              <li>✓ DWLR well monitoring</li>
              <li>✓ Review regional advisories</li>
              <li>✓ Location matrix & audit</li>
            </ul>
            <button class="btn-explain-why" style={{ width: "100%", justifyContent: "center", background: "linear-gradient(135deg, #0284C7, #0369A1)", color: "#FFF" }}>
              Login as Officer →
            </button>
          </div>

          {/* Administrator Card */}
          <div
            onClick={() => setUserRole("admin")}
            style={{
              border: `2px solid ${userRole === "admin" ? "#D97706" : "var(--border-color)"}`,
              borderRadius: "16px",
              padding: "1.15rem",
              background: userRole === "admin" ? "linear-gradient(145deg, #FEF3C7, #FFFFFF)" : "#FFF",
              cursor: "pointer",
              boxShadow: userRole === "admin" ? "var(--shadow-md)" : "var(--shadow-sm)",
              transition: "all 0.3s ease"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", marginBottom: "0.85rem" }}>
              <div style={{ width: "42px", height: "42px", borderRadius: "50%", background: "linear-gradient(135deg, #D97706, #B45309)", color: "#FFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "1.1rem" }}>
                A
              </div>
              <div>
                <h5 style={{ fontSize: "1rem", fontWeight: 800 }}>Administrator</h5>
                <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 600 }}>System Control Mode</span>
              </div>
            </div>
            <ul style={{ fontSize: "0.8rem", color: "var(--text-muted)", listStyle: "none", paddingLeft: 0, marginBottom: "1rem", display: "flex", flexDirection: "column", gap: "5px" }}>
              <li>✓ Analytics dashboard</li>
              <li>✓ Policy controls & IoT config</li>
              <li>✓ Audit trail & system logs</li>
            </ul>
            <button class="btn-explain-why" style={{ width: "100%", justifyContent: "center", background: "linear-gradient(135deg, #D97706, #B45309)", color: "#FFF" }}>
              Login as Admin →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
