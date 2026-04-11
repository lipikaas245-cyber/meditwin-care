import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ScanLine, Pill, CalendarClock, Brain, Stethoscope, Volume2, BookOpen, FileText } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import BottomNav from "@/components/BottomNav";
import MediReadLogo from "@/components/MediReadLogo";

const actions = [
  { icon: ScanLine, label: "Scan Prescription", desc: "AI-powered scan", path: "/scan", delay: 0.1 },
  { icon: Pill, label: "Scan Tablet", desc: "Verify your medicine", path: "/scan", delay: 0.15 },
  { icon: CalendarClock, label: "View My Schedule", desc: "Reminders & doses", path: "/schedule", delay: 0.2 },
  { icon: Brain, label: "Digital Twin", desc: "AI health insights", path: "/digital-twin", delay: 0.25 },
  { icon: Stethoscope, label: "Doctor Network", desc: "Find & book doctors", path: "/doctors", delay: 0.3 },
  { icon: Volume2, label: "Smart Reminders", desc: "Escalating alerts", path: "/smart-reminders", delay: 0.35 },
  { icon: BookOpen, label: "Medicine Guide", desc: "Classification & usage", path: "/medicine-guide", delay: 0.4 },
  { icon: FileText, label: "Health Records", desc: "Unified timeline", path: "/health-records", delay: 0.45 },
];

const PatientHome = () => {
  const navigate = useNavigate();

  return (
    <MobileLayout>
      <div className="pb-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-muted-foreground text-sm">Welcome back 👋</p>
            <h1 className="text-2xl font-bold text-foreground">
              Medi<span className="text-primary">Read</span>
            </h1>
          </div>
          <MediReadLogo size={44} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-accent rounded-2xl p-5 mb-8"
        >
          <p className="text-accent-foreground font-semibold text-sm">Next Dose in</p>
          <p className="text-3xl font-bold text-primary mt-1">02:34:15</p>
          <p className="text-muted-foreground text-xs mt-1">Paracetamol 500mg • Evening dose</p>
        </motion.div>

        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Quick Actions</h2>

        <div className="space-y-3">
          {actions.map(({ icon: Icon, label, desc, path, delay }) => (
            <motion.button
              key={label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay }}
              onClick={() => navigate(path)}
              className="w-full flex items-center gap-4 bg-card rounded-2xl p-4 shadow-soft hover:shadow-elevated transition-shadow text-left"
            >
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center shrink-0">
                <Icon className="text-primary" size={22} />
              </div>
              <div>
                <p className="font-semibold text-foreground">{label}</p>
                <p className="text-muted-foreground text-xs">{desc}</p>
              </div>
            </motion.button>
          ))}
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          onClick={() => navigate("/admin")}
          className="w-full mt-6 text-center text-xs text-muted-foreground underline underline-offset-2"
        >
          Switch to Admin / Caregiver view →
        </motion.button>
      </div>
      <BottomNav />
    </MobileLayout>
  );
};

export default PatientHome;
