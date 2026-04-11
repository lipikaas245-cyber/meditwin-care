import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Package, Stethoscope, Star, Truck, Bell, ChevronRight, Plus, Calendar } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import BottomNav from "@/components/BottomNav";

const medications = [
  { name: "Paracetamol 500mg", remaining: 4, total: 30, daysLeft: 2, urgent: true },
  { name: "Amoxicillin 250mg", remaining: 12, total: 20, daysLeft: 6, urgent: false },
  { name: "Vitamin D3 1000IU", remaining: 22, total: 60, daysLeft: 22, urgent: false },
];

const doctors = [
  { name: "Dr. Priya Mehta", spec: "Cardiology", rating: 4.8, available: true, avatar: "PM" },
  { name: "Dr. Arjun Rao", spec: "General", rating: 4.6, available: true, avatar: "AR" },
];

const ServicesScreen = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"medicine" | "doctors">("medicine");

  return (
    <MobileLayout>
      <div className="pb-20">
        <h1 className="text-xl font-bold text-foreground mb-1">Services</h1>
        <p className="text-xs text-muted-foreground mb-5">Order medicines & book doctors</p>

        {/* Tab switcher */}
        <div className="flex gap-1 bg-secondary rounded-xl p-1 mb-6">
          {([
            { key: "medicine" as const, label: "Medicine Order", icon: Package },
            { key: "doctors" as const, label: "Book Doctor", icon: Stethoscope },
          ]).map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === key ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground"
              }`}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>

        {activeTab === "medicine" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            {/* Urgent refill alert */}
            {medications.filter((m) => m.urgent).length > 0 && (
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-3 flex items-start gap-3">
                <Bell className="text-primary shrink-0 mt-0.5" size={16} />
                <div>
                  <p className="text-xs font-semibold text-foreground">Refill Needed</p>
                  <p className="text-[11px] text-muted-foreground">Some medicines are running low</p>
                </div>
              </div>
            )}

            {medications.map((med, i) => (
              <motion.div
                key={med.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-card rounded-xl p-4 shadow-card"
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold text-foreground text-sm">{med.name}</p>
                  {med.urgent && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-semibold">Low Stock</span>
                  )}
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(med.remaining / med.total) * 100}%` }}
                      transition={{ duration: 0.6, delay: i * 0.1 }}
                      className={`h-full rounded-full ${med.urgent ? "bg-primary" : "bg-success"}`}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">{med.remaining}/{med.total}</span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-[11px] text-muted-foreground">{med.daysLeft} days remaining</p>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    className={`text-xs font-semibold px-4 py-1.5 rounded-lg ${
                      med.urgent
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "bg-accent text-accent-foreground"
                    }`}
                  >
                    {med.urgent ? "Order Now" : "Reorder"}
                  </motion.button>
                </div>
              </motion.div>
            ))}

            <button className="w-full py-3 border-2 border-dashed border-border rounded-xl text-sm text-muted-foreground font-medium flex items-center justify-center gap-2">
              <Plus size={16} /> Add Medicine
            </button>
          </motion.div>
        )}

        {activeTab === "doctors" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            {/* AI suggestion */}
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-3 flex items-start gap-3">
              <Star className="text-primary shrink-0 mt-0.5" size={14} />
              <div>
                <p className="text-xs font-semibold text-foreground">AI Recommendation</p>
                <p className="text-[11px] text-muted-foreground">Based on your health data, a cardiology checkup is suggested.</p>
              </div>
            </div>

            {doctors.map((doc, i) => (
              <motion.div
                key={doc.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-card rounded-xl p-4 shadow-card"
              >
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-accent flex items-center justify-center text-sm font-bold text-primary shrink-0">
                    {doc.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground text-sm">{doc.name}</p>
                    <p className="text-xs text-muted-foreground">{doc.spec}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="text-warning fill-warning" size={11} />
                      <span className="text-[11px] text-foreground font-medium">{doc.rating}</span>
                      <span className="text-[10px] text-muted-foreground ml-2">{doc.available ? "• Available today" : "• Tomorrow"}</span>
                    </div>
                  </div>
                </div>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="w-full mt-3 py-2 bg-primary text-primary-foreground rounded-lg text-xs font-semibold flex items-center justify-center gap-1"
                >
                  <Calendar size={12} /> Book Appointment
                </motion.button>
              </motion.div>
            ))}

            <button
              onClick={() => navigate("/doctors")}
              className="w-full py-3 bg-accent text-accent-foreground rounded-xl text-xs font-medium flex items-center justify-center gap-1"
            >
              View All Doctors <ChevronRight size={14} />
            </button>
          </motion.div>
        )}
      </div>
      <BottomNav />
    </MobileLayout>
  );
};

export default ServicesScreen;
