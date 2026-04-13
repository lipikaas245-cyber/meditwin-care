import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Pill, Droplets, Syringe, ChevronDown, AlertTriangle, Clock, Utensils } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import BottomNav from "@/components/BottomNav";
import VoiceButton from "@/components/VoiceButton";

type MedType = "tablet" | "liquid" | "injection";

const categories: { type: MedType; icon: typeof Pill; label: string; color: string; bg: string }[] = [
  { type: "tablet", icon: Pill, label: "Tablets", color: "text-primary", bg: "bg-primary/10" },
  { type: "liquid", icon: Droplets, label: "Liquids", color: "text-blue-500", bg: "bg-blue-500/10" },
  { type: "injection", icon: Syringe, label: "Injections", color: "text-success", bg: "bg-success/10" },
];

const medicines: Record<MedType, { name: string; dosage: string; timing: string; instructions: string[]; warnings: string[] }[]> = {
  tablet: [
    {
      name: "Paracetamol 500mg",
      dosage: "1 tablet, twice daily",
      timing: "Morning & Night — After food",
      instructions: ["Swallow whole with water", "Do not crush or chew", "Take after meals to reduce stomach irritation"],
      warnings: ["Do not exceed 4g/day", "Avoid alcohol"],
    },
    {
      name: "Amoxicillin 250mg",
      dosage: "1 capsule, thrice daily",
      timing: "Every 8 hours",
      instructions: ["Swallow with a full glass of water", "Complete the full course", "Can be taken with or without food"],
      warnings: ["Report any allergic reactions immediately", "Do not skip doses"],
    },
  ],
  liquid: [
    {
      name: "Cough Syrup (Dextromethorphan)",
      dosage: "10 ml, thrice daily",
      timing: "Morning, Afternoon, Night",
      instructions: ["Shake well before use", "Use the measuring cup provided", "Do not mix with other liquids"],
      warnings: ["May cause drowsiness", "Avoid driving after intake"],
    },
    {
      name: "Antacid Suspension",
      dosage: "15 ml, after meals",
      timing: "After each major meal",
      instructions: ["Shake bottle thoroughly", "Measure with provided spoon", "Take 30 min after eating"],
      warnings: ["Do not use for more than 2 weeks", "Consult doctor if symptoms persist"],
    },
  ],
  injection: [
    {
      name: "Insulin (Rapid-acting)",
      dosage: "As prescribed by doctor",
      timing: "Before meals",
      instructions: ["Must be administered by trained professional", "Store in refrigerator (2-8°C)", "Rotate injection sites"],
      warnings: ["⚠️ Professional administration only", "Monitor blood sugar levels", "Never share needles"],
    },
    {
      name: "Vitamin B12 Injection",
      dosage: "1 ml intramuscular",
      timing: "Weekly / As prescribed",
      instructions: ["Administered by healthcare professional only", "Intramuscular injection in upper arm or thigh", "Follow prescribed schedule strictly"],
      warnings: ["⚠️ Do not self-administer", "Report any pain or swelling at injection site"],
    },
  ],
};

const MedicineClassificationScreen = () => {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState<MedType>("tablet");
  const [expandedMed, setExpandedMed] = useState<string | null>(null);

  return (
    <MobileLayout>
      <div className="pb-20">
        <button onClick={() => navigate("/home")} className="flex items-center gap-2 text-muted-foreground mb-4">
          <ArrowLeft size={18} /> Back
        </button>

        <h1 className="text-xl font-bold text-foreground mb-1">Medicine Guide</h1>
        <p className="text-xs text-muted-foreground mb-5">Type-specific instructions for safe intake</p>

        {/* Category tabs */}
        <div className="flex gap-2 mb-6">
          {categories.map(({ type, icon: Icon, label, color, bg }) => (
            <button
              key={type}
              onClick={() => { setSelectedType(type); setExpandedMed(null); }}
              className={`flex-1 flex flex-col items-center gap-2 py-3 rounded-xl transition-all ${
                selectedType === type
                  ? "bg-primary text-primary-foreground shadow-elevated"
                  : "bg-card shadow-card"
              }`}
            >
              <Icon size={20} className={selectedType === type ? "text-primary-foreground" : color} />
              <span className="text-xs font-semibold">{label}</span>
            </button>
          ))}
        </div>

        {/* Medicines list */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedType}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-3"
          >
            {medicines[selectedType].map((med) => (
              <div key={med.name} className="bg-card rounded-xl shadow-card overflow-hidden">
                <button
                  onClick={() => setExpandedMed(expandedMed === med.name ? null : med.name)}
                  className="w-full p-4 flex items-center justify-between text-left"
                >
                  <div className="flex-1">
                    <p className="font-semibold text-foreground text-sm">{med.name}</p>
                    <p className="text-xs text-muted-foreground">{med.dosage}</p>
                  </div>
                  <VoiceButton text={`${med.name}. ${med.dosage}. ${med.timing}. ${med.instructions.join(". ")}. Warning: ${med.warnings.join(". ")}`} size="sm" />
                  <motion.div animate={{ rotate: expandedMed === med.name ? 180 : 0 }}>
                    <ChevronDown className="text-muted-foreground" size={18} />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {expandedMed === med.name && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 space-y-3">
                        {/* Timing */}
                        <div className="flex items-center gap-2 bg-accent rounded-lg p-2.5">
                          <Clock className="text-primary shrink-0" size={14} />
                          <p className="text-xs text-foreground">{med.timing}</p>
                        </div>

                        {/* Instructions */}
                        <div>
                          <div className="flex items-center gap-1.5 mb-2">
                            <Utensils className="text-primary" size={13} />
                            <p className="text-xs font-semibold text-foreground">How to Take</p>
                          </div>
                          <ul className="space-y-1.5">
                            {med.instructions.map((inst, i) => (
                              <li key={i} className="text-xs text-muted-foreground flex gap-2">
                                <span className="text-primary">•</span> {inst}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Warnings */}
                        <div className="bg-danger/5 border border-danger/20 rounded-lg p-3">
                          <div className="flex items-center gap-1.5 mb-2">
                            <AlertTriangle className="text-danger" size={13} />
                            <p className="text-xs font-semibold text-danger">Warnings</p>
                          </div>
                          <ul className="space-y-1">
                            {med.warnings.map((w, i) => (
                              <li key={i} className="text-xs text-foreground">{w}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
      <BottomNav />
    </MobileLayout>
  );
};

export default MedicineClassificationScreen;
