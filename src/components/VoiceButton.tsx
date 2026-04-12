import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Pause } from "lucide-react";

interface VoiceButtonProps {
  text: string;
  size?: "sm" | "md";
  className?: string;
}

const VoiceButton = ({ text, size = "md", className = "" }: VoiceButtonProps) => {
  const [speaking, setSpeaking] = useState(false);

  const toggleVoice = useCallback(() => {
    if (speaking) {
      window.speechSynthesis?.cancel();
      setSpeaking(false);
      return;
    }

    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setSpeaking(true);
    }
  }, [text, speaking]);

  const iconSize = size === "sm" ? 14 : 18;
  const padding = size === "sm" ? "p-2" : "p-2.5";

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={toggleVoice}
      className={`${padding} rounded-xl transition-colors relative ${
        speaking
          ? "bg-primary text-primary-foreground"
          : "bg-accent text-primary hover:bg-accent/80"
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
      {speaking && (
        <motion.div
          className="absolute inset-0 rounded-xl border-2 border-primary"
          animate={{ scale: [1, 1.15, 1], opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        />
      )}
    </motion.button>
  );
};

export default VoiceButton;
