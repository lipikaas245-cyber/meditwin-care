import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, Pause } from "lucide-react";

interface VoiceButtonProps {
  text: string;
  size?: "sm" | "md";
  className?: string;
  autoPlay?: boolean;
  showSubtitle?: boolean;
  lang?: string;
}

const VoiceButton = ({ text, size = "md", className = "", autoPlay = false, showSubtitle = false, lang = "en-US" }: VoiceButtonProps) => {
  const [speaking, setSpeaking] = useState(false);
  const [subtitle, setSubtitle] = useState("");
  const hasAutoPlayed = useRef(false);

  const speak = useCallback((textToSpeak: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.rate = 0.9;
      utterance.lang = lang;
      utterance.onstart = () => {
        setSpeaking(true);
        if (showSubtitle) setSubtitle(textToSpeak);
      };
      utterance.onend = () => { setSpeaking(false); setSubtitle(""); };
      utterance.onerror = () => { setSpeaking(false); setSubtitle(""); };
      window.speechSynthesis.speak(utterance);
    }
  }, [lang, showSubtitle]);

  const toggleVoice = useCallback(() => {
    if (speaking) {
      window.speechSynthesis?.cancel();
      setSpeaking(false);
      setSubtitle("");
      return;
    }
    speak(text);
  }, [text, speaking, speak]);

  useEffect(() => {
    if (autoPlay && !hasAutoPlayed.current && text) {
      hasAutoPlayed.current = true;
      const timer = setTimeout(() => speak(text), 600);
      return () => clearTimeout(timer);
    }
  }, [autoPlay, text, speak]);

  useEffect(() => {
    return () => { window.speechSynthesis?.cancel(); };
  }, []);

  const iconSize = size === "sm" ? 14 : 18;
  const padding = size === "sm" ? "p-2" : "p-2.5";

  return (
    <div className="relative">
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={toggleVoice}
        className={`${padding} rounded-xl transition-colors relative ${
          speaking ? "bg-primary text-primary-foreground" : "bg-accent text-primary hover:bg-accent/80"
        } ${className}`}
        aria-label={speaking ? "Stop reading" : "Read aloud"}
      >
        <AnimatePresence mode="wait">
          {speaking ? (
            <motion.div key="pause" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
              <Pause size={iconSize} />
            </motion.div>
          ) : (
            <motion.div key="play" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
              <Volume2 size={iconSize} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulse ring */}
        {speaking && (
          <motion.div
            className="absolute inset-0 rounded-xl border-2 border-primary"
            animate={{ scale: [1, 1.2, 1], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        )}
      </motion.button>

      {/* Waveform animation */}
      {speaking && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex gap-0.5 items-end"
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              className="w-[3px] rounded-full bg-primary"
              animate={{ height: [4, 12 + Math.random() * 6, 4] }}
              transition={{ duration: 0.5 + i * 0.1, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </motion.div>
      )}

      {/* Subtitle */}
      {showSubtitle && subtitle && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full mt-8 left-1/2 -translate-x-1/2 bg-foreground/90 text-background text-[10px] rounded-lg px-3 py-1.5 whitespace-nowrap max-w-[200px] truncate z-50"
        >
          {subtitle}
        </motion.div>
      )}
    </div>
  );
};

export default VoiceButton;
