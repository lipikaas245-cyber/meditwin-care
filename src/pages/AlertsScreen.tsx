import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, AlertTriangle, Clock, XCircle } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";

const alerts = [
  { type: "missed", icon: XCircle, msg: "Dose missed", detail: "Ravi Kumar — Paracetamol 500mg at 10:00 AM", time: "2 min ago", color: "text-danger" },
  { type: "delayed", icon: Clock, msg: "Dose delayed", detail: "Anita Sharma — Amoxicillin at 1:00 PM", time: "15 min ago", color: "text-warning" },
  { type: "wrong", icon: AlertTriangle, msg: "Wrong tablet detected", detail: "Mohammed Ali — Expected Metformin, detected Aspirin", time: "1 hr ago", color: "text-danger" },
  { type: "missed", icon: XCircle, msg: "Dose missed", detail: "Mohammed Ali — Vitamin D3 at 6:00 PM", time: "3 hrs ago", color: "text-danger" },
  { type: "delayed", icon: Clock, msg: "Dose delayed", detail: "Priya Patel — Paracetamol at 8:00 AM", time: "5 hrs ago", color: "text-warning" },
];

const AlertsScreen = () => {
  const navigate = useNavigate();

  return (
    <MobileLayout>
      <button onClick={() => navigate("/admin/dashboard")} className="flex items-center gap-2 text-muted-foreground mb-4">
        <ArrowLeft size={18} /> Dashboard
      </button>

      <h1 className="text-xl font-bold text-foreground mb-1">Real-Time Alerts</h1>
      <p className="text-muted-foreground text-sm mb-6">{alerts.length} notifications</p>

      <div className="space-y-3">
        {alerts.map((a, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-card rounded-xl p-4 shadow-card flex items-start gap-3"
          >
            <a.icon className={`${a.color} shrink-0 mt-0.5`} size={18} />
            <div className="flex-1">
              <p className="font-semibold text-foreground text-sm">{a.msg}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{a.detail}</p>
            </div>
            <span className="text-[10px] text-muted-foreground whitespace-nowrap">{a.time}</span>
          </motion.div>
        ))}
      </div>
    </MobileLayout>
  );
};

export default AlertsScreen;
