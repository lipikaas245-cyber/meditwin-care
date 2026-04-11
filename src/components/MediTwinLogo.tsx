import { motion } from "framer-motion";

const MediTwinLogo = ({ size = 80 }: { size?: number }) => (
  <div className="relative" style={{ width: size, height: size }}>
    {/* Outer scan frame */}
    <svg viewBox="0 0 80 80" width={size} height={size}>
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
    {/* Twin pill + digital pulse */}
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 40 40" fill="none">
        {/* Pill */}
        <rect x="10" y="6" width="14" height="22" rx="7" stroke="hsl(var(--primary))" strokeWidth="2.2" />
        <line x1="10" y1="17" x2="24" y2="17" stroke="hsl(var(--primary))" strokeWidth="1.5" />
        <rect x="10" y="17" width="14" height="11" rx="0" fill="hsl(var(--primary))" opacity="0.18" />
        {/* Digital twin pulse line */}
        <motion.path
          d="M4 30 L12 30 L15 24 L18 34 L21 28 L24 30 L36 30"
          stroke="hsl(var(--primary))"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
    </motion.div>
  </div>
);

export default MediTwinLogo;
