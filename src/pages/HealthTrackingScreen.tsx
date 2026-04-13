import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Heart, Droplets, Weight, Plus, TrendingUp, TrendingDown } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import BottomNav from "@/components/BottomNav";

type Metric = "bp" | "glucose" | "weight";

const metricsConfig = {
  bp: { label: "Blood Pressure", icon: Heart, unit: "mmHg", color: "text-primary", bg: "bg-primary/10" },
  glucose: { label: "Blood Glucose", icon: Droplets, unit: "mg/dL", color: "text-warning", bg: "bg-warning/10" },
  weight: { label: "Weight", icon: Weight, unit: "kg", color: "text-success", bg: "bg-success/10" },
};

const historyData: Record<Metric, { date: string; value: string; trend: "up" | "down" | "stable" }[]> = {
  bp: [
    { date: "Today", value: "120/80", trend: "stable" },
    { date: "Apr 12", value: "125/82", trend: "up" },
    { date: "Apr 11", value: "118/78", trend: "down" },
    { date: "Apr 10", value: "122/80", trend: "stable" },
    { date: "Apr 9", value: "130/85", trend: "up" },
  ],
  glucose: [
    { date: "Today", value: "95", trend: "stable" },
    { date: "Apr 12", value: "110", trend: "up" },
    { date: "Apr 11", value: "98", trend: "down" },
    { date: "Apr 10", value: "102", trend: "stable" },
    { date: "Apr 9", value: "115", trend: "up" },
  ],
  weight: [
    { date: "Today", value: "72.5", trend: "down" },
    { date: "Apr 12", value: "72.8", trend: "stable" },
    { date: "Apr 11", value: "73.0", trend: "up" },
    { date: "Apr 10", value: "72.6", trend: "down" },
    { date: "Apr 9", value: "73.2", trend: "up" },
  ],
};

const chartBars: Record<Metric, number[]> = {
  bp: [75, 82, 68, 78, 90, 72, 80],
  glucose: [60, 75, 65, 70, 85, 68, 62],
  weight: [92, 93, 94, 93, 91, 92, 90],
};

const HealthTrackingScreen = () => {
  const navigate = useNavigate();
  const [active, setActive] = useState<Metric>("bp");
  const config = metricsConfig[active];
  const Icon = config.icon;

  return (
    <MobileLayout>
      <div className="pb-20">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-muted-foreground mb-4">
          <ArrowLeft size={18} /> Back
        </button>

        <h1 className="text-xl font-bold text-foreground mb-1">Health Tracking</h1>
        <p className="text-xs text-muted-foreground mb-5">Monitor BP, glucose & weight</p>

        {/* Metric tabs */}
        <div className="flex gap-2 mb-6">
          {(Object.keys(metricsConfig) as Metric[]).map((key) => {
            const m = metricsConfig[key];
            const MIcon = m.icon;
            return (
              <button
                key={key}
                onClick={() => setActive(key)}
                className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl transition-all ${
                  active === key ? "bg-primary text-primary-foreground shadow-elevated" : "bg-card shadow-card"
                }`}
              >
                <MIcon size={18} className={active === key ? "text-primary-foreground" : m.color} />
                <span className="text-[10px] font-semibold">{m.label.split(" ").pop()}</span>
              </button>
            );
          })}
        </div>

        {/* Current value */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl p-5 shadow-card mb-5 text-center"
        >
          <div className={`w-14 h-14 mx-auto rounded-2xl ${config.bg} flex items-center justify-center mb-3`}>
            <Icon className={config.color} size={24} />
          </div>
          <p className="text-3xl font-bold text-foreground">{historyData[active][0].value}</p>
          <p className="text-xs text-muted-foreground mt-1">{config.unit} • Today</p>
        </motion.div>

        {/* Mini chart */}
        <div className="bg-card rounded-xl p-4 shadow-card mb-5">
          <p className="text-xs font-semibold text-foreground mb-3">7-Day Trend</p>
          <div className="flex items-end justify-between gap-2 h-20">
            {chartBars[active].map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${val}%` }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className={`w-full rounded-t-md ${
                    active === "bp" ? "bg-primary" : active === "glucose" ? "bg-warning" : "bg-success"
                  }`}
                />
                <span className="text-[8px] text-muted-foreground">
                  {["M", "T", "W", "T", "F", "S", "S"][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* History */}
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">History</h2>
        <div className="space-y-2 mb-5">
          {historyData[active].map((entry, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-card rounded-xl p-3 shadow-card flex items-center gap-3"
            >
              <span className="text-xs text-muted-foreground w-14">{entry.date}</span>
              <span className="text-sm font-bold text-foreground flex-1">{entry.value} <span className="text-[10px] font-normal text-muted-foreground">{config.unit}</span></span>
              {entry.trend === "up" ? (
                <TrendingUp className="text-danger" size={14} />
              ) : entry.trend === "down" ? (
                <TrendingDown className="text-success" size={14} />
              ) : (
                <div className="w-3 h-0.5 bg-muted-foreground rounded" />
              )}
            </motion.div>
          ))}
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-semibold shadow-elevated flex items-center justify-center gap-2"
        >
          <Plus size={18} /> Add Reading
        </motion.button>
      </div>
      <BottomNav />
    </MobileLayout>
  );
};

export default HealthTrackingScreen;
