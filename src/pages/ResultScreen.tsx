import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, AlertTriangle, Plus, Pill, Droplets, Clock, Utensils } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import VoiceButton from "@/components/VoiceButton";

const medicineInfo = {
  name: "Paracetamol 500mg",
  type: "Tablet",
  dosage: "1 tablet twice daily",
  timing: "Morning & Night",
  food: "After food",
  instruction: "Swallow whole with water. Do not crush or chew.",
  warning: "Avoid taking with Aspirin. Consult your doctor if you're on blood thinners.",
};

const voiceText = `${medicineInfo.name}. Take ${medicineInfo.dosage}, ${medicineInfo.timing}. ${medicineInfo.food}. ${medicineInfo.instruction} Warning: ${medicineInfo.warning}`;

const ResultScreen = () => {
  const navigate = useNavigate();

  return (
    <MobileLayout>
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-muted-foreground mb-4">
        <ArrowLeft size={18} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-foreground">Scan Result</h1>
          <div className="flex items-center gap-2">
            <VoiceButton text={voiceText} size="sm" />
            <motion.div
              className="w-3 h-3 rounded-full bg-success"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </div>

        {/* Medicine info card */}
        <div className="bg-card rounded-2xl p-5 shadow-soft space-y-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
              <Pill className="text-primary" size={20} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Medicine Name</p>
              <p className="text-lg font-bold text-foreground">{medicineInfo.name}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Droplets, label: "Dosage", value: medicineInfo.dosage },
              { icon: Clock, label: "Timing", value: medicineInfo.timing },
              { icon: Utensils, label: "Food", value: medicineInfo.food },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-accent/50 rounded-xl p-3 text-center">
                <Icon className="text-primary mx-auto mb-1" size={16} />
                <p className="text-[10px] text-muted-foreground uppercase">{label}</p>
                <p className="text-xs font-semibold text-foreground mt-0.5">{value}</p>
              </div>
            ))}
          </div>

          <div className="bg-secondary rounded-xl p-3">
            <p className="text-xs font-medium text-foreground">How to take</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">{medicineInfo.instruction}</p>
          </div>
        </div>

        {/* Warning */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-accent border border-primary/20 rounded-2xl p-4 flex items-start gap-3 mb-6"
        >
          <AlertTriangle className="text-primary shrink-0 mt-0.5" size={18} />
          <div>
            <p className="text-sm font-semibold text-accent-foreground">Drug Interaction Alert</p>
            <p className="text-xs text-muted-foreground mt-1">{medicineInfo.warning}</p>
          </div>
        </motion.div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/schedule")}
          className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-semibold text-base shadow-elevated flex items-center justify-center gap-2"
        >
          <Plus size={18} /> Add to Schedule
        </motion.button>
      </motion.div>
    </MobileLayout>
  );
};

export default ResultScreen;
