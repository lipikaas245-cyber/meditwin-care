import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Check } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import BottomNav from "@/components/BottomNav";

const compartments = [
  { label: "Mon AM", med: "Paracetamol", active: false, taken: true },
  { label: "Mon PM", med: "Amoxicillin", active: true, taken: false },
  { label: "Tue AM", med: "Paracetamol", active: false, taken: false },
  { label: "Tue PM", med: "Vitamin D3", active: false, taken: false },
  { label: "Wed AM", med: "Paracetamol", active: false, taken: false },
  { label: "Wed PM", med: "Amoxicillin", active: false, taken: false },
];

const PillBoxScreen = () => {
  const navigate = useNavigate();
  const [marked, setMarked] = useState(false);

  return (
    <MobileLayout>
      <div className="pb-20">
        <button onClick={() => navigate("/home")} className="flex items-center gap-2 text-muted-foreground mb-4">
          <ArrowLeft size={18} /> Back
        </button>

        <h1 className="text-xl font-bold text-foreground mb-2">Smart Pill Box</h1>
        <p className="text-muted-foreground text-sm mb-6">Your weekly medicine organizer</p>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {compartments.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className={`rounded-2xl p-4 border-2 transition-all ${
                c.active && !marked
                  ? "border-primary bg-accent shadow-elevated"
                  : c.taken || (c.active && marked)
                  ? "border-success/30 bg-success/5"
                  : "border-border bg-card"
              }`}
            >
              <p className="text-xs font-medium text-muted-foreground">{c.label}</p>
              <p className="text-sm font-semibold text-foreground mt-1">{c.med}</p>
              {(c.taken || (c.active && marked)) && (
                <Check className="text-success mt-1" size={16} />
              )}
              {c.active && !marked && (
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="mt-1"
                >
                  <span className="text-xs font-bold text-primary">Take now ↑</span>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {!marked ? (
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setMarked(true)}
            className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-semibold shadow-elevated"
          >
            Mark as Taken
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-3"
          >
            <div className="w-14 h-14 mx-auto bg-success/10 rounded-full flex items-center justify-center">
              <Check className="text-success" size={28} />
            </div>
            <p className="font-semibold text-foreground">Dose marked as taken!</p>
            <button
              onClick={() => navigate("/proof")}
              className="text-primary text-sm font-medium underline underline-offset-2"
            >
              Verify with photo →
            </button>
          </motion.div>
        )}
      </div>
      <BottomNav />
    </MobileLayout>
  );
};

export default PillBoxScreen;
