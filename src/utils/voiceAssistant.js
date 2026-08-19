/* ==========================================================================
   AquaNexus — Voice Assistant Utility (Web Speech API)
   Speech Recognition (Speech-to-Text) & Speech Synthesis (Text-to-Speech)
   Supports Telugu (te-IN), English (en-IN), and Hindi (hi-IN).
   ========================================================================== */

export class VoiceAssistant {
  static getSpeechLang(lang) {
    if (lang === "te") return "te-IN";
    if (lang === "hi") return "hi-IN";
    return "en-IN";
  }

  // Text-to-Speech (Reads text aloud to the farmer)
  static speak(text, lang = "en", onEndCallback = null) {
    if (!("speechSynthesis" in window)) {
      console.warn("Speech Synthesis is not supported in this browser.");
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    // Clean text of markdown / symbols
    const cleanText = text.replace(/[*#_~`]/g, "");

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = this.getSpeechLang(lang);
    utterance.rate = 0.95; // Slightly slower for clear farmer understanding
    utterance.pitch = 1.0;

    if (onEndCallback) {
      utterance.onend = onEndCallback;
      utterance.onerror = onEndCallback;
    }

    window.speechSynthesis.speak(utterance);
  }

  static stopSpeaking() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  // Speech Recognition (Listens to farmer's voice input)
  static listen(lang = "en", onResultCallback, onErrorCallback, onEndCallback) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      if (onErrorCallback) onErrorCallback("Speech Recognition API is not supported in this browser. Please use Chrome/Edge.");
      return null;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = this.getSpeechLang(lang);
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      if (event.results && event.results.length > 0) {
        const transcript = event.results[0][0].transcript;
        if (onResultCallback) onResultCallback(transcript);
      }
    };

    recognition.onerror = (event) => {
      console.warn("Speech recognition error:", event.error);
      if (onErrorCallback) onErrorCallback(event.error);
    };

    recognition.onend = () => {
      if (onEndCallback) onEndCallback();
    };

    recognition.start();
    return recognition;
  }
}
