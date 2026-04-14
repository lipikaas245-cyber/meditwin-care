import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ScanLine, Bell, Check, Clock, MessageCircle, ChevronRight, Brain, Activity, Trophy, Coins, Droplets } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import BottomNav from "@/components/BottomNav";
import MediTwinLogo from "@/components/MediTwinLogo";

const upcomingMeds = [
  { id: 1, name: "Paracetamol 500mg", time: "8:00 AM", status: "taken" as const, color: "bg-success" },
  { id: 2, name: "Amoxicillin 250mg", time: "1:00 PM", status: "upcoming" as const, color: "bg-primary" },
  { id: 3, name: "Vitamin D3 1000IU", time: "6:00 PM", status: "pending" as const, color: "bg-warning" },
  { id: 4, name: "Paracetamol 500mg", time: "10:00 PM", status: "pending" as const, color: "bg-muted-foreground" },
];

const PatientHome = () => {
  const navigate = useNavigate();
  const [meds, setMeds] = useState(upcomingMeds);
  const [countdown, setCountdown] = useState(154 * 60 + 15);
  const [showRewardPopup, setShowRewardPopup] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setCountdown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const markTaken = (id: number) => {
    setMeds((prev) => prev.map((m) => (m.id === id ? { ...m, status: "taken" as const } : m)));
    setShowRewardPopup(true);
    setTimeout(() => setShowRewardPopup(false), 3000);
    // Voice feedback
    if ("speechSynthesis" in window) {
      const u = new SpeechSynthesisUtterance("Great job! You earned 10 points for taking your medicine on time.");
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    }
  };

  return (
    <MobileLayout>
      <div className="pb-24">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-muted-foreground text-sm">{new Date().getHours() < 12 ? "Good morning" : new Date().getHours() < 17 ? "Good afternoon" : "Good evening"} 👋</p>
            <h1 className="text-2xl font-bold text-foreground">
              Medi<span className="text-primary">Twin</span>
            </h1>
          </div>
          <MediTwinLogo size={40} />
        </div>

        {/* Next dose countdown */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-accent rounded-2xl p-5 mb-5"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-accent-foreground font-semibold text-xs uppercase tracking-wider">Next Dose</p>
              <p className="text-3xl font-bold text-primary mt-1 font-mono">{formatTime(countdown)}</p>
              <p className="text-muted-foreground text-xs mt-1">Amoxicillin 250mg • Afternoon</p>
            </div>
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
              <Clock className="text-primary" size={24} />
            </div>
          </div>
        </motion.div>

        {/* Quick action buttons */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <motion.button
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            onClick={() => navigate("/scan")}
            className="bg-primary text-primary-foreground rounded-2xl p-4 shadow-elevated flex flex-col items-start gap-2"
          >
            <ScanLine size={22} />
            <div>
              <p className="font-semibold text-sm">Scan</p>
              <p className="text-[10px] opacity-80">Prescription or tablet</p>
            </div>
          </motion.button>
          <motion.button
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            onClick={() => navigate("/smart-reminders")}
            className="bg-card text-foreground rounded-2xl p-4 shadow-card flex flex-col items-start gap-2 border border-border"
          >
            <Bell size={22} className="text-primary" />
            <div>
              <p className="font-semibold text-sm">Reminders</p>
              <p className="text-[10px] text-muted-foreground">Manage alerts</p>
            </div>
          </motion.button>
        </div>

        {/* Rewards quick card */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
          onClick={() => navigate("/rewards")}
          className="w-full bg-gradient-to-r from-warning/10 to-warning/5 border border-warning/20 rounded-2xl p-4 mb-4 flex items-center gap-3 text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-warning/15 flex items-center justify-center shrink-0">
            <Trophy className="text-warning" size={20} />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-foreground text-sm">Rewards & Streaks</p>
            <p className="text-[11px] text-muted-foreground">285 points • 7-day streak 🔥</p>
          </div>
          <ChevronRight className="text-muted-foreground" size={16} />
        </motion.button>

        {/* Digital Twin quick card */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onClick={() => navigate("/digital-twin")}
          className="w-full bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20 rounded-2xl p-4 mb-4 flex items-center gap-3 text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center shrink-0">
            <Brain className="text-primary" size={20} />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-foreground text-sm">Digital Twin</p>
            <p className="text-[11px] text-muted-foreground">Adherence: 87% • Risk: Low</p>
          </div>
          <ChevronRight className="text-muted-foreground" size={16} />
        </motion.button>

        {/* Insulin-Food Sync quick card */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22 }}
          onClick={() => navigate("/insulin-sync")}
          className="w-full bg-card border border-border rounded-2xl p-4 mb-4 flex items-center gap-3 text-left shadow-card"
        >
          <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center shrink-0">
            <Droplets className="text-success" size={20} />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-foreground text-sm">Insulin–Food Sync</p>
            <p className="text-[11px] text-muted-foreground">Glucose: 105 mg/dL • Safe</p>
          </div>
          <span className="text-[9px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">PRO</span>
        </motion.button>

        {/* Health Tracking quick card */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          onClick={() => navigate("/health-tracking")}
          className="w-full bg-card border border-border rounded-2xl p-4 mb-5 flex items-center gap-3 text-left shadow-card"
        >
          <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center shrink-0">
            <Activity className="text-success" size={20} />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-foreground text-sm">Health Tracking</p>
            <p className="text-[11px] text-muted-foreground">BP: 120/80 • Glucose: 95 mg/dL</p>
          </div>
          <ChevronRight className="text-muted-foreground" size={16} />
        </motion.button>

        {/* Medicine Timeline */}
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Today's Schedule</h2>
        <div className="space-y-3">
          {meds.map((med, i) => (
            <motion.div
              key={med.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.06 }}
              className="bg-card rounded-xl p-4 shadow-card flex items-center gap-3"
            >
              <div className="flex flex-col items-center gap-1">
                <div className={`w-3 h-3 rounded-full ${med.status === "taken" ? "bg-success" : med.status === "upcoming" ? "bg-primary animate-pulse" : "bg-border"}`} />
                {i < meds.length - 1 && <div className="w-px h-6 bg-border" />}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-foreground text-sm">{med.name}</p>
                <p className="text-xs text-muted-foreground">{med.time}</p>
              </div>
              {med.status === "taken" ? (
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-success/10 text-success">Taken ✓</span>
              ) : med.status === "upcoming" ? (
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => markTaken(med.id)}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full bg-primary text-primary-foreground shadow-sm"
                >
                  Take Now
                </motion.button>
              ) : (
                <span className="text-xs text-muted-foreground">{med.time}</span>
              )}
            </motion.div>
          ))}
        </div>

        {/* Admin switch */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          onClick={() => navigate("/admin")}
          className="w-full mt-6 text-center text-xs text-muted-foreground underline underline-offset-2"
        >
          Switch to Admin / Caregiver view →
        </motion.button>
      </div>

      {/* Reward popup */}
      <AnimatePresence>
        {showRewardPopup && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed top-20 left-4 right-4 max-w-md mx-auto bg-gradient-to-r from-warning to-warning/80 text-warning-foreground rounded-2xl p-4 shadow-elevated z-50 flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-full bg-warning-foreground/20 flex items-center justify-center">
              <Coins className="text-warning-foreground" size={20} />
            </div>
            <div>
              <p className="font-bold text-sm">+10 Points Earned! 🎉</p>
              <p className="text-xs opacity-90">Keep your streak going!</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating AI Chat button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
        onClick={() => navigate("/ai-chat")}
        className="fixed bottom-20 right-4 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-elevated flex items-center justify-center z-40"
      >
        <MessageCircle size={22} />
      </motion.button>

      <BottomNav />
    </MobileLayout>
  );
};

export default PatientHome;
