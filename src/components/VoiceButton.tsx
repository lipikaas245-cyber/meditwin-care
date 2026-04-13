import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, Pause, RotateCcw, VolumeX } from "lucide-react";

interface VoiceButtonProps {
  text: string;
  size?: "sm" | "md";
  className?: string;
  autoPlay?: boolean;
  showSubtitle?: boolean;
  lang?: string;
  showControls?: boolean;
}

const VoiceButton = ({
  text,
  size = "md",
  className = "",
  autoPlay = false,
  showSubtitle = false,
  lang = "en-US",
  showControls = false,
}: VoiceButtonProps) => {
  const [speaking, setSpeaking] = useState(false);
  const [subtitle, setSubtitle] = useState("");
  const [muted, setMuted] = useState(false);
  const hasAutoPlayed = useRef(false);
  const lastText = useRef(text);

  const speak = useCallback(
    (textToSpeak: string) => {
      if (muted) return;
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        utterance.rate = 0.9;
        utterance.lang = lang;
        utterance.onstart = () => {
          setSpeaking(true);
          if (showSubtitle) setSubtitle(textToSpeak);
        };
        utterance.onend = () => {
          setSpeaking(false);
          setSubtitle("");
        };
        utterance.onerror = () => {
          setSpeaking(false);
          setSubtitle("");
        };
        window.speechSynthesis.speak(utterance);
      }
    },
    [lang, showSubtitle, muted]
  );

  const stop = useCallback(() => {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
    setSubtitle("");
  }, []);

  const toggleVoice = useCallback(() => {
    if (speaking) {
      stop();
      return;
    }
    speak(text);
  }, [text, speaking, speak, stop]);

  const replay = useCallback(() => {
    stop();
    setTimeout(() => speak(text), 100);
  }, [text, speak, stop]);

  // Auto-play: only once per text
  useEffect(() => {
    if (autoPlay && !hasAutoPlayed.current && text) {
      hasAutoPlayed.current = true;
      lastText.current = text;
      const timer = setTimeout(() => speak(text), 1200);
      return () => clearTimeout(timer);
    }
  }, [autoPlay, text, speak]);

  // Reset autoPlay guard when text changes
  useEffect(() => {
    if (text !== lastText.current) {
      hasAutoPlayed.current = false;
      lastText.current = text;
    }
  }, [text]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, []);

  // Stop on mute
  useEffect(() => {
    if (muted && speaking) stop();
  }, [muted, speaking, stop]);

  const iconSize = size === "sm" ? 14 : 18;
  const padding = size === "sm" ? "p-2" : "p-2.5";

  return (
    <div className="relative flex items-center gap-1.5">
      {/* Main play/pause */}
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

        {/* Pulse ring */}
        {speaking && (
          <motion.div
            className="absolute inset-0 rounded-xl border-2 border-primary"
            animate={{ scale: [1, 1.2, 1], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        )}
      </motion.button>

      {/* Extra controls */}
      {showControls && (
        <>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={replay}
            className="p-1.5 rounded-lg bg-accent text-primary hover:bg-accent/80 transition-colors"
            aria-label="Replay"
          >
            <RotateCcw size={12} />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMuted((m) => !m)}
            className={`p-1.5 rounded-lg transition-colors ${
              muted ? "bg-primary/15 text-primary" : "bg-accent text-muted-foreground hover:bg-accent/80"
            }`}
            aria-label={muted ? "Unmute" : "Mute"}
          >
            <VolumeX size={12} />
          </motion.button>
        </>
      )}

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
