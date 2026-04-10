import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Check, X } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";

const schedule = [
  { time: "8:00 AM", med: "Paracetamol 500mg", status: "taken" },
  { time: "10:00 AM", med: "Metformin 500mg", status: "missed" },
  { time: "1:00 PM", med: "Amoxicillin 250mg", status: "pending" },
  { time: "6:00 PM", med: "Vitamin D3", status: "pending" },
  { time: "10:00 PM", med: "Paracetamol 500mg", status: "pending" },
];

const history = [
  { date: "Mon", taken: 3, missed: 0 },
  { date: "Tue", taken: 2, missed: 1 },
  { date: "Wed", taken: 3, missed: 0 },
  { date: "Thu", taken: 1, missed: 2 },
  { date: "Fri", taken: 3, missed: 0 },
];

const PatientDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [countdown, setCountdown] = useState(45 * 60 + 30);

  useEffect(() => {
    const interval = setInterval(() => setCountdown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const names: Record<string, string> = { "1": "Ravi Kumar", "2": "Anita Sharma", "3": "Mohammed Ali", "4": "Priya Patel" };

  return (
    <MobileLayout>
      <button onClick={() => navigate("/admin/dashboard")} className="flex items-center gap-2 text-muted-foreground mb-4">
        <ArrowLeft size={18} /> Dashboard
      </button>

      <h1 className="text-xl font-bold text-foreground mb-1">{names[id || "1"] || "Patient"}</h1>

      <div className="bg-accent rounded-xl p-4 mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground">Next dose in</p>
          <p className="text-2xl font-bold text-primary font-mono">{formatTime(countdown)}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Amoxicillin</p>
          <p className="text-xs text-muted-foreground">1:00 PM</p>
        </div>
      </div>

      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Today's Schedule</h2>
      <div className="space-y-2 mb-6">
        {schedule.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-3 bg-card rounded-lg p-3 shadow-card"
          >
            {s.status === "taken" ? (
              <Check className="text-success" size={16} />
            ) : s.status === "missed" ? (
              <X className="text-danger" size={16} />
            ) : (
              <Clock className="text-muted-foreground" size={16} />
            )}
            <span className="text-xs text-muted-foreground w-16">{s.time}</span>
            <span className="text-sm font-medium text-foreground flex-1">{s.med}</span>
          </motion.div>
        ))}
      </div>

      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Weekly History</h2>
      <div className="flex gap-2">
        {history.map((d) => (
          <div key={d.date} className="flex-1 text-center">
            <div className="bg-card rounded-lg p-2 shadow-card mb-1">
              <div className="text-xs font-bold text-success">{d.taken}</div>
              <div className="text-xs text-danger">{d.missed}</div>
            </div>
            <p className="text-[10px] text-muted-foreground">{d.date}</p>
          </div>
        ))}
      </div>
    </MobileLayout>
  );
};

export default PatientDetail;
