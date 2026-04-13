import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Clock, Check, Bell, Package, ShoppingCart } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import BottomNav from "@/components/BottomNav";

const medicines = [
  { name: "Paracetamol 500mg", time: "8:00 AM", status: "taken" as const, tablets: 2, total: 10 },
  { name: "Amoxicillin 250mg", time: "1:00 PM", status: "pending" as const, tablets: 8, total: 14 },
  { name: "Vitamin D3", time: "6:00 PM", status: "pending" as const, tablets: 5, total: 30 },
  { name: "Paracetamol 500mg", time: "10:00 PM", status: "pending" as const, tablets: 2, total: 10 },
];

const getStockLevel = (tablets: number) => {
  if (tablets <= 2) return { label: "Refill needed", color: "bg-primary", textColor: "text-primary", bg: "bg-primary/10" };
  if (tablets <= 5) return { label: "Low stock", color: "bg-warning", textColor: "text-warning", bg: "bg-warning/10" };
  return { label: "In stock", color: "bg-success", textColor: "text-success", bg: "bg-success/10" };
};

const ScheduleScreen = () => {
  const navigate = useNavigate();
  const [showAlert, setShowAlert] = useState(false);
  const [countdown, setCountdown] = useState(154 * 60 + 15);

  useEffect(() => {
    const t = setTimeout(() => setShowAlert(true), 2000);
    return () => clearTimeout(t);
  }, []);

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

  const speakReminder = useCallback((medName: string, tablets: number) => {
    if ("speechSynthesis" in window) {
      const msg = `It's time to take your ${medName}. You have ${tablets} tablets remaining.${tablets <= 3 ? " Please refill soon." : ""}`;
      const utterance = new SpeechSynthesisUtterance(msg);
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  return (
    <MobileLayout>
      <div className="pb-20">
        <button onClick={() => navigate("/home")} className="flex items-center gap-2 text-muted-foreground mb-4">
          <ArrowLeft size={18} /> Back
        </button>

        <h1 className="text-xl font-bold text-foreground mb-2">My Schedule</h1>

        {/* Countdown */}
        <div className="bg-accent rounded-2xl p-5 mb-6 text-center">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Next dose in</p>
          <p className="text-3xl font-bold text-primary mt-1 font-mono">{formatTime(countdown)}</p>
          <p className="text-xs text-muted-foreground mt-1">Amoxicillin 250mg</p>
        </div>

        {/* Medicine list */}
        <div className="space-y-3">
          {medicines.map((med, i) => {
            const stock = getStockLevel(med.tablets);
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl p-4 shadow-card"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      med.status === "taken" ? "bg-success/10" : "bg-accent"
                    }`}>
                      {med.status === "taken" ? (
                        <Check className="text-success" size={18} />
                      ) : (
                        <Clock className="text-primary" size={18} />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">{med.name}</p>
                      <p className="text-xs text-muted-foreground">{med.time}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                    med.status === "taken" ? "bg-success/10 text-success" : "bg-accent text-accent-foreground"
                  }`}>
                    {med.status === "taken" ? "Taken" : "Pending"}
                  </span>
                </div>

                {/* Refill indicator */}
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Package className={stock.textColor} size={14} />
                    <div className="flex items-center gap-1.5">
                      <div className={`w-2 h-2 rounded-full ${stock.color}`} />
                      <span className={`text-[11px] font-medium ${stock.textColor}`}>{stock.label}</span>
                      <span className="text-[10px] text-muted-foreground">({med.tablets}/{med.total})</span>
                    </div>
                  </div>
                  {med.tablets <= 5 && (
                    <div className="flex gap-1.5">
                      <button className="text-[10px] font-semibold text-primary bg-primary/10 px-2 py-1 rounded-full flex items-center gap-1">
                        <ShoppingCart size={10} /> Refill
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Alert popup with voice */}
      <AnimatePresence>
        {showAlert && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-20 left-4 right-4 max-w-md mx-auto bg-primary text-primary-foreground rounded-2xl p-4 shadow-elevated z-50 flex items-center gap-3"
          >
            <Bell size={20} />
            <div className="flex-1">
              <p className="font-semibold text-sm">Time to take your medicine!</p>
              <p className="text-xs opacity-80">Amoxicillin 250mg — 1:00 PM</p>
            </div>
            <button
              onClick={() => {
                speakReminder("Amoxicillin 250mg", 8);
                setShowAlert(false);
                navigate("/pillbox");
              }}
              className="bg-primary-foreground text-primary px-3 py-1.5 rounded-lg text-xs font-semibold"
            >
              Take
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </MobileLayout>
  );
};

export default ScheduleScreen;
