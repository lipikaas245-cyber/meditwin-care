import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Bell, FileText, Upload, AlertTriangle, Users } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";

const patients = [
  { id: "1", name: "Ravi Kumar", age: 65, status: "green" as const, lastDose: "8:00 AM — Taken" },
  { id: "2", name: "Anita Sharma", age: 72, status: "yellow" as const, lastDose: "1:00 PM — Delayed" },
  { id: "3", name: "Mohammed Ali", age: 58, status: "red" as const, lastDose: "10:00 AM — Missed" },
  { id: "4", name: "Priya Patel", age: 45, status: "green" as const, lastDose: "12:00 PM — Taken" },
];

const statusColors = {
  green: "bg-success",
  yellow: "bg-warning",
  red: "bg-danger",
};

const AdminDashboard = () => {
  const navigate = useNavigate();

  const quickLinks = [
    { icon: Bell, label: "Alerts", path: "/admin/alerts" },
    { icon: FileText, label: "Reports", path: "/admin/reports" },
    { icon: Upload, label: "Upload Rx", path: "/admin/upload" },
    { icon: AlertTriangle, label: "Emergency", path: "/admin/emergency" },
  ];

  return (
    <MobileLayout>
      <button onClick={() => navigate("/home")} className="flex items-center gap-2 text-muted-foreground mb-4">
        <ArrowLeft size={18} /> Patient View
      </button>

      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center">
          <Users className="text-primary" size={22} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">Dashboard</h1>
          <p className="text-xs text-muted-foreground">4 patients monitored</p>
        </div>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-4 gap-2 mb-6">
        {quickLinks.map(({ icon: Icon, label, path }) => (
          <button
            key={label}
            onClick={() => navigate(path)}
            className="flex flex-col items-center gap-1.5 bg-card rounded-xl p-3 shadow-card"
          >
            <Icon size={18} className="text-primary" />
            <span className="text-[10px] font-medium text-muted-foreground">{label}</span>
          </button>
        ))}
      </div>

      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Patients</h2>

      <div className="space-y-3">
        {patients.map((p, i) => (
          <motion.button
            key={p.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            onClick={() => navigate(`/admin/patient/${p.id}`)}
            className="w-full bg-card rounded-xl p-4 shadow-card flex items-center gap-3 text-left"
          >
            <div className={`w-3 h-3 rounded-full ${statusColors[p.status]}`} />
            <div className="flex-1">
              <p className="font-semibold text-foreground text-sm">{p.name}</p>
              <p className="text-xs text-muted-foreground">Age {p.age} • {p.lastDose}</p>
            </div>
            <span className="text-muted-foreground text-xs">→</span>
          </motion.button>
        ))}
      </div>
    </MobileLayout>
  );
};

export default AdminDashboard;
