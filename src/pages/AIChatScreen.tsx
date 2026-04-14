import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Send, Bot, User, AlertTriangle } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";

type Msg = { role: "user" | "assistant"; content: string };

const botResponses: Record<string, string> = {
  default:
    "I'm MediTwin AI, your medical assistant. I can help with medicine information, symptoms, side effects, dosage guidance, and more. What would you like to know?\n\n⚠️ *This is not a medical diagnosis. Please consult a doctor.*",
  paracetamol:
    "**Paracetamol (Acetaminophen)**\n\n**Purpose:** Treats mild-moderate pain and fever.\n\n• **Dosage**: 500mg–1g every 4-6 hours\n• **Max**: 4g/day\n• **Take with**: Water, with or without food\n• **How it works**: Blocks pain signals in the brain and reduces fever by acting on the hypothalamus.\n• ⚠️ **Avoid**: Alcohol, other paracetamol-containing medicines\n\n⚠️ *This is not a medical diagnosis. Please consult a doctor.*",
  headache:
    "**Possible causes of headache:**\n\n1. **Tension headache** — stress, poor posture, eye strain\n2. **Dehydration** — not drinking enough water\n3. **Migraine** — may include nausea, light sensitivity\n4. **Sinus congestion** — blocked sinuses\n\n**General advice:**\n• Rest in a quiet, dark room\n• Stay hydrated\n• Paracetamol 500mg may help\n\n⚠️ If headaches persist >3 days or are severe, please consult a doctor immediately.",
  fever:
    "**Possible causes of fever:**\n\n1. **Viral infection** (cold, flu)\n2. **Bacterial infection**\n3. **Inflammatory conditions**\n\n**General advice:**\n• Rest and stay hydrated\n• Take Paracetamol for symptomatic relief\n• Cool compress on forehead\n• Seek medical help if fever >103°F or persists >3 days\n\n⚠️ *This is not a medical diagnosis. Please consult a doctor.*",
  stomach:
    "**Possible causes of stomach pain:**\n\n1. **Indigestion / Gas**\n2. **Acidity / GERD**\n3. **Food intolerance**\n4. **Gastritis**\n\n**General advice:**\n• Avoid spicy/oily food\n• Eat smaller meals\n• OTC antacids may help\n• Drink warm water\n\n⚠️ If pain is severe or persistent, consult a doctor.",
  side: "Side effects vary by medicine. Which medication would you like to know about? I can provide detailed information on common and rare side effects.\n\n⚠️ *Always consult your doctor before changing medication.*",
  missed:
    "**Missed dose pattern detected:**\n\nBased on your schedule, you tend to miss evening doses. Here are some tips:\n\n1. Set a specific alarm for 6:00 PM\n2. Keep medicines near your dinner table\n3. Use the MediTwin reminder feature\n\nConsistency improves treatment effectiveness by up to 30%!",
};

const getResponse = (input: string): string => {
  const lower = input.toLowerCase();
  if (lower.includes("paracetamol") || lower.includes("acetaminophen")) return botResponses.paracetamol;
  if (lower.includes("headache") || lower.includes("head pain")) return botResponses.headache;
  if (lower.includes("fever") || lower.includes("temperature")) return botResponses.fever;
  if (lower.includes("stomach") || lower.includes("gastric") || lower.includes("acidity")) return botResponses.stomach;
  if (lower.includes("side effect")) return botResponses.side;
  if (lower.includes("missed") || lower.includes("skip") || lower.includes("forgot")) return botResponses.missed;
  return botResponses.default;
};

const AIChatScreen = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Hi! I'm MediTwin AI 🤖\n\nI can help with:\n• 💊 Medicine info & dosage\n• 🩺 Symptom guidance\n• ⚠️ Side effects\n• 📋 Missed dose advice\n\nWhat would you like to know?" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg: Msg = { role: "user", content: input.trim() };
    setMessages((p) => [...p, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages((p) => [...p, { role: "assistant", content: getResponse(userMsg.content) }]);
      setTyping(false);
    }, 1200);
  };

  const quickQuestions = ["What is Paracetamol?", "I have a headache", "I missed my dose", "Stomach pain"];

  return (
    <MobileLayout noPadding>
      <div className="flex flex-col h-screen max-w-md mx-auto">
        {/* Header */}
        <div className="px-5 py-4 border-b border-border flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="text-muted-foreground">
            <ArrowLeft size={18} />
          </button>
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <Bot className="text-primary" size={16} />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-foreground text-sm">MediTwin AI</p>
            <p className="text-[10px] text-success">● Online</p>
          </div>
          <div className="flex items-center gap-1 bg-warning/10 px-2 py-1 rounded-full">
            <AlertTriangle className="text-warning" size={10} />
            <span className="text-[9px] text-warning font-semibold">Not medical advice</span>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "assistant" && (
                  <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                    <Bot className="text-primary" size={13} />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-md"
                      : "bg-card shadow-card text-foreground rounded-bl-md"
                  }`}
                >
                  {msg.content}
                </div>
                {msg.role === "user" && (
                  <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center shrink-0 mt-1">
                    <User className="text-foreground" size={13} />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          {typing && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2 items-end">
              <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Bot className="text-primary" size={13} />
              </div>
              <div className="bg-card shadow-card rounded-2xl rounded-bl-md px-4 py-3">
                <div className="flex gap-1">
                  {[0, 1, 2].map((d) => (
                    <motion.div
                      key={d}
                      className="w-2 h-2 rounded-full bg-muted-foreground"
                      animate={{ y: [0, -4, 0] }}
                      transition={{ repeat: Infinity, duration: 0.6, delay: d * 0.15 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick questions */}
        {messages.length <= 2 && (
          <div className="px-4 pb-2 flex gap-2 overflow-x-auto">
            {quickQuestions.map((q) => (
              <button
                key={q}
                onClick={() => {
                  setInput(q);
                  setTimeout(() => {
                    const userMsg: Msg = { role: "user", content: q };
                    setMessages((p) => [...p, userMsg]);
                    setTyping(true);
                    setTimeout(() => {
                      setMessages((p) => [...p, { role: "assistant", content: getResponse(q) }]);
                      setTyping(false);
                    }, 1200);
                  }, 100);
                  setInput("");
                }}
                className="whitespace-nowrap bg-accent text-accent-foreground rounded-full px-3 py-1.5 text-[11px] font-medium shrink-0"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="px-4 py-3 border-t border-border bg-background">
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask about medicines or symptoms..."
              className="flex-1 bg-card rounded-xl px-4 py-3 text-sm border-none outline-none focus:ring-2 focus:ring-primary/30"
            />
            <button
              onClick={send}
              disabled={!input.trim()}
              className="w-11 h-11 rounded-xl bg-primary text-primary-foreground flex items-center justify-center disabled:opacity-40"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </MobileLayout>
  );
};

export default AIChatScreen;
