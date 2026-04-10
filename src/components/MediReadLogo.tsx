import { motion } from "framer-motion";

const MediReadLogo = ({ size = 80 }: { size?: number }) => (
  <div className="relative" style={{ width: size, height: size }}>
    {/* Scan frame */}
    <svg viewBox="0 0 80 80" width={size} height={size}>
      {/* Corner brackets */}
      <path d="M4 20 L4 4 L20 4" stroke="hsl(var(--primary))" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M60 4 L76 4 L76 20" stroke="hsl(var(--primary))" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M76 60 L76 76 L60 76" stroke="hsl(var(--primary))" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M20 76 L4 76 L4 60" stroke="hsl(var(--primary))" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
    {/* Scan line */}
    <motion.div
      className="absolute left-2 right-2 h-0.5 bg-primary rounded-full"
      style={{ top: "50%" }}
      animate={{ top: ["20%", "75%", "20%"] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    />
    {/* Pill icon */}
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg width={size * 0.4} height={size * 0.4} viewBox="0 0 32 32" fill="none">
        <rect x="8" y="4" width="16" height="24" rx="8" stroke="hsl(var(--primary))" strokeWidth="2.5" />
        <line x1="8" y1="16" x2="24" y2="16" stroke="hsl(var(--primary))" strokeWidth="2" />
        <rect x="8" y="16" width="16" height="12" rx="0" fill="hsl(var(--primary))" opacity="0.2" />
      </svg>
    </motion.div>
  </div>
);

export default MediReadLogo;
