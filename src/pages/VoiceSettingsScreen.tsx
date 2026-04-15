import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Mic, MicOff, Globe } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import BottomNav from "@/components/BottomNav";
import { useLanguage, LangCode } from "@/contexts/LanguageContext";

const languages = [
  { code: "en" as LangCode, label: "English", native: "English", sample: "Take your medicine after food" },
  { code: "hi" as LangCode, label: "Hindi", native: "हिन्दी", sample: "खाने के बाद अपनी दवा लें" },
  { code: "kn" as LangCode, label: "Kannada", native: "ಕನ್ನಡ", sample: "ಊಟದ ನಂತರ ನಿಮ್ಮ ಔಷಧಿ ತೆಗೆದುಕೊಳ್ಳಿ" },
];

const VoiceSettingsScreen = () => {
  const navigate = useNavigate();
  const { lang, setLang, speak, tr } = useLanguage();
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const recognitionRef = useRef<any>(null);

  // Voice command recognition
  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";
    recognitionRef.current = recognition;

    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript.toLowerCase();
      setTranscript(text);
      setListening(false);

      if (text.includes("hindi") || text.includes("हिन्दी")) {
        setLang("hi");
      } else if (text.includes("kannada") || text.includes("ಕನ್ನಡ")) {
        setLang("kn");
      } else if (text.includes("english")) {
        setLang("en");
      }
    };

    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);

    recognition.start();
    setListening(true);
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  return (
    <MobileLayout>
      <div className="pb-20">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-muted-foreground mb-4">
          <ArrowLeft size={18} /> Back
        </button>

        <h1 className="text-xl font-bold text-foreground mb-1">{tr("voice_language")}</h1>
        <p className="text-sm text-muted-foreground mb-6">Choose your preferred language for voice and text</p>

        {/* Voice command section */}
        <div className="bg-accent rounded-2xl p-5 mb-6 text-center">
          <p className="text-sm font-medium text-accent-foreground mb-3">Say a command like:</p>
          <p className="text-sm text-muted-foreground italic mb-4">"Change language to Hindi" or "Switch to Kannada"</p>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={listening ? stopListening : startListening}
            className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center shadow-elevated ${
              listening ? "bg-destructive text-destructive-foreground animate-pulse" : "bg-primary text-primary-foreground"
            }`}
          >
            {listening ? <MicOff size={24} /> : <Mic size={24} />}
          </motion.button>
          {listening && <p className="text-sm text-primary font-medium mt-3">Listening...</p>}
          {transcript && !listening && (
            <p className="text-sm text-muted-foreground mt-3">Heard: "{transcript}"</p>
          )}
        </div>

        {/* Language selection */}
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Select Language</h2>
        <div className="space-y-3 mb-6">
          {languages.map(({ code, label, native, sample }, i) => (
            <motion.button
              key={code}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => setLang(code)}
              className={`w-full rounded-2xl p-5 flex items-center gap-4 transition-colors ${
                lang === code ? "bg-primary/10 border-2 border-primary" : "bg-card shadow-card border border-border"
              }`}
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                lang === code ? "bg-primary text-primary-foreground" : "bg-accent text-primary"
              }`}>
                {lang === code ? <Check size={18} /> : <Globe size={18} />}
              </div>
              <div className="flex-1 text-left">
                <p className="font-bold text-foreground text-base">{label}</p>
                <p className="text-sm text-muted-foreground">{native}</p>
                <p className="text-sm text-muted-foreground mt-1 italic">"{sample}"</p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Preview */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            const l = languages.find(l => l.code === lang)!;
            speak(l.sample);
          }}
          className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-semibold text-base shadow-elevated"
        >
          🔊 Preview Voice
        </motion.button>
      </div>
      <BottomNav />
    </MobileLayout>
  );
};

export default VoiceSettingsScreen;
