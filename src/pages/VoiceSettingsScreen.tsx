import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Volume2, Play, Check } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";

const languages = [
  { code: "en-US", label: "English", sample: "Take your medicine now" },
  { code: "hi-IN", label: "Hindi", sample: "अपनी दवा अब लें" },
  { code: "kn-IN", label: "Kannada", sample: "ಈಗ ನಿಮ್ಮ ಔಷಧಿ ತೆಗೆದುಕೊಳ್ಳಿ" },
  { code: "ta-IN", label: "Tamil", sample: "இப்போது உங்கள் மருந்தை எடுங்கள்" },
  { code: "te-IN", label: "Telugu", sample: "ఇప్పుడు మీ మందు తీసుకోండి" },
];

const tones = [
  { id: "friendly", label: "Friendly", rate: 0.9, pitch: 1.1 },
  { id: "formal", label: "Formal", rate: 0.85, pitch: 0.95 },
];

const VoiceSettingsScreen = () => {
  const navigate = useNavigate();
  const [selectedLang, setSelectedLang] = useState("en-US");
  const [selectedTone, setSelectedTone] = useState("friendly");

  const preview = (text: string, lang: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const tone = tones.find((t) => t.id === selectedTone)!;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = tone.rate;
      utterance.pitch = tone.pitch;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <MobileLayout>
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-muted-foreground mb-4">
        <ArrowLeft size={18} /> Back
      </button>

      <h1 className="text-xl font-bold text-foreground mb-1">Voice Settings</h1>
      <p className="text-xs text-muted-foreground mb-6">Choose language and tone for voice instructions</p>

      {/* Language selection */}
      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Language</h2>
      <div className="space-y-2 mb-6">
        {languages.map(({ code, label, sample }, i) => (
          <motion.button
            key={code}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => setSelectedLang(code)}
            className={`w-full rounded-xl p-4 flex items-center gap-3 transition-colors ${
              selectedLang === code ? "bg-primary/10 border border-primary/30" : "bg-card shadow-card"
            }`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              selectedLang === code ? "bg-primary text-primary-foreground" : "bg-accent text-primary"
            }`}>
              {selectedLang === code ? <Check size={14} /> : <Volume2 size={14} />}
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-foreground text-sm">{label}</p>
              <p className="text-[11px] text-muted-foreground">{sample}</p>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); preview(sample, code); }}
              className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center"
            >
              <Play className="text-primary" size={12} />
            </button>
          </motion.button>
        ))}
      </div>

      {/* Tone selection */}
      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Tone</h2>
      <div className="grid grid-cols-2 gap-3 mb-6">
        {tones.map(({ id, label }) => (
          <motion.button
            key={id}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedTone(id)}
            className={`rounded-xl p-4 text-center transition-colors ${
              selectedTone === id
                ? "bg-primary text-primary-foreground shadow-elevated"
                : "bg-card shadow-card text-foreground"
            }`}
          >
            <p className="font-semibold text-sm">{label}</p>
          </motion.button>
        ))}
      </div>

      {/* Preview */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          const lang = languages.find((l) => l.code === selectedLang)!;
          preview(lang.sample, lang.code);
        }}
        className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-semibold text-base shadow-elevated flex items-center justify-center gap-2"
      >
        <Play size={18} /> Preview Voice
      </motion.button>
    </MobileLayout>
  );
};

export default VoiceSettingsScreen;
