import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Volume2, AlertTriangle, Plus } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";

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
          <motion.div
            className="w-3 h-3 rounded-full bg-success"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>

        {/* Medicine info card */}
        <div className="bg-card rounded-2xl p-5 shadow-soft space-y-4 mb-4">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Medicine Name</p>
            <p className="text-lg font-bold text-foreground">Paracetamol 500mg</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Dosage</p>
              <p className="font-semibold text-foreground">1 tablet twice daily</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Timing</p>
              <p className="font-semibold text-foreground">Morning & Night</p>
            </div>
          </div>

          <button className="flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2.5 rounded-xl text-sm font-medium w-full justify-center">
            <Volume2 size={16} /> Listen to Instructions
          </button>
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
            <p className="text-xs text-muted-foreground mt-1">
              Avoid taking with Aspirin. Consult your doctor if you're on blood thinners.
            </p>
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
