import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Star, Brain, Stethoscope, BarChart3, Volume2, Truck } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";

const freeFeatures = ["Basic scanning", "Medicine reminders", "Schedule view"];
const premiumFeatures = [
  { icon: Brain, label: "Digital Twin AI Engine" },
  { icon: BarChart3, label: "Reports & Analytics" },
  { icon: Stethoscope, label: "Doctor Booking" },
  { icon: Truck, label: "Medicine Ordering & Delivery" },
  { icon: Volume2, label: "Smart Sound Reminders" },
  { icon: Star, label: "Meal Recommendations" },
];

const SubscriptionScreen = () => {
  const navigate = useNavigate();

  return (
    <MobileLayout>
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-muted-foreground mb-4">
        <ArrowLeft size={18} /> Back
      </button>

      <h1 className="text-xl font-bold text-foreground mb-1">MediTwin+</h1>
      <p className="text-xs text-muted-foreground mb-6">Unlock the full intelligent healthcare experience</p>

      {/* Free plan */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-2xl p-5 shadow-card mb-4 border border-border"
      >
        <p className="font-semibold text-foreground text-sm mb-3">Free Plan</p>
        {freeFeatures.map((f) => (
          <div key={f} className="flex items-center gap-2 py-1.5">
            <Check className="text-success" size={14} />
            <span className="text-xs text-muted-foreground">{f}</span>
          </div>
        ))}
      </motion.div>

      {/* Premium plan */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-primary rounded-2xl p-5 shadow-elevated mb-6 text-primary-foreground"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="font-bold text-base">MediTwin+ Premium</p>
            <p className="text-[11px] opacity-80 mt-0.5">Everything in Free, plus:</p>
          </div>
          <div className="text-right">
            <p className="font-bold text-lg">₹99</p>
            <p className="text-[10px] opacity-70">/month</p>
          </div>
        </div>
        {premiumFeatures.map(({ icon: Icon, label }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.05 }}
            className="flex items-center gap-2.5 py-1.5"
          >
            <Icon size={14} />
            <span className="text-xs font-medium">{label}</span>
          </motion.div>
        ))}
      </motion.div>

      <motion.button
        whileTap={{ scale: 0.95 }}
        className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-semibold text-base shadow-elevated"
      >
        Upgrade to Premium
      </motion.button>
      <p className="text-[10px] text-muted-foreground text-center mt-3">Cancel anytime • 7-day free trial</p>
    </MobileLayout>
  );
};

export default SubscriptionScreen;
