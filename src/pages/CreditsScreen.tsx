import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Heart } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import MediTwinLogo from "@/components/MediTwinLogo";

const CreditsScreen = () => {
  const navigate = useNavigate();

  return (
    <MobileLayout>
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-muted-foreground mb-4">
        <ArrowLeft size={18} /> Back
      </button>

      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <MediTwinLogo size={80} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-2xl font-bold text-foreground mt-6"
        >
          Medi<span className="text-primary">Twin</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="text-sm text-muted-foreground mt-1"
        >
          Your Intelligent Medication Companion
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-10 space-y-4"
        >
          <p className="text-sm font-semibold text-foreground">Team MediTwin</p>
          <div className="space-y-1">
            {["Ravi Kumar", "Sneha Gupta", "Arjun Rao", "Priya Mehta"].map((name, i) => (
              <motion.p
                key={name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="text-xs text-muted-foreground"
              >
                {name}
              </motion.p>
            ))}
          </div>
          <p className="text-[11px] text-muted-foreground/70 mt-2">
            Developed for Ideathon Project
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-12 flex items-center gap-1.5 text-muted-foreground text-xs"
        >
          Made with <Heart className="text-primary fill-primary" size={12} /> for better healthcare
        </motion.div>
      </div>
    </MobileLayout>
  );
};

export default CreditsScreen;
