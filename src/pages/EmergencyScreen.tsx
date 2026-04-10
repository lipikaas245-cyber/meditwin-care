import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, AlertTriangle, Phone, MessageSquare, Siren } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";

const EmergencyScreen = () => {
  const navigate = useNavigate();
  const [escalated, setEscalated] = useState(false);

  return (
    <MobileLayout>
      <button onClick={() => navigate("/admin/dashboard")} className="flex items-center gap-2 text-muted-foreground mb-4">
        <ArrowLeft size={18} /> Dashboard
      </button>

      <div className="flex items-center gap-3 mb-6">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center"
        >
          <AlertTriangle className="text-primary" size={24} />
        </motion.div>
        <div>
          <h1 className="text-xl font-bold text-foreground">Emergency</h1>
          <p className="text-xs text-muted-foreground">Repeated missed doses detected</p>
        </div>
      </div>

      {/* Affected patients */}
      <div className="bg-accent border border-primary/20 rounded-2xl p-4 mb-6 space-y-3">
        <p className="text-sm font-semibold text-accent-foreground">Critical Patients</p>
        {[
          { name: "Mohammed Ali", missed: 4, last: "6 hrs ago" },
          { name: "Anita Sharma", missed: 3, last: "3 hrs ago" },
        ].map((p) => (
          <div key={p.name} className="flex items-center justify-between bg-card rounded-lg p-3">
            <div>
              <p className="font-semibold text-foreground text-sm">{p.name}</p>
              <p className="text-xs text-muted-foreground">{p.missed} doses missed • Last: {p.last}</p>
            </div>
            <div className="w-3 h-3 rounded-full bg-danger animate-pulse" />
          </div>
        ))}
      </div>

      {!escalated ? (
        <div className="space-y-3">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setEscalated(true)}
            className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-semibold shadow-elevated flex items-center justify-center gap-2"
          >
            <Siren size={18} /> Alert Caregiver Now
          </motion.button>
          <button className="w-full py-4 bg-card border border-border text-foreground rounded-2xl font-semibold flex items-center justify-center gap-2 shadow-card">
            <Phone size={18} /> Call Emergency Contact
          </button>
          <button className="w-full py-4 bg-card border border-border text-foreground rounded-2xl font-semibold flex items-center justify-center gap-2 shadow-card">
            <MessageSquare size={18} /> Send SMS Alert
          </button>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8 space-y-3">
          <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 1, repeat: 3 }}>
            <Siren className="text-primary mx-auto" size={48} />
          </motion.div>
          <h2 className="text-lg font-bold text-foreground">Alert Sent!</h2>
          <p className="text-sm text-muted-foreground">Caregivers have been notified via push notification and SMS</p>
          <button onClick={() => navigate("/admin/dashboard")} className="text-primary text-sm font-medium underline underline-offset-2">
            Back to Dashboard
          </button>
        </motion.div>
      )}
    </MobileLayout>
  );
};

export default EmergencyScreen;
