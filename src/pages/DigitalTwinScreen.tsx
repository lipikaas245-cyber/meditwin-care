import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Heart, Activity, ShieldCheck, TrendingUp, Brain, Zap, AlertTriangle, Clock } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import BottomNav from "@/components/BottomNav";

const metrics = [
  { label: "Adherence Score", value: "87%", icon: ShieldCheck, color: "text-success", bg: "bg-success/10", trend: "+3%" },
  { label: "Treatment Effect", value: "72%", icon: TrendingUp, color: "text-primary", bg: "bg-primary/10", trend: "+5%" },
  { label: "Risk Level", value: "Low", icon: Activity, color: "text-warning", bg: "bg-warning/10", trend: "Stable" },
  { label: "Health Index", value: "8.4", icon: Heart, color: "text-primary", bg: "bg-primary/10", trend: "+0.2" },
];

const predictions = [
  { text: "You tend to miss evening doses on weekends", type: "pattern" as const },
  { text: "Recovery rate improving — 12% better than last month", type: "positive" as const },
  { text: "Suggest taking Vitamin D with breakfast for better absorption", type: "suggestion" as const },
  { text: "Predicted adherence next week: 91% if current trend continues", type: "positive" as const },
];

const behaviorPatterns = [
  { label: "Morning adherence", value: 95, color: "bg-success" },
  { label: "Afternoon adherence", value: 78, color: "bg-warning" },
  { label: "Evening adherence", value: 62, color: "bg-primary" },
  { label: "Weekend consistency", value: 55, color: "bg-primary" },
];

const predictionStyles = {
  pattern: "border-l-4 border-warning bg-warning/5",
  positive: "border-l-4 border-success bg-success/5",
  suggestion: "border-l-4 border-primary bg-primary/5",
};

const DigitalTwinScreen = () => {
  const navigate = useNavigate();
  const [scenario, setScenario] = useState<"current" | "improved">("current");

  const scenarioData = {
    current: { adherence: 87, recovery: 72, risk: 15 },
    improved: { adherence: 95, recovery: 89, risk: 5 },
  };

  const data = scenarioData[scenario];

  return (
    <MobileLayout>
      <div className="pb-20">
        <button onClick={() => navigate("/home")} className="flex items-center gap-2 text-muted-foreground mb-4">
          <ArrowLeft size={18} /> Back
        </button>

        <h1 className="text-xl font-bold text-foreground mb-1">Digital Twin</h1>
        <p className="text-xs text-muted-foreground mb-6">Your AI-powered health model</p>

        {/* Avatar with pulse */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative flex items-center justify-center mb-8"
        >
          <div className="absolute w-32 h-32 rounded-full bg-primary/10 animate-pulse-ring" />
          <div className="absolute w-24 h-24 rounded-full bg-primary/15 animate-pulse-ring" style={{ animationDelay: "0.5s" }} />
          <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-elevated">
            <Brain className="text-primary-foreground" size={32} />
          </div>
        </motion.div>

        {/* Metric cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {metrics.map(({ label, value, icon: Icon, color, bg, trend }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-card rounded-xl p-4 shadow-card"
            >
              <div className={`w-9 h-9 ${bg} rounded-lg flex items-center justify-center mb-2`}>
                <Icon className={color} size={18} />
              </div>
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="text-xl font-bold text-foreground">{value}</p>
              <p className={`text-[10px] mt-0.5 ${color}`}>{trend}</p>
            </motion.div>
          ))}
        </div>

        {/* Behavior patterns */}
        <div className="bg-card rounded-xl p-4 shadow-card mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="text-primary" size={16} />
            <h2 className="text-sm font-semibold text-foreground">Behavior Patterns</h2>
          </div>
          <div className="space-y-3">
            {behaviorPatterns.map(({ label, value, color }, i) => (
              <div key={label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">{label}</span>
                  <span className="font-semibold text-foreground">{value}%</span>
                </div>
                <div className="h-2 bg-accent rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    className={`h-full rounded-full ${color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scenario simulation */}
        <div className="bg-card rounded-xl p-4 shadow-card mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="text-primary" size={16} />
            <h2 className="text-sm font-semibold text-foreground">Scenario Simulation</h2>
          </div>
          <div className="flex gap-2 mb-4">
            {(["current", "improved"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setScenario(s)}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  scenario === s ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"
                }`}
              >
                {s === "current" ? "Current" : "Improved"}
              </button>
            ))}
          </div>
          <div className="space-y-3">
            {[
              { label: "Adherence", val: data.adherence },
              { label: "Recovery", val: data.recovery },
              { label: "Risk", val: data.risk, invert: true },
            ].map(({ label, val, invert }) => (
              <div key={label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">{label}</span>
                  <span className="font-semibold text-foreground">{val}%</span>
                </div>
                <div className="h-2 bg-accent rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${val}%` }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className={`h-full rounded-full ${invert ? (val > 20 ? "bg-danger" : "bg-success") : "bg-primary"}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Predictive insights */}
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">AI Predictions</h2>
        <div className="space-y-3">
          {predictions.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className={`rounded-xl p-3 ${predictionStyles[p.type]}`}
            >
              <p className="text-sm text-foreground">{p.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Safety */}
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

export default DigitalTwinScreen;
