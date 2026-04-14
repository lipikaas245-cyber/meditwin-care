import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User, Bell, Users, Shield, CreditCard, Wifi, WifiOff,
  ChevronRight, Moon, Globe, Trophy, LogOut, Info, Volume2
} from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import BottomNav from "@/components/BottomNav";

const menuSections = [
  {
    title: "Account",
    items: [
      { icon: Bell, label: "Notification Settings", path: null },
      { icon: Volume2, label: "Voice Settings", desc: "TTS & language", path: "/voice-settings" },
      { icon: Users, label: "Family Mode", desc: "Manage profiles", path: null },
      { icon: Moon, label: "Appearance", desc: "Dark mode", path: null },
      { icon: Globe, label: "Language", desc: "English", path: null },
    ],
  },
  {
    title: "Features",
    items: [
      { icon: Trophy, label: "Achievements", desc: "3 badges earned", path: null },
      { icon: WifiOff, label: "Offline Mode", desc: "Auto-sync enabled", path: null },
      { icon: Shield, label: "Privacy & Security", path: null },
    ],
  },
  {
    title: "Subscription",
    items: [
      { icon: CreditCard, label: "MediTwin+", desc: "Upgrade to Premium", path: "/subscription" },
    ],
  },
  {
    title: "About",
    items: [
      { icon: Info, label: "Credits", desc: "About MediTwin", path: "/credits" },
    ],
  },
];

const ProfileScreen = () => {
  const navigate = useNavigate();

  return (
    <MobileLayout>
      <div className="pb-20">
        <h1 className="text-xl font-bold text-foreground mb-6">Profile</h1>

        {/* User card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl p-5 shadow-card mb-6 flex items-center gap-4"
        >
          <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center">
            <User className="text-primary" size={28} />
          </div>
          <div className="flex-1">
            <p className="font-bold text-foreground text-lg">Ravi Kumar</p>
            <p className="text-xs text-muted-foreground">Patient • Free Plan</p>
            <div className="flex items-center gap-1 mt-1">
              <div className="w-1.5 h-1.5 rounded-full bg-success" />
              <span className="text-[10px] text-success font-medium">Online</span>
              <Wifi className="text-success ml-1" size={10} />
            </div>
          </div>
          <ChevronRight className="text-muted-foreground" size={16} />
        </motion.div>

        {/* Streak card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20 rounded-2xl p-4 mb-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-foreground">🔥 7-Day Streak!</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">Keep taking medicines on time</p>
            </div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                <div key={d} className="w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3 h-1.5 bg-primary/15 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "70%" }}
              transition={{ duration: 0.8 }}
              className="h-full bg-primary rounded-full"
            />
          </div>
          <p className="text-[10px] text-muted-foreground mt-1">70% to Gold Badge</p>
        </motion.div>

        {/* MediTwin+ banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-primary rounded-2xl p-4 mb-6 text-primary-foreground"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-sm">MediTwin+ Premium</p>
              <p className="text-[11px] opacity-80 mt-0.5">Voice AI • Smart Reports • Doctor Booking</p>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="bg-primary-foreground text-primary text-xs font-bold px-4 py-2 rounded-xl"
            >
              Upgrade
            </motion.button>
          </div>
        </motion.div>

        {/* Menu sections */}
        {menuSections.map((section, si) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + si * 0.05 }}
            className="mb-5"
          >
            <h2 className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">{section.title}</h2>
            <div className="bg-card rounded-xl shadow-card overflow-hidden divide-y divide-border">
              {section.items.map(({ icon: Icon, label, desc, path }) => (
                <button
                  key={label}
                  onClick={() => path && navigate(path)}
                  className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-accent/30 transition-colors"
                >
                  <Icon className="text-primary" size={18} />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{label}</p>
                    {desc && <p className="text-[10px] text-muted-foreground">{desc}</p>}
                  </div>
                  <ChevronRight className="text-muted-foreground" size={14} />
                </button>
              ))}
            </div>
          </motion.div>
        ))}

        {/* Logout */}
        <button className="w-full flex items-center justify-center gap-2 py-3 text-primary text-sm font-semibold">
          <LogOut size={16} /> Sign Out
        </button>
      </div>
      <BottomNav />
    </MobileLayout>
  );
};

export default ProfileScreen;
