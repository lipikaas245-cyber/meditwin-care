import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, Clock, MessageCircle, ChevronRight, Activity, Droplets, Pill, Calendar, FileText, Settings } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import BottomNav from "@/components/BottomNav";
import { useLanguage } from "@/contexts/LanguageContext";

const userName = "Ramesh";

const upcomingMeds = [
  { id: 1, name: "Metformin 500mg", nameHi: "मेटफॉर्मिन 500mg", nameKn: "ಮೆಟ್‌ಫಾರ್ಮಿನ್ 500mg", time: "8:00 AM", status: "taken" as const, instruction: "after_food", type: "tablet", img: "💊" },
  { id: 2, name: "Insulin Glargine 10U", nameHi: "इंसुलिन ग्लार्जिन 10U", nameKn: "ಇನ್ಸುಲಿನ್ ಗ್ಲಾರ್ಜಿನ್ 10U", time: "1:00 PM", status: "upcoming" as const, instruction: "before_food", type: "insulin", img: "💉" },
  { id: 3, name: "Atorvastatin 10mg", nameHi: "एटोरवास्टेटिन 10mg", nameKn: "ಅಟೋರ್ವಾಸ್ಟಾಟಿನ್ 10mg", time: "9:00 PM", status: "pending" as const, instruction: "after_food", type: "tablet", img: "💊" },
];

const PatientHome = () => {
  const navigate = useNavigate();
  const { lang, tr } = useLanguage();
  const [meds, setMeds] = useState(upcomingMeds);
  const [countdown, setCountdown] = useState(154 * 60 + 15);
  const [showReminder, setShowReminder] = useState(false);
  const [reminderMed, setReminderMed] = useState<typeof upcomingMeds[0] | null>(null);

  useEffect(() => {
    const interval = setInterval(() => setCountdown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(interval);
  }, []);

  // Auto-trigger reminder popup after 3s for demo
  useEffect(() => {
    const t = setTimeout(() => {
      const upcoming = meds.find(m => m.status === "upcoming");
      if (upcoming) {
        setReminderMed(upcoming);
        setShowReminder(true);
      }
    }, 3000);
    return () => clearTimeout(t);
  }, []);

  const formatTime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return tr("greeting_morning");
    if (h < 17) return tr("greeting_afternoon");
    return tr("greeting_evening");
  };

  const getMedName = (med: typeof upcomingMeds[0]) => {
    if (lang === "hi") return med.nameHi;
    if (lang === "kn") return med.nameKn;
    return med.name;
  };

  const handleTaken = (id: number) => {
    setMeds(prev => prev.map(m => m.id === id ? { ...m, status: "taken" as const } : m));
    setShowReminder(false);
  };

  const handleSnooze = () => {
    setShowReminder(false);
  };

  const handleSkip = (id: number) => {
    setMeds(prev => prev.map(m => m.id === id ? { ...m, status: "pending" as const } : m));
    setShowReminder(false);
  };

  return (
    <MobileLayout>
      <div className="pb-24">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-muted-foreground text-base">{getGreeting()} 👋</p>
            <h1 className="text-2xl font-bold text-foreground">
              Hello, <span className="text-primary">{userName}</span>
            </h1>
          </div>
          <button onClick={() => navigate("/voice-settings")} className="w-11 h-11 rounded-xl bg-accent flex items-center justify-center">
            <Settings className="text-primary" size={20} />
          </button>
        </div>

        {/* Health Status Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-primary rounded-2xl p-5 mb-5 text-primary-foreground"
        >
          <p className="text-sm font-medium opacity-90">{tr("health_status")}</p>
          <div className="flex items-center justify-between mt-3">
            <div className="text-center">
              <p className="text-2xl font-bold">105</p>
              <p className="text-xs opacity-80">mg/dL</p>
              <p className="text-[10px] opacity-70 mt-0.5">{tr("blood_sugar")}</p>
            </div>
            <div className="w-px h-10 bg-primary-foreground/20" />
            <div className="text-center">
              <p className="text-2xl font-bold">6.2%</p>
              <p className="text-xs opacity-80">HbA1c</p>
              <p className="text-[10px] opacity-70 mt-0.5">Last test</p>
            </div>
            <div className="w-px h-10 bg-primary-foreground/20" />
            <div className="text-center">
              <p className="text-2xl font-bold">87%</p>
              <p className="text-xs opacity-80">Adherence</p>
              <p className="text-[10px] opacity-70 mt-0.5">This week</p>
            </div>
          </div>
        </motion.div>

        {/* Next dose countdown */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-accent rounded-2xl p-5 mb-5"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-accent-foreground font-semibold text-xs uppercase tracking-wider">{tr("next_dose")}</p>
              <p className="text-3xl font-bold text-primary mt-1 font-mono">{formatTime(countdown)}</p>
              <p className="text-muted-foreground text-sm mt-1">Insulin Glargine 10U</p>
            </div>
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-3xl">
              💉
            </div>
          </div>
        </motion.div>

        {/* Quick actions */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <motion.button
            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}
            onClick={() => navigate("/smart-reminders")}
            className="bg-card border border-border rounded-2xl p-4 shadow-card flex flex-col items-start gap-2"
          >
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Bell className="text-primary" size={20} />
            </div>
            <p className="font-semibold text-base text-foreground">{tr("medication_reminders")}</p>
          </motion.button>
          <motion.button
            initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
            onClick={() => navigate("/checkup-reports")}
            className="bg-card border border-border rounded-2xl p-4 shadow-card flex flex-col items-start gap-2"
          >
            <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
              <Calendar className="text-success" size={20} />
            </div>
            <p className="font-semibold text-base text-foreground">{tr("upcoming_checkups")}</p>
          </motion.button>
        </div>

        {/* Quick links */}
        {[
          { icon: Droplets, label: "Insulin–Food Sync", sub: "Glucose: 105 mg/dL • Safe", path: "/insulin-sync", color: "text-success", bg: "bg-success/10" },
          { icon: Activity, label: "Health Tracking", sub: "BP: 120/80 • Glucose: 95", path: "/health-tracking", color: "text-primary", bg: "bg-primary/10" },
          { icon: FileText, label: tr("daily_checkup"), sub: "2 pending reports", path: "/checkup-reports", color: "text-warning", bg: "bg-warning/10" },
        ].map((item, i) => (
          <motion.button
            key={item.path + i}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.05 }}
            onClick={() => navigate(item.path)}
            className="w-full bg-card border border-border rounded-2xl p-4 mb-3 flex items-center gap-3 text-left shadow-card"
          >
            <div className={`w-11 h-11 rounded-xl ${item.bg} flex items-center justify-center shrink-0`}>
              <item.icon className={item.color} size={20} />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-foreground text-base">{item.label}</p>
              <p className="text-sm text-muted-foreground">{item.sub}</p>
            </div>
            <ChevronRight className="text-muted-foreground" size={18} />
          </motion.button>
        ))}

        {/* Today's Schedule */}
        <h2 className="text-base font-semibold text-muted-foreground uppercase tracking-wider mb-3 mt-2">{tr("todays_schedule")}</h2>
        <div className="space-y-3">
          {meds.map((med, i) => (
            <motion.div
              key={med.id}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + i * 0.06 }}
              className="bg-card rounded-2xl p-4 shadow-card flex items-center gap-4"
            >
              <div className="text-3xl">{med.img}</div>
              <div className="flex-1">
                <p className="font-semibold text-foreground text-base">{getMedName(med)}</p>
                <p className="text-sm text-muted-foreground">{med.time} • {tr(med.instruction)}</p>
              </div>
              {med.status === "taken" ? (
                <span className="text-sm font-medium px-3 py-1.5 rounded-full bg-success/10 text-success">{tr("taken")} ✓</span>
              ) : med.status === "upcoming" ? (
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => { setReminderMed(med); setShowReminder(true); }}
                  className="text-sm font-semibold px-4 py-2 rounded-full bg-primary text-primary-foreground shadow-sm"
                >
                  {tr("take_now")}
                </motion.button>
              ) : (
                <span className="text-sm text-muted-foreground">{med.time}</span>
              )}
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="text-center text-xs text-muted-foreground mt-6 px-4">{tr("disclaimer")}</p>
      </div>

      {/* Medication Reminder Popup */}
      <AnimatePresence>
        {showReminder && reminderMed && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-foreground/40 z-50 flex items-end justify-center"
            onClick={() => setShowReminder(false)}
          >
            <motion.div
              initial={{ y: 300 }} animate={{ y: 0 }} exit={{ y: 300 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-card rounded-t-3xl p-6 shadow-elevated"
            >
              <div className="w-10 h-1 bg-border rounded-full mx-auto mb-5" />
              <div className="text-center mb-5">
                <div className="text-5xl mb-3">{reminderMed.img}</div>
                <h3 className="text-xl font-bold text-foreground">{getMedName(reminderMed)}</h3>
                <p className="text-base text-muted-foreground mt-1">{reminderMed.time} • {tr(reminderMed.instruction)}</p>
                <p className="text-sm text-primary font-medium mt-2">{tr(reminderMed.type === "insulin" ? "insulin" : "tablet")}</p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => handleTaken(reminderMed.id)}
                  className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-semibold text-lg shadow-elevated"
                >
                  ✓ {tr("mark_taken")}
                </button>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={handleSnooze}
                    className="py-3 bg-accent text-accent-foreground rounded-xl font-semibold text-base"
                  >
                    ⏰ {tr("snooze")}
                  </button>
                  <button
                    onClick={() => handleSkip(reminderMed.id)}
                    className="py-3 bg-muted text-muted-foreground rounded-xl font-semibold text-base"
                  >
                    ⏭ {tr("skip")}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating AI Chat */}
      <motion.button
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
        onClick={() => navigate("/ai-chat")}
        className="fixed bottom-20 right-4 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-elevated flex items-center justify-center z-40"
      >
        <MessageCircle size={22} />
      </motion.button>

      <BottomNav />
    </MobileLayout>
  );
};

export default PatientHome;
