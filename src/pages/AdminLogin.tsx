import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Mail, Lock, UserCog } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState<"doctor" | "caregiver">("doctor");

  return (
    <MobileLayout>
      <button onClick={() => navigate("/home")} className="flex items-center gap-2 text-muted-foreground mb-6">
        <ArrowLeft size={18} /> Patient View
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto bg-accent rounded-2xl flex items-center justify-center mb-3">
            <UserCog className="text-primary" size={28} />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Admin Login</h1>
          <p className="text-muted-foreground text-sm mt-1">Access caregiver dashboard</p>
        </div>

        {/* Role selection */}
        <div className="flex gap-2 bg-secondary rounded-xl p-1">
          {(["doctor", "caregiver"] as const).map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium capitalize transition-all ${
                role === r ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          <div className="relative">
            <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="email"
              placeholder="Email address"
              className="w-full bg-secondary rounded-xl py-3.5 pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <div className="relative">
            <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-secondary rounded-xl py-3.5 pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/admin/dashboard")}
          className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-semibold shadow-elevated"
        >
          Sign In
        </motion.button>
      </motion.div>
    </MobileLayout>
  );
};

export default AdminLogin;
