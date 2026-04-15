import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import SplashScreen from "./pages/SplashScreen";
import PatientHome from "./pages/PatientHome";
import ScanScreen from "./pages/ScanScreen";
import ResultScreen from "./pages/ResultScreen";
import ScheduleScreen from "./pages/ScheduleScreen";
import PillBoxScreen from "./pages/PillBoxScreen";
import ProofOfIntake from "./pages/ProofOfIntake";
import ServicesScreen from "./pages/ServicesScreen";
import HealthRecordsScreen from "./pages/HealthRecordsScreen";
import ProfileScreen from "./pages/ProfileScreen";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import PatientDetail from "./pages/PatientDetail";
import AlertsScreen from "./pages/AlertsScreen";
import ReportsScreen from "./pages/ReportsScreen";
import PrescriptionUpload from "./pages/PrescriptionUpload";
import EmergencyScreen from "./pages/EmergencyScreen";
import DigitalTwinScreen from "./pages/DigitalTwinScreen";
import DoctorNetworkScreen from "./pages/DoctorNetworkScreen";
import AIChatScreen from "./pages/AIChatScreen";
import SmartRemindersScreen from "./pages/SmartRemindersScreen";
import MedicineClassificationScreen from "./pages/MedicineClassificationScreen";
import CreditsScreen from "./pages/CreditsScreen";
import SubscriptionScreen from "./pages/SubscriptionScreen";
import HealthTrackingScreen from "./pages/HealthTrackingScreen";
import VoiceSettingsScreen from "./pages/VoiceSettingsScreen";
import RewardsScreen from "./pages/RewardsScreen";
import InsulinFoodSyncScreen from "./pages/InsulinFoodSyncScreen";
import CheckupReportsScreen from "./pages/CheckupReportsScreen";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/home" element={<PatientHome />} />
          <Route path="/scan" element={<ScanScreen />} />
          <Route path="/result" element={<ResultScreen />} />
          <Route path="/schedule" element={<ScheduleScreen />} />
          <Route path="/pillbox" element={<PillBoxScreen />} />
          <Route path="/proof" element={<ProofOfIntake />} />
          <Route path="/services" element={<ServicesScreen />} />
          <Route path="/health-records" element={<HealthRecordsScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="/digital-twin" element={<DigitalTwinScreen />} />
          <Route path="/doctors" element={<DoctorNetworkScreen />} />
          <Route path="/ai-chat" element={<AIChatScreen />} />
          <Route path="/smart-reminders" element={<SmartRemindersScreen />} />
          <Route path="/medicine-guide" element={<MedicineClassificationScreen />} />
          <Route path="/credits" element={<CreditsScreen />} />
          <Route path="/subscription" element={<SubscriptionScreen />} />
          <Route path="/health-tracking" element={<HealthTrackingScreen />} />
          <Route path="/voice-settings" element={<VoiceSettingsScreen />} />
          <Route path="/rewards" element={<RewardsScreen />} />
          <Route path="/insulin-sync" element={<InsulinFoodSyncScreen />} />
          <Route path="/checkup-reports" element={<CheckupReportsScreen />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/patient/:id" element={<PatientDetail />} />
          <Route path="/admin/alerts" element={<AlertsScreen />} />
          <Route path="/admin/reports" element={<ReportsScreen />} />
          <Route path="/admin/upload" element={<PrescriptionUpload />} />
          <Route path="/admin/emergency" element={<EmergencyScreen />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
