import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, TrendingUp } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";

const weekData = [
  { day: "Mon", pct: 100 },
  { day: "Tue", pct: 67 },
  { day: "Wed", pct: 100 },
  { day: "Thu", pct: 33 },
  { day: "Fri", pct: 100 },
  { day: "Sat", pct: 80 },
  { day: "Sun", pct: 50 },
];

const ReportsScreen = () => {
  const navigate = useNavigate();
  const avgPct = Math.round(weekData.reduce((s, d) => s + d.pct, 0) / weekData.length);

  return (
    <MobileLayout>
      <button onClick={() => navigate("/admin/dashboard")} className="flex items-center gap-2 text-muted-foreground mb-4">
        <ArrowLeft size={18} /> Dashboard
      </button>

      <h1 className="text-xl font-bold text-foreground mb-1">Reports & Insights</h1>
      <p className="text-muted-foreground text-sm mb-6">Weekly adherence overview</p>

      {/* Overall score */}
      <div className="bg-accent rounded-2xl p-6 text-center mb-6">
        <motion.p
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="text-5xl font-bold text-primary"
        >
          {avgPct}%
        </motion.p>
        <p className="text-sm text-muted-foreground mt-1 flex items-center justify-center gap-1">
          <TrendingUp size={14} className="text-success" /> Overall adherence this week
        </p>
      </div>

      {/* Bar chart */}
      <div className="bg-card rounded-2xl p-5 shadow-soft mb-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">Daily Performance</h3>
        <div className="flex items-end justify-between gap-2 h-36">
          {weekData.map((d, i) => (
            <div key={d.day} className="flex flex-col items-center flex-1 h-full justify-end">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${d.pct}%` }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className={`w-full rounded-t-lg ${
                  d.pct >= 80 ? "bg-success" : d.pct >= 50 ? "bg-warning" : "bg-danger"
                }`}
              />
              <span className="text-[10px] text-muted-foreground mt-2">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Taken", value: "18", color: "text-success" },
          { label: "Delayed", value: "3", color: "text-warning" },
          { label: "Missed", value: "4", color: "text-danger" },
        ].map((s) => (
          <div key={s.label} className="bg-card rounded-xl p-3 shadow-card text-center">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-[10px] text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </MobileLayout>
  );
};

export default ReportsScreen;
