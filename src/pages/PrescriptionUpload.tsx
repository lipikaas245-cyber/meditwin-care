import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Upload, FileText, CheckCircle } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";

const PrescriptionUpload = () => {
  const navigate = useNavigate();
  const [uploaded, setUploaded] = useState(false);

  return (
    <MobileLayout>
      <button onClick={() => navigate("/admin/dashboard")} className="flex items-center gap-2 text-muted-foreground mb-4">
        <ArrowLeft size={18} /> Dashboard
      </button>

      <h1 className="text-xl font-bold text-foreground mb-2">Upload Prescription</h1>
      <p className="text-muted-foreground text-sm mb-6">Sync to patient account automatically</p>

      {!uploaded ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="aspect-[4/3] border-2 border-dashed border-primary/30 rounded-2xl flex flex-col items-center justify-center gap-3 bg-accent/50 mb-4"
          >
            <Upload className="text-primary" size={40} />
            <p className="text-sm text-muted-foreground">Tap to upload or drag file here</p>
            <p className="text-xs text-muted-foreground">PDF, JPG, PNG up to 10MB</p>
          </motion.div>

          {/* Patient selector */}
          <div className="mb-6">
            <label className="text-xs text-muted-foreground uppercase tracking-wider">Assign to patient</label>
            <select className="w-full mt-1 bg-secondary rounded-xl py-3 px-4 text-sm text-foreground outline-none">
              <option>Ravi Kumar</option>
              <option>Anita Sharma</option>
              <option>Mohammed Ali</option>
              <option>Priya Patel</option>
            </select>
          </div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setUploaded(true)}
            className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-semibold shadow-elevated flex items-center justify-center gap-2"
          >
            <FileText size={18} /> Upload & Sync
          </motion.button>
        </>
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12 space-y-4">
          <CheckCircle className="text-success mx-auto" size={64} />
          <h2 className="text-xl font-bold text-foreground">Prescription Synced!</h2>
          <p className="text-sm text-muted-foreground">Medicine schedule updated for Ravi Kumar</p>
          <button onClick={() => navigate("/admin/dashboard")} className="text-primary text-sm font-medium underline underline-offset-2">
            Back to Dashboard
          </button>
        </motion.div>
      )}
    </MobileLayout>
  );
};

export default PrescriptionUpload;
