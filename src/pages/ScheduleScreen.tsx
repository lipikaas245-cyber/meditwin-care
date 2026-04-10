import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Clock, Check, Bell } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import BottomNav from "@/components/BottomNav";

const medicines = [
  { name: "Paracetamol 500mg", time: "8:00 AM", status: "taken" as const },
  { name: "Amoxicillin 250mg", time: "1:00 PM", status: "pending" as const },
  { name: "Vitamin D3", time: "6:00 PM", status: "pending" as const },
  { name: "Paracetamol 500mg", time: "10:00 PM", status: "pending" as const },
];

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
          {medicines.map((med, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-xl p-4 shadow-card flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    med.status === "taken" ? "bg-success/10" : "bg-accent"
                  }`}
                >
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
              <span
                className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                  med.status === "taken"
                    ? "bg-success/10 text-success"
                    : "bg-accent text-accent-foreground"
                }`}
              >
                {med.status === "taken" ? "Taken" : "Pending"}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Alert popup */}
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
              onClick={() => { setShowAlert(false); navigate("/pillbox"); }}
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
