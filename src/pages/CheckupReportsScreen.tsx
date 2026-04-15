import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Upload, FileText, AlertCircle, Check, Clock } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import BottomNav from "@/components/BottomNav";
import { useLanguage } from "@/contexts/LanguageContext";

type CheckupStatus = "completed" | "pending" | "overdue";

interface Checkup {
  id: number;
  name: string;
  date: string;
  status: CheckupStatus;
  reportUploaded: boolean;
  note?: string;
}

const initialCheckups: Checkup[] = [
  { id: 1, name: "Fasting Blood Sugar", date: "Apr 10, 2026", status: "completed", reportUploaded: true },
  { id: 2, name: "HbA1c Test", date: "Apr 15, 2026", status: "pending", reportUploaded: false, note: "Due today" },
  { id: 3, name: "Doctor Visit – Dr. Sharma", date: "Apr 18, 2026", status: "pending", reportUploaded: false },
  { id: 4, name: "Eye Checkup", date: "Apr 22, 2026", status: "pending", reportUploaded: false },
  { id: 5, name: "Kidney Function Test", date: "Mar 28, 2026", status: "overdue", reportUploaded: false, note: "Report not uploaded" },
  { id: 6, name: "Fasting Blood Sugar", date: "Mar 15, 2026", status: "completed", reportUploaded: true },
];

const statusConfig = {
  completed: { icon: Check, color: "text-success", bg: "bg-success/10", label: "Completed" },
  pending: { icon: Clock, color: "text-primary", bg: "bg-primary/10", label: "Upcoming" },
  overdue: { icon: AlertCircle, color: "text-destructive", bg: "bg-destructive/10", label: "Overdue" },
};

const CheckupReportsScreen = () => {
  const navigate = useNavigate();
  const { tr, speak } = useLanguage();
  const [checkups, setCheckups] = useState(initialCheckups);
  const [activeTab, setActiveTab] = useState<"timeline" | "reports">("timeline");

  const handleUpload = (id: number) => {
    setCheckups(prev => prev.map(c => c.id === id ? { ...c, reportUploaded: true, status: "completed" as CheckupStatus } : c));
    speak("Report uploaded successfully");
  };

  const tabs = [
    { id: "timeline" as const, label: "Timeline" },
    { id: "reports" as const, label: "Reports" },
  ];

  return (
    <MobileLayout>
      <div className="pb-20">
        <button onClick={() => navigate("/home")} className="flex items-center gap-2 text-muted-foreground mb-4">
          <ArrowLeft size={18} /> Back
        </button>

        <h1 className="text-xl font-bold text-foreground mb-1">{tr("daily_checkup")}</h1>
        <p className="text-sm text-muted-foreground mb-5">Track your health checkups and medical reports</p>

        {/* Tabs */}
        <div className="flex gap-2 mb-5">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground shadow-elevated"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "timeline" && (
          <div className="space-y-3">
            {checkups.map((checkup, i) => {
              const config = statusConfig[checkup.status];
              const Icon = config.icon;
              return (
                <motion.div
                  key={checkup.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="bg-card rounded-2xl p-4 shadow-card"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex flex-col items-center gap-1 pt-1">
                      <div className={`w-8 h-8 rounded-full ${config.bg} flex items-center justify-center`}>
                        <Icon className={config.color} size={16} />
                      </div>
                      {i < checkups.length - 1 && <div className="w-px h-8 bg-border" />}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground text-base">{checkup.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Calendar className="text-muted-foreground" size={13} />
                        <p className="text-sm text-muted-foreground">{checkup.date}</p>
                      </div>
                      {checkup.note && (
                        <p className={`text-sm font-medium mt-1 ${checkup.status === "overdue" ? "text-destructive" : "text-primary"}`}>
                          {checkup.note}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${config.bg} ${config.color}`}>
                        {config.label}
                      </span>
                      {!checkup.reportUploaded && checkup.status !== "pending" && (
                        <button
                          onClick={() => handleUpload(checkup.id)}
                          className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1.5 rounded-full flex items-center gap-1"
                        >
                          <Upload size={11} /> Upload
                        </button>
                      )}
                      {checkup.reportUploaded && (
                        <span className="text-xs text-success flex items-center gap-1">
                          <FileText size={11} /> Report ✓
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {activeTab === "reports" && (
          <div className="space-y-3">
            {checkups.filter(c => c.reportUploaded).map((checkup, i) => (
              <motion.div
                key={checkup.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="bg-card rounded-2xl p-4 shadow-card flex items-center gap-3"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <FileText className="text-primary" size={22} />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-foreground text-base">{checkup.name}</p>
                  <p className="text-sm text-muted-foreground">{checkup.date}</p>
                </div>
                <button className="text-sm font-semibold text-primary">View</button>
              </motion.div>
            ))}
            {checkups.filter(c => c.reportUploaded).length === 0 && (
              <div className="text-center py-12">
                <FileText className="text-muted-foreground mx-auto mb-3" size={40} />
                <p className="text-muted-foreground text-base">No reports uploaded yet</p>
              </div>
            )}
          </div>
        )}
      </div>
      <BottomNav />
    </MobileLayout>
  );
};

export default CheckupReportsScreen;
