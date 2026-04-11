import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, FileText, Pill, Activity, Calendar, ChevronRight } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import BottomNav from "@/components/BottomNav";

const records = [
  { date: "Apr 10, 2026", type: "Prescription", icon: FileText, desc: "Dr. Priya Mehta — Cardiology", color: "text-primary" },
  { date: "Apr 8, 2026", type: "Adherence Log", icon: Pill, desc: "Weekly report — 92% adherence", color: "text-success" },
  { date: "Apr 5, 2026", type: "Lab Report", icon: Activity, desc: "Blood panel — Normal ranges", color: "text-warning" },
  { date: "Mar 28, 2026", type: "Consultation", icon: Calendar, desc: "Dr. Arjun Rao — Follow-up", color: "text-primary" },
  { date: "Mar 20, 2026", type: "Prescription", icon: FileText, desc: "Dr. Sneha Gupta — Neurology", color: "text-primary" },
  { date: "Mar 15, 2026", type: "Adherence Log", icon: Pill, desc: "Weekly report — 85% adherence", color: "text-warning" },
];

const HealthRecordsScreen = () => {
  const navigate = useNavigate();

  return (
    <MobileLayout>
      <div className="pb-20">
        <button onClick={() => navigate("/home")} className="flex items-center gap-2 text-muted-foreground mb-4">
          <ArrowLeft size={18} /> Back
        </button>

        <h1 className="text-xl font-bold text-foreground mb-1">Health Records</h1>
        <p className="text-xs text-muted-foreground mb-6">Your unified health timeline</p>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-4">
            {records.map(({ date, type, icon: Icon, desc, color }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-4 relative"
              >
                <div className={`w-10 h-10 rounded-full bg-card shadow-card flex items-center justify-center z-10 shrink-0`}>
                  <Icon className={color} size={16} />
                </div>
                <div className="flex-1 bg-card rounded-xl p-3 shadow-card">
                  <p className="text-[10px] text-muted-foreground">{date}</p>
                  <p className="font-semibold text-foreground text-sm">{type}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
                </div>
                <ChevronRight className="text-muted-foreground mt-3 shrink-0" size={14} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav />
    </MobileLayout>
  );
};

export default HealthRecordsScreen;
