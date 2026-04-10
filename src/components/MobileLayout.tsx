import { ReactNode } from "react";
import { motion } from "framer-motion";

interface MobileLayoutProps {
  children: ReactNode;
  className?: string;
  noPadding?: boolean;
}

const MobileLayout = ({ children, className = "", noPadding = false }: MobileLayoutProps) => (
  <div className="min-h-screen bg-background flex justify-center">
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className={`w-full max-w-md min-h-screen ${noPadding ? "" : "px-5 py-6"} ${className}`}
    >
      {children}
    </motion.div>
  </div>
);

export default MobileLayout;
