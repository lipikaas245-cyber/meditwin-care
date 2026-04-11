import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Volume2, VolumeX, Bell, BellRing, Vibrate, Sun, Sunset, Moon, Mic, ChevronRight } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import BottomNav from "@/components/BottomNav";

const timeSlots = [
  { label: "Morning", icon: Sun, time: "8:00 AM", tone: "Gentle Chime", color: "text-warning" },
  { label: "Afternoon", icon: Sunset, time: "1:00 PM", tone: "Soft Bell", color: "text-primary" },
  { label: "Night", icon: Moon, time: "10:00 PM", tone: "Calm Melody", color: "text-muted-foreground" },
];

const escalationLevels = [
  { level: 1, label: "Gentle reminder", icon: Bell, desc: "Soft tone plays once", active: true },
  { level: 2, label: "Louder alert", icon: BellRing, desc: "Repeated louder tone after 5 min", active: true },
  { level: 3, label: "Voice reminder", icon: Volume2, desc: "Speaks medicine name aloud after 10 min", active: true },
  { level: 4, label: "Caregiver alert", icon: Vibrate, desc: "Notifies caregiver after 15 min", active: false },
];

const SmartRemindersScreen = () => {
  const navigate = useNavigate();
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [escalation, setEscalation] = useState(escalationLevels);
  const [showDemo, setShowDemo] = useState(false);
  const [demoLevel, setDemoLevel] = useState(0);

  const toggleEscalation = (level: number) => {
    setEscalation((prev) =>
      prev.map((e) => (e.level === level ? { ...e, active: !e.active } : e))
    );
  };

  const playDemo = () => {
    setShowDemo(true);
    setDemoLevel(1);
    let current = 1;
    const interval = setInterval(() => {
      current++;
      if (current > 4) {
        clearInterval(interval);
        setTimeout(() => setShowDemo(false), 1500);
        return;
      }
      setDemoLevel(current);
    }, 2000);
  };

  return (
    <MobileLayout>
      <div className="pb-20">
        <button onClick={() => navigate("/home")} className="flex items-center gap-2 text-muted-foreground mb-4">
          <ArrowLeft size={18} /> Back
        </button>

        <h1 className="text-xl font-bold text-foreground mb-1">Smart Reminders</h1>
        <p className="text-xs text-muted-foreground mb-6">Customizable alerts that escalate to ensure you never miss a dose</p>

        {/* Time-specific tones */}
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Reminder Tones</h2>
        <div className="space-y-2 mb-6">
          {timeSlots.map(({ label, icon: Icon, time, tone, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-card rounded-xl p-4 shadow-card flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <Icon className={color} size={18} />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-foreground text-sm">{label} — {time}</p>
                <p className="text-xs text-muted-foreground">🔔 {tone}</p>
              </div>
              <ChevronRight className="text-muted-foreground" size={16} />
            </motion.div>
          ))}
        </div>

        {/* Voice toggle */}
        <div className="bg-card rounded-xl p-4 shadow-card flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
              {voiceEnabled ? <Volume2 className="text-primary" size={18} /> : <VolumeX className="text-muted-foreground" size={18} />}
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm">Voice Reminders</p>
              <p className="text-xs text-muted-foreground">Speak medicine name aloud</p>
            </div>
          </div>
          <button
            onClick={() => setVoiceEnabled(!voiceEnabled)}
            className={`w-12 h-7 rounded-full transition-colors relative ${voiceEnabled ? "bg-primary" : "bg-muted"}`}
          >
            <motion.div
              animate={{ x: voiceEnabled ? 20 : 2 }}
              className="absolute top-1 w-5 h-5 rounded-full bg-primary-foreground shadow-sm"
            />
          </button>
        </div>

        {/* Custom voice recording */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full bg-accent rounded-xl p-4 flex items-center gap-3 mb-6"
        >
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Mic className="text-primary" size={18} />
          </div>
          <div className="text-left">
            <p className="font-semibold text-foreground text-sm">Record Custom Voice</p>
            <p className="text-xs text-muted-foreground">Record your own reminder message</p>
          </div>
        </motion.button>

        {/* Escalation system */}
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Escalation Levels</h2>
        <div className="space-y-2 mb-6">
          {escalation.map(({ level, label, icon: Icon, desc, active }, i) => (
            <motion.div
              key={level}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className={`rounded-xl p-4 flex items-center gap-3 transition-colors ${
                active ? "bg-card shadow-card" : "bg-muted/50"
              }`}
            >
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}>
                {level}
              </div>
              <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center">
                <Icon className={active ? "text-primary" : "text-muted-foreground"} size={16} />
              </div>
              <div className="flex-1">
                <p className={`text-sm font-semibold ${active ? "text-foreground" : "text-muted-foreground"}`}>{label}</p>
                <p className="text-[11px] text-muted-foreground">{desc}</p>
              </div>
              <button
                onClick={() => toggleEscalation(level)}
                className={`w-10 h-6 rounded-full transition-colors relative ${active ? "bg-primary" : "bg-muted"}`}
              >
                <motion.div
                  animate={{ x: active ? 16 : 2 }}
                  className="absolute top-1 w-4 h-4 rounded-full bg-primary-foreground shadow-sm"
                />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Demo button */}
        <button
          onClick={playDemo}
          className="w-full bg-primary text-primary-foreground rounded-xl py-3 text-sm font-semibold shadow-elevated"
        >
          ▶ Demo Escalation Flow
        </button>

        {/* Demo popup */}
        <AnimatePresence>
          {showDemo && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="fixed bottom-24 left-4 right-4 max-w-md mx-auto bg-card rounded-2xl p-5 shadow-elevated z-50 border border-border"
            >
              <p className="text-xs text-muted-foreground mb-2">Escalation Demo</p>
              <div className="flex gap-2 mb-3">
                {[1, 2, 3, 4].map((l) => (
                  <div
                    key={l}
                    className={`flex-1 h-2 rounded-full transition-colors ${
                      l <= demoLevel ? "bg-primary" : "bg-muted"
                    }`}
                  />
                ))}
              </div>
              <p className="font-semibold text-foreground text-sm">
                Level {demoLevel}: {escalationLevels[demoLevel - 1]?.label}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {escalationLevels[demoLevel - 1]?.desc}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <BottomNav />
    </MobileLayout>
  );
};

export default SmartRemindersScreen;
