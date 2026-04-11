import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FileText, Pill, BarChart3, AlertTriangle, Calendar, TrendingUp, ChevronRight, Shield } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import BottomNav from "@/components/BottomNav";

type Tab = "history" | "guide" | "reports";

const records = [
  { type: "prescription", title: "Paracetamol 500mg", date: "Apr 10, 2026", icon: FileText, color: "bg-primary/10 text-primary" },
  { type: "adherence", title: "100% adherence this week", date: "Apr 7-10", icon: Shield, color: "bg-success/10 text-success" },
  { type: "missed", title: "Missed evening dose", date: "Apr 5, 2026", icon: AlertTriangle, color: "bg-warning/10 text-warning" },
  { type: "prescription", title: "Amoxicillin 250mg", date: "Mar 28, 2026", icon: FileText, color: "bg-primary/10 text-primary" },
];

const medicineGuide = [
  { name: "Paracetamol 500mg", type: "Tablet", instruction: "Take after food", warning: "Avoid alcohol", interaction: "Do not mix with Aspirin" },
  { name: "Amoxicillin 250mg", type: "Capsule", instruction: "Take with water, before food", warning: "Complete full course", interaction: "Avoid dairy 1hr before/after" },
  { name: "Cough Syrup 5ml", type: "Liquid", instruction: "Shake well, use measuring cap", warning: "May cause drowsiness", interaction: "Avoid with sedatives" },
];

const HealthRecordsScreen = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("history");

  const tabs: { key: Tab; label: string; icon: typeof FileText }[] = [
    { key: "history", label: "History", icon: Calendar },
    { key: "guide", label: "Medicine Guide", icon: Pill },
    { key: "reports", label: "Reports", icon: BarChart3 },
  ];

  return (
    <MobileLayout>
      <div className="pb-20">
        <h1 className="text-xl font-bold text-foreground mb-1">Health Records</h1>
        <p className="text-xs text-muted-foreground mb-5">Your medical data in one place</p>

        <div className="flex gap-1 bg-secondary rounded-xl p-1 mb-6">
          {tabs.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-lg text-[11px] font-semibold transition-all ${
                tab === key ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground"
              }`}
            >
              <Icon size={12} />
              {label}
            </button>
          ))}
        </div>

        {tab === "history" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            {records.map((rec, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="bg-card rounded-xl p-4 shadow-card flex items-center gap-3"
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${rec.color}`}>
                  <rec.icon size={18} />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-foreground text-sm">{rec.title}</p>
                  <p className="text-xs text-muted-foreground">{rec.date}</p>
                </div>
                <ChevronRight className="text-muted-foreground" size={14} />
              </motion.div>
            ))}
          </motion.div>
        )}

        {tab === "guide" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            {medicineGuide.map((med, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="bg-card rounded-xl p-4 shadow-card space-y-2"
              >
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-foreground text-sm">{med.name}</p>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent text-accent-foreground font-medium">{med.type}</span>
                </div>
                <p className="text-xs text-muted-foreground">📋 {med.instruction}</p>
                <p className="text-xs text-warning">⚠️ {med.warning}</p>
                <p className="text-xs text-primary">🍽️ {med.interaction}</p>
              </motion.div>
            ))}
            <button
              onClick={() => navigate("/medicine-guide")}
              className="w-full py-3 bg-accent text-accent-foreground rounded-xl text-xs font-medium flex items-center justify-center gap-1"
            >
              Full Medicine Classification <ChevronRight size={14} />
            </button>
          </motion.div>
        )}

        {tab === "reports" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="bg-card rounded-xl p-5 shadow-card text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Weekly Adherence</p>
              <p className="text-4xl font-bold text-primary">87%</p>
              <div className="flex items-center justify-center gap-1 mt-1">
                <TrendingUp className="text-success" size={14} />
                <span className="text-xs text-success font-medium">+3% from last week</span>
              </div>
            </div>

            <div className="bg-card rounded-xl p-4 shadow-card">
              <p className="text-xs font-semibold text-foreground mb-3">This Week</p>
              <div className="flex items-end justify-between gap-2 h-28">
                {[
                  { day: "Mon", val: 100 },
                  { day: "Tue", val: 100 },
                  { day: "Wed", val: 75 },
                  { day: "Thu", val: 100 },
                  { day: "Fri", val: 50 },
                  { day: "Sat", val: 100 },
                  { day: "Sun", val: 75 },
                ].map(({ day, val }, i) => (
                  <div key={day} className="flex-1 flex flex-col items-center gap-1">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${val}%` }}
                      transition={{ duration: 0.5, delay: i * 0.05 }}
                      className={`w-full rounded-t-md ${val === 100 ? "bg-success" : val >= 75 ? "bg-warning" : "bg-primary"}`}
                    />
                    <span className="text-[9px] text-muted-foreground">{day}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => navigate("/digital-twin")}
              className="w-full bg-primary/5 border border-primary/20 rounded-xl p-3 flex items-center gap-3 text-left"
            >
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <TrendingUp className="text-primary" size={16} />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-foreground">Digital Twin Insights</p>
                <p className="text-[11px] text-muted-foreground">View AI predictions & recommendations</p>
              </div>
              <ChevronRight className="text-muted-foreground" size={14} />
            </button>
          </motion.div>
        )}
      </div>
      <BottomNav />
    </MobileLayout>
  );
};

export default HealthRecordsScreen;
