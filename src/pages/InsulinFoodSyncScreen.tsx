import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, Utensils, Syringe, TrendingUp, AlertTriangle, Moon,
  ShieldCheck, ChevronRight, Camera, Plus, Activity
} from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import BottomNav from "@/components/BottomNav";

const recentMeals = [
  { name: "Rice & Dal", carbs: 65, time: "12:30 PM", type: "lunch" },
  { name: "Roti & Sabzi", carbs: 45, time: "8:00 AM", type: "breakfast" },
];

const recentInsulin = [
  { type: "Rapid-acting", dose: 8, time: "12:25 PM", unit: "units" },
  { type: "Basal", dose: 12, time: "10:00 PM", unit: "units" },
];

const glucoseReadings = [
  { value: 95, time: "7:00 AM", status: "normal" as const },
  { value: 142, time: "1:00 PM", status: "high" as const },
  { value: 110, time: "5:00 PM", status: "normal" as const },
  { value: 88, time: "9:00 PM", status: "normal" as const },
];

const foodPresets = [
  { name: "Rice & Dal", carbs: 65 },
  { name: "Roti (2 pcs)", carbs: 30 },
  { name: "Dosa (2 pcs)", carbs: 50 },
  { name: "Idli (3 pcs)", carbs: 36 },
  { name: "Poha", carbs: 40 },
  { name: "Upma", carbs: 35 },
  { name: "Chapati & Curry", carbs: 45 },
  { name: "Biryani", carbs: 75 },
];

const statusColor = {
  normal: { bg: "bg-success/10", text: "text-success", dot: "bg-success" },
  high: { bg: "bg-primary/10", text: "text-primary", dot: "bg-primary" },
  low: { bg: "bg-warning/10", text: "text-warning", dot: "bg-warning" },
};

const InsulinFoodSyncScreen = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<"overview" | "log" | "glucose">("overview");
  const [riskLevel] = useState<"safe" | "high_sugar" | "low_sugar">("safe");
  const [nightSafe] = useState(true);

  const riskConfig = {
    safe: { label: "Safe", color: "text-success", bg: "bg-success/10", icon: ShieldCheck },
    high_sugar: { label: "High Sugar Risk", color: "text-primary", bg: "bg-primary/10", icon: AlertTriangle },
    low_sugar: { label: "Low Sugar Risk", color: "text-warning", bg: "bg-warning/10", icon: AlertTriangle },
  };
  const risk = riskConfig[riskLevel];

  return (
    <MobileLayout>
      <div className="pb-20">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-muted-foreground mb-4">
          <ArrowLeft size={18} /> Back
        </button>

        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-xl font-bold text-foreground">Insulin–Food Sync</h1>
            <p className="text-xs text-muted-foreground">Smart diabetic management</p>
          </div>
          <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-1 rounded-full">PREMIUM</span>
        </div>

        {/* Risk status */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`${risk.bg} rounded-2xl p-4 mb-4 flex items-center gap-3`}
        >
          <risk.icon className={risk.color} size={24} />
          <div className="flex-1">
            <p className={`text-sm font-bold ${risk.color}`}>{risk.label}</p>
            <p className="text-[11px] text-muted-foreground">Carb-to-insulin ratio looks balanced</p>
          </div>
        </motion.div>

        {/* Night safety */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className={`rounded-xl p-3 mb-5 flex items-center gap-3 ${nightSafe ? "bg-success/5 border border-success/20" : "bg-warning/5 border border-warning/20"}`}
        >
          <Moon className={nightSafe ? "text-success" : "text-warning"} size={16} />
          <div className="flex-1">
            <p className="text-xs font-semibold text-foreground">Night Safety Mode</p>
            <p className="text-[10px] text-muted-foreground">
              {nightSafe ? "No hypoglycemia risk detected tonight" : "⚠️ Eat 15g carbs before bed"}
            </p>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-1 bg-secondary rounded-xl p-1 mb-5">
          {([
            { key: "overview" as const, label: "Overview" },
            { key: "log" as const, label: "Log" },
            { key: "glucose" as const, label: "Glucose" },
          ]).map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex-1 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                tab === key ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {tab === "overview" && (
            <motion.div key="overview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              {/* AI Analysis card */}
              <div className="bg-card rounded-xl p-4 shadow-card">
                <div className="flex items-center gap-2 mb-3">
                  <Activity className="text-primary" size={16} />
                  <p className="text-sm font-semibold text-foreground">AI Analysis</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Total carbs today</span>
                    <span className="font-bold text-foreground">110g</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Total insulin today</span>
                    <span className="font-bold text-foreground">20 units</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Predicted glucose</span>
                    <span className="font-bold text-success">105 mg/dL</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden mt-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "65%" }}
                      transition={{ duration: 0.8 }}
                      className="h-full bg-success rounded-full"
                    />
                  </div>
                  <p className="text-[10px] text-success font-medium">Good balance ✓</p>
                </div>
              </div>

              {/* Recent meals */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Recent Meals</p>
                {recentMeals.map((meal, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-card rounded-xl p-3.5 shadow-card flex items-center gap-3 mb-2"
                  >
                    <div className="w-9 h-9 rounded-lg bg-warning/10 flex items-center justify-center">
                      <Utensils className="text-warning" size={16} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{meal.name}</p>
                      <p className="text-[10px] text-muted-foreground">{meal.time}</p>
                    </div>
                    <span className="text-xs font-bold text-foreground">{meal.carbs}g carbs</span>
                  </motion.div>
                ))}
              </div>

              {/* Recent insulin */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Recent Insulin</p>
                {recentInsulin.map((ins, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-card rounded-xl p-3.5 shadow-card flex items-center gap-3 mb-2"
                  >
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Syringe className="text-primary" size={16} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{ins.type}</p>
                      <p className="text-[10px] text-muted-foreground">{ins.time}</p>
                    </div>
                    <span className="text-xs font-bold text-foreground">{ins.dose} {ins.unit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {tab === "log" && (
            <motion.div key="log" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              {/* Photo scan */}
              <motion.button
                whileTap={{ scale: 0.97 }}
                className="w-full bg-accent border-2 border-dashed border-primary/30 rounded-xl p-6 flex flex-col items-center gap-2"
              >
                <Camera className="text-primary" size={28} />
                <p className="text-sm font-semibold text-foreground">Photo Carb Estimation</p>
                <p className="text-[10px] text-muted-foreground">Take a photo of your meal for AI carb estimate</p>
              </motion.button>

              {/* Food presets */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Quick Add — Indian Food</p>
                <div className="grid grid-cols-2 gap-2">
                  {foodPresets.map((food, i) => (
                    <motion.button
                      key={food.name}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.03 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-card rounded-xl p-3 shadow-card text-left"
                    >
                      <p className="text-xs font-semibold text-foreground">{food.name}</p>
                      <p className="text-[10px] text-muted-foreground">{food.carbs}g carbs</p>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Log insulin */}
              <div className="bg-card rounded-xl p-4 shadow-card">
                <div className="flex items-center gap-2 mb-3">
                  <Syringe className="text-primary" size={16} />
                  <p className="text-sm font-semibold text-foreground">Log Insulin</p>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {["Rapid", "Short", "Basal"].map((type) => (
                    <button
                      key={type}
                      className="py-2 rounded-lg bg-accent text-xs font-semibold text-foreground text-center"
                    >
                      {type}
                    </button>
                  ))}
                </div>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="w-full mt-3 py-3 bg-primary text-primary-foreground rounded-xl text-xs font-semibold flex items-center justify-center gap-1"
                >
                  <Plus size={14} /> Add Entry
                </motion.button>
              </div>
            </motion.div>
          )}

          {tab === "glucose" && (
            <motion.div key="glucose" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
              {/* Glucose chart placeholder */}
              <div className="bg-card rounded-xl p-4 shadow-card">
                <p className="text-sm font-semibold text-foreground mb-3">Today's Glucose Trend</p>
                <div className="flex items-end gap-2 h-32">
                  {glucoseReadings.map((r, i) => {
                    const height = Math.min(100, Math.max(20, ((r.value - 60) / 120) * 100));
                    const c = statusColor[r.status];
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <span className={`text-[10px] font-bold ${c.text}`}>{r.value}</span>
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${height}%` }}
                          transition={{ duration: 0.5, delay: i * 0.1 }}
                          className={`w-full rounded-t-lg ${c.dot}`}
                        />
                        <span className="text-[9px] text-muted-foreground">{r.time.split(" ")[0]}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="flex items-center justify-center gap-4 mt-3">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-success" />
                    <span className="text-[10px] text-muted-foreground">Normal</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-[10px] text-muted-foreground">High</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-warning" />
                    <span className="text-[10px] text-muted-foreground">Low</span>
                  </div>
                </div>
              </div>

              {/* Readings list */}
              {glucoseReadings.map((r, i) => {
                const c = statusColor[r.status];
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className={`${c.bg} rounded-xl p-3.5 flex items-center gap-3`}
                  >
                    <div className={`w-2 h-2 rounded-full ${c.dot}`} />
                    <div className="flex-1">
                      <p className={`text-sm font-bold ${c.text}`}>{r.value} mg/dL</p>
                      <p className="text-[10px] text-muted-foreground">{r.time}</p>
                    </div>
                    <span className={`text-[10px] font-semibold ${c.text} capitalize`}>{r.status}</span>
                  </motion.div>
                );
              })}

              <motion.button
                whileTap={{ scale: 0.95 }}
                className="w-full py-3 bg-primary text-primary-foreground rounded-xl text-sm font-semibold flex items-center justify-center gap-1"
              >
                <Plus size={16} /> Log Glucose Reading
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Safety disclaimer */}
        <div className="mt-6 bg-secondary rounded-xl p-3 text-center">
          <p className="text-[10px] text-muted-foreground">
            ⚠️ MediTwin is a supportive healthcare assistant and not a replacement for professional medical advice.
          </p>
        </div>
      </div>
      <BottomNav />
    </MobileLayout>
  );
};

export default InsulinFoodSyncScreen;
