import React, { useState, useRef, useEffect } from "react";
import { TRANSLATIONS } from "../data/i18n";
import { AIAdvisorEngine } from "../engines/aiAdvisorEngine";
import { VoiceAssistant } from "../utils/voiceAssistant";
import { Send, Bot, Mic, MicOff, Volume2 } from "lucide-react";

export function AIAdvisorChat({ locationData, purityResult, lang }) {
  const t = TRANSLATIONS[lang];
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello Palasani Raghavayya! I am AquaNexus AI Water Advisor. Ask me anything about your groundwater, crop suitability, or salinity in West Godavari!"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [playingMsgIdx, setPlayingMsgIdx] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (textToSend) => {
    const text = textToSend || inputValue.trim();
    if (!text) return;

    const newMsgs = [...messages, { sender: "user", text }];
    setMessages(newMsgs);
    if (!textToSend) setInputValue("");

    setTimeout(() => {
      const reply = AIAdvisorEngine.getResponse(text, locationData, purityResult, lang);
      setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
      VoiceAssistant.speak(reply, lang);
    }, 500);
  };

  const handleMicClick = () => {
    if (isListening) return;

    setIsListening(true);
    VoiceAssistant.listen(
      lang,
      (transcript) => {
        setIsListening(false);
        setInputValue(transcript);
        handleSend(transcript);
      },
      (error) => {
        setIsListening(false);
      },
      () => {
        setIsListening(false);
      }
    );
  };

  const handleSpeakMsg = (text, idx) => {
    if (playingMsgIdx === idx) {
      VoiceAssistant.stopSpeaking();
      setPlayingMsgIdx(null);
      return;
    }

    setPlayingMsgIdx(idx);
    VoiceAssistant.speak(text, lang, () => setPlayingMsgIdx(null));
  };

  const samplePrompts = [
    "Can I use this groundwater for irrigation?",
    "Why is my water quality getting worse?",
    "Which crop is suitable for my water?",
    "Is my salinity increasing?",
    "What should I test next?"
  ];

  return (
    <div class="ai-advisor-container">
      <div class="ai-advisor-header">
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Bot size={22} />
          <div>
            <h3>{t.aiAdvisorTitle}</h3>
            <p style={{ fontSize: "0.75rem", color: "var(--aqua-cyan)" }}>{t.aiAdvisorSub}</p>
          </div>
        </div>
        <span class="badge badge-safe">VOICE ENABLED</span>
      </div>

      <div class="ai-messages-box">
        {messages.map((msg, idx) => (
          <div key={idx} style={{ display: "flex", alignItems: "center", gap: "0.5rem", width: "100%", justifyContent: msg.sender === "user" ? "flex-end" : "flex-start" }}>
            {msg.sender === "bot" && (
              <button
                onClick={() => handleSpeakMsg(msg.text, idx)}
                style={{
                  background: playingMsgIdx === idx ? "var(--status-critical)" : "var(--primary-blue-light)",
                  color: playingMsgIdx === idx ? "#FFF" : "var(--primary-blue)",
                  padding: "4px",
                  borderRadius: "50%"
                }}
                title="Click to listen"
              >
                <Volume2 size={16} />
              </button>
            )}

            <div class={`chat-bubble ${msg.sender}`}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Sample Prompt Chips */}
      <div class="sample-prompts-bar">
        {samplePrompts.map((prompt, idx) => (
          <button
            key={idx}
            class="prompt-chip"
            onClick={() => handleSend(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Bar with Mic & Send */}
      <div class="ai-input-bar">
        <button
          onClick={handleMicClick}
          style={{
            width: "42px",
            height: "42px",
            borderRadius: "50%",
            background: isListening ? "var(--status-critical)" : "var(--primary-blue-light)",
            color: isListening ? "#FFF" : "var(--primary-blue)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
          title="Click to speak your question"
        >
          {isListening ? <MicOff size={18} /> : <Mic size={18} />}
        </button>

        <input
          type="text"
          class="ai-input-field"
          placeholder={isListening ? "Listening to your voice..." : "Ask a question in English, తెలుగు, or हिन्दी..."}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === "Enter") handleSend();
          }}
        />

        <button class="ai-send-btn" onClick={() => handleSend()}>
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}
