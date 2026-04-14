import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Trophy, Flame, Gift, Star, Coins, ChevronRight, Check, Sparkles, ShoppingCart } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import BottomNav from "@/components/BottomNav";

const badges = [
  { name: "First Scan", icon: "🔍", earned: true },
  { name: "7-Day Streak", icon: "🔥", earned: true },
  { name: "Perfect Week", icon: "⭐", earned: true },
  { name: "Health Hero", icon: "🏆", earned: false },
  { name: "30-Day Master", icon: "💎", earned: false },
  { name: "Twin Sync", icon: "🧬", earned: false },
];

const history = [
  { text: "On-time dose — Paracetamol", points: "+10", time: "2 hours ago" },
  { text: "3-day streak bonus", points: "+25", time: "Yesterday" },
  { text: "Completed weekly goal", points: "+50", time: "2 days ago" },
  { text: "On-time dose — Amoxicillin", points: "+10", time: "2 days ago" },
  { text: "Proof of intake submitted", points: "+15", time: "3 days ago" },
];

const discounts = [
  { points: 100, discount: "5% off", desc: "Any medicine refill" },
  { points: 250, discount: "10% off", desc: "Next order" },
  { points: 500, discount: "₹50 off", desc: "Doctor consultation" },
];

const RewardsScreen = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<"wallet" | "badges" | "redeem">("wallet");
  const [showCoinAnim, setShowCoinAnim] = useState(false);
  const totalPoints = 285;
  const streak = 7;

  return (
    <MobileLayout>
      <div className="pb-20">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-muted-foreground mb-4">
          <ArrowLeft size={18} /> Back
        </button>

        <h1 className="text-xl font-bold text-foreground mb-1">Rewards</h1>
        <p className="text-xs text-muted-foreground mb-5">Earn points for healthy habits</p>

        {/* Points summary card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-5 text-primary-foreground mb-4 shadow-elevated relative overflow-hidden"
        >
          <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-primary-foreground/10" />
          <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-primary-foreground/5" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-1">
              <Coins size={18} />
              <span className="text-xs font-semibold opacity-90">Total Points</span>
            </div>
            <p className="text-4xl font-bold">{totalPoints}</p>
            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-1.5 bg-primary-foreground/15 rounded-full px-3 py-1">
                <Flame size={14} />
                <span className="text-xs font-semibold">{streak}-day streak</span>
              </div>
              <div className="flex items-center gap-1.5 bg-primary-foreground/15 rounded-full px-3 py-1">
                <Star size={14} />
                <span className="text-xs font-semibold">3 badges</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Streak progress */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-xl p-4 shadow-card mb-5"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-semibold text-foreground">Daily Streak</p>
            <span className="text-[10px] text-muted-foreground">3 more days to Gold!</span>
          </div>
          <div className="flex gap-1.5 mb-2">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className={`flex-1 h-2 rounded-full transition-colors ${
                  i < streak ? "bg-primary" : "bg-secondary"
                }`}
              />
            ))}
          </div>
          <div className="flex justify-between text-[10px] text-muted-foreground">
            <span>Day 1</span>
            <span className="text-primary font-semibold">Day {streak}</span>
            <span>Day 10 🏆</span>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-1 bg-secondary rounded-xl p-1 mb-5">
          {([
            { key: "wallet" as const, label: "History", icon: Coins },
            { key: "badges" as const, label: "Badges", icon: Trophy },
            { key: "redeem" as const, label: "Redeem", icon: Gift },
          ]).map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                tab === key ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground"
              }`}
            >
              <Icon size={13} />
              {label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {tab === "wallet" && (
            <motion.div key="wallet" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
              {history.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-card rounded-xl p-3.5 shadow-card flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
                    <Check className="text-success" size={14} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{h.text}</p>
                    <p className="text-[10px] text-muted-foreground">{h.time}</p>
                  </div>
                  <span className="text-sm font-bold text-success">{h.points}</span>
                </motion.div>
              ))}
            </motion.div>
          )}

          {tab === "badges" && (
            <motion.div key="badges" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-3 gap-3">
              {badges.map((b, i) => (
                <motion.div
                  key={b.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className={`rounded-xl p-4 text-center ${
                    b.earned ? "bg-card shadow-card" : "bg-secondary/50 opacity-50"
                  }`}
                >
                  <p className="text-2xl mb-1">{b.icon}</p>
                  <p className="text-[10px] font-semibold text-foreground">{b.name}</p>
                  {b.earned && <p className="text-[9px] text-success font-medium mt-0.5">Earned ✓</p>}
                </motion.div>
              ))}
            </motion.div>
          )}

          {tab === "redeem" && (
            <motion.div key="redeem" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
              {discounts.map((d, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-card rounded-xl p-4 shadow-card flex items-center gap-3"
                >
                  <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
                    <Sparkles className="text-warning" size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-foreground">{d.discount}</p>
                    <p className="text-[11px] text-muted-foreground">{d.desc}</p>
                    <p className="text-[10px] text-primary font-semibold mt-0.5">{d.points} points</p>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    disabled={totalPoints < d.points}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-lg ${
                      totalPoints >= d.points
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {totalPoints >= d.points ? "Redeem" : "Locked"}
                  </motion.button>
                </motion.div>
              ))}

              <div className="bg-primary/5 border border-primary/20 rounded-xl p-3 mt-4">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="text-primary" size={14} />
                  <p className="text-xs font-semibold text-foreground">Apply to Refill</p>
                </div>
                <p className="text-[11px] text-muted-foreground mt-1">
                  Discounts are auto-applied during your next medicine refill order.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <BottomNav />
    </MobileLayout>
  );
};

export default RewardsScreen;
