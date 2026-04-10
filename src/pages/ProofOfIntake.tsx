import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Camera, CheckCircle, Upload } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";

const ProofOfIntake = () => {
  const navigate = useNavigate();
  const [captured, setCaptured] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <MobileLayout>
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-muted-foreground mb-4">
        <ArrowLeft size={18} /> Back
      </button>

      <h1 className="text-xl font-bold text-foreground mb-2">Proof of Intake</h1>
      <p className="text-muted-foreground text-sm mb-6">Take a photo while taking your medicine</p>

      {!submitted ? (
        <>
          <div className="aspect-square bg-foreground/5 rounded-2xl border-2 border-dashed border-border flex items-center justify-center mb-6 overflow-hidden">
            {captured ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center gap-2 text-muted-foreground"
              >
                <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center">
                  <Camera className="text-primary" size={32} />
                </div>
                <p className="text-sm font-medium text-foreground">Photo captured ✓</p>
              </motion.div>
            ) : (
              <div className="text-center text-muted-foreground">
                <Camera size={40} className="mx-auto mb-2 opacity-40" />
                <p className="text-sm">Camera preview</p>
              </div>
            )}
          </div>

          {!captured ? (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setCaptured(true)}
              className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-semibold shadow-elevated flex items-center justify-center gap-2"
            >
              <Camera size={18} /> Capture Photo
            </motion.button>
          ) : (
            <motion.button
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setSubmitted(true)}
              className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-semibold shadow-elevated flex items-center justify-center gap-2"
            >
              <Upload size={18} /> Submit Verification
            </motion.button>
          )}
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12 space-y-4"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <CheckCircle className="text-success mx-auto" size={64} />
          </motion.div>
          <h2 className="text-xl font-bold text-foreground">Dose Verified!</h2>
          <p className="text-muted-foreground text-sm">Your caregiver has been notified</p>
          <button
            onClick={() => navigate("/home")}
            className="text-primary font-medium text-sm underline underline-offset-2"
          >
            Back to Home
          </button>
        </motion.div>
      )}
    </MobileLayout>
  );
};

export default ProofOfIntake;
