import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Zap } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";

const ScanScreen = () => {
  const navigate = useNavigate();
  const [scanning, setScanning] = useState(false);

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => navigate("/result"), 2000);
  };

  return (
    <MobileLayout>
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-muted-foreground mb-4">
        <ArrowLeft size={18} /> Back
      </button>

      <h1 className="text-xl font-bold text-foreground mb-2">Scan Medicine</h1>
      <p className="text-muted-foreground text-sm mb-6">Place prescription or tablet inside frame</p>

      {/* Camera mockup */}
      <div className="relative aspect-[3/4] bg-foreground/5 rounded-2xl overflow-hidden border-2 border-border">
        {/* Corner brackets */}
        <div className="absolute top-4 left-4 w-12 h-12 border-t-3 border-l-3 border-primary rounded-tl-lg" />
        <div className="absolute top-4 right-4 w-12 h-12 border-t-3 border-r-3 border-primary rounded-tr-lg" />
        <div className="absolute bottom-4 left-4 w-12 h-12 border-b-3 border-l-3 border-primary rounded-bl-lg" />
        <div className="absolute bottom-4 right-4 w-12 h-12 border-b-3 border-r-3 border-primary rounded-br-lg" />

        {/* Scan line */}
        {scanning && (
          <motion.div
            className="absolute left-6 right-6 h-0.5 bg-primary shadow-elevated"
            animate={{ top: ["15%", "80%", "15%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        )}

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground">
          {scanning ? (
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="flex flex-col items-center gap-2"
            >
              <Zap className="text-primary" size={32} />
              <p className="text-sm font-medium text-primary">Scanning...</p>
            </motion.div>
          ) : (
            <p className="text-sm">Camera preview area</p>
          )}
        </div>
      </div>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={handleScan}
        disabled={scanning}
        className="w-full mt-6 py-4 bg-primary text-primary-foreground rounded-2xl font-semibold text-lg shadow-elevated disabled:opacity-60 transition-opacity"
      >
        {scanning ? "Analyzing..." : "Scan Now"}
      </motion.button>
    </MobileLayout>
  );
};

export default ScanScreen;
