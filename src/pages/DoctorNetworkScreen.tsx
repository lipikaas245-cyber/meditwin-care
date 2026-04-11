import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Star, Clock, MapPin, Search, Calendar } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";
import BottomNav from "@/components/BottomNav";

const specializations = ["All", "General", "Cardiology", "Neurology", "Orthopedics"];

const doctors = [
  { id: "1", name: "Dr. Priya Mehta", spec: "Cardiology", rating: 4.8, exp: "12 yrs", available: true, avatar: "PM" },
  { id: "2", name: "Dr. Arjun Rao", spec: "General", rating: 4.6, exp: "8 yrs", available: true, avatar: "AR" },
  { id: "3", name: "Dr. Sneha Gupta", spec: "Neurology", rating: 4.9, exp: "15 yrs", available: false, avatar: "SG" },
  { id: "4", name: "Dr. Vikram Singh", spec: "Orthopedics", rating: 4.5, exp: "10 yrs", available: true, avatar: "VS" },
];

const DoctorNetworkScreen = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [booked, setBooked] = useState<string[]>([]);

  const filtered = doctors.filter(
    (d) =>
      (filter === "All" || d.spec === filter) &&
      d.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleBook = (id: string) => {
    setBookingId(id);
    setTimeout(() => {
      setBooked((p) => [...p, id]);
      setBookingId(null);
    }, 1500);
  };

  return (
    <MobileLayout>
      <div className="pb-20">
        <button onClick={() => navigate("/home")} className="flex items-center gap-2 text-muted-foreground mb-4">
          <ArrowLeft size={18} /> Back
        </button>

        <h1 className="text-xl font-bold text-foreground mb-1">Doctor Network</h1>
        <p className="text-xs text-muted-foreground mb-4">Find and book specialist consultations</p>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search doctors..."
            className="w-full bg-card rounded-xl pl-10 pr-4 py-3 text-sm shadow-card border-none outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-4 scrollbar-hide">
          {specializations.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                filter === s ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* AI suggestion banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-primary/5 border border-primary/20 rounded-xl p-3 mb-5 flex items-start gap-3"
        >
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
            <Star className="text-primary" size={14} />
          </div>
          <div>
            <p className="text-xs font-semibold text-foreground">AI Recommendation</p>
            <p className="text-[11px] text-muted-foreground">Based on your health data, a cardiology consultation is recommended.</p>
          </div>
        </motion.div>

        {/* Doctor list */}
        <div className="space-y-3">
          {filtered.map((doc, i) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-card rounded-xl p-4 shadow-card"
            >
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-sm font-bold text-primary shrink-0">
                  {doc.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-foreground text-sm truncate">{doc.name}</p>
                    <div className="flex items-center gap-1">
                      <Star className="text-warning fill-warning" size={12} />
                      <span className="text-xs font-medium text-foreground">{doc.rating}</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">{doc.spec} • {doc.exp}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <div className={`w-1.5 h-1.5 rounded-full ${doc.available ? "bg-success" : "bg-muted-foreground"}`} />
                    <span className="text-[10px] text-muted-foreground">{doc.available ? "Available today" : "Next available tomorrow"}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleBook(doc.id)}
                disabled={booked.includes(doc.id) || bookingId === doc.id}
                className={`w-full mt-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  booked.includes(doc.id)
                    ? "bg-success/10 text-success"
                    : bookingId === doc.id
                    ? "bg-accent text-muted-foreground"
                    : "bg-primary text-primary-foreground"
                }`}
              >
                {booked.includes(doc.id) ? "✓ Booked" : bookingId === doc.id ? "Booking..." : "Book Appointment"}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Chat with AI */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          onClick={() => navigate("/ai-chat")}
          className="w-full mt-5 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-xl py-3.5 text-sm font-semibold shadow-elevated"
        >
          💬 Ask AI Medical Assistant
        </motion.button>
      </div>
      <BottomNav />
    </MobileLayout>
  );
};

export default DoctorNetworkScreen;
