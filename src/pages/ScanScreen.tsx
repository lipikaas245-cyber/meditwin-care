import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Zap, Camera, FlashlightOff, Flashlight } from "lucide-react";

const ScanScreen = () => {
  const navigate = useNavigate();
  const [scanning, setScanning] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [flash, setFlash] = useState(false);
  const [status, setStatus] = useState<"idle" | "scanning" | "reading" | "done">("idle");
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setCameraActive(true);
        }
      } catch {
        setCameraActive(false);
      }
    };
    startCamera();
    return () => {
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const speakError = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance("Unable to detect clearly. Please try again.");
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    }
  };

  const handleScan = () => {
    setScanning(true);
    setStatus("scanning");
    setTimeout(() => setStatus("reading"), 1000);
    setTimeout(() => {
      // Simulate success (90%) or failure (10%)
      if (Math.random() > 0.1) {
        setStatus("done");
        navigate("/result");
      } else {
        setStatus("idle");
        setScanning(false);
        speakError();
      }
    }, 2400);
  };

  const statusText = {
    idle: "Align item within the frame",
    scanning: "Hold steady while scanning…",
    reading: "Reading medicine details…",
    done: "Complete!",
  };

  return (
    <div className="min-h-screen bg-black relative flex flex-col">
      <video ref={videoRef} autoPlay playsInline muted className="absolute inset-0 w-full h-full object-cover" />

      {!cameraActive && (
        <div className="absolute inset-0 bg-foreground/5 flex items-center justify-center">
          <Camera className="text-muted-foreground" size={48} />
        </div>
      )}

      <div className="absolute inset-0 bg-black/40" />

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between px-5 pt-12 pb-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white">
          <ArrowLeft size={18} />
        </button>
        <p className="text-white font-semibold text-sm">Scan Medicine</p>
        <button onClick={() => setFlash(!flash)} className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white">
          {flash ? <Flashlight size={18} /> : <FlashlightOff size={18} />}
        </button>
      </div>

      {/* Scan frame */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-10">
        <div className="relative w-full aspect-square max-w-[280px]">
          {[
            "top-0 left-0 border-t-[3px] border-l-[3px] rounded-tl-2xl",
            "top-0 right-0 border-t-[3px] border-r-[3px] rounded-tr-2xl",
            "bottom-0 left-0 border-b-[3px] border-l-[3px] rounded-bl-2xl",
            "bottom-0 right-0 border-b-[3px] border-r-[3px] rounded-br-2xl",
          ].map((cls, i) => (
            <motion.div
              key={i}
              className={`absolute w-16 h-16 border-primary ${cls}`}
              animate={scanning ? { borderColor: ["hsl(var(--primary))", "hsl(var(--primary) / 0.4)", "hsl(var(--primary))"] } : {}}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
            />
          ))}

          {scanning && (
            <motion.div
              className="absolute left-4 right-4 h-0.5 bg-primary rounded-full"
              style={{ boxShadow: "0 0 20px 4px hsl(var(--primary) / 0.5)" }}
              animate={{ top: ["10%", "85%", "10%"] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          )}

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              {scanning ? (
                <motion.div key="scanning" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center gap-2">
                  <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 0.8, repeat: Infinity }}>
                    <Zap className="text-primary drop-shadow-[0_0_8px_hsl(var(--primary)/0.6)]" size={36} />
                  </motion.div>
                  <p className="text-white text-sm font-semibold">
                    {status === "reading" ? "Reading…" : "Analyzing…"}
                  </p>
                  <motion.div className="flex gap-1 mt-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-primary"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
                      />
                    ))}
                  </motion.div>
                </motion.div>
              ) : (
                <motion.p key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-white/60 text-xs text-center">
                  Place prescription or tablet{"\n"}inside the frame
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom controls */}
      <div className="relative z-10 px-6 pb-10 pt-4">
        <p className="text-white/50 text-[11px] text-center mb-4">{statusText[status]}</p>
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={handleScan}
          disabled={scanning}
          className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-semibold text-base shadow-elevated disabled:opacity-60 transition-opacity"
        >
          {scanning ? (status === "reading" ? "Reading…" : "Analyzing…") : "Scan Now"}
        </motion.button>
      </div>
    </div>
  );
};

export default ScanScreen;
