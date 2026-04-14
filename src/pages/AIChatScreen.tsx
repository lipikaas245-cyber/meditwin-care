import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Send, Bot, User } from "lucide-react";
import MobileLayout from "@/components/MobileLayout";

type Msg = { role: "user" | "assistant"; content: string };

const botResponses: Record<string, string> = {
  default:
    "I'm MediTwin AI, your medical assistant. I can help with medicine information, symptoms, side effects, dosage guidance, and more. What would you like to know?\n\n⚠️ *This is not a medical diagnosis. Please consult a doctor.*",
  paracetamol:
    "**Paracetamol (Acetaminophen)** is used to treat mild-moderate pain and fever.\n\n• **Dosage**: 500mg–1g every 4-6 hours\n• **Max**: 4g/day\n• **Take with**: Water, with or without food\n• ⚠️ **Avoid**: Alcohol, other paracetamol-containing medicines\n\nWould you like to add this to your schedule?",
  headache:
    "For headaches, common medications include:\n\n1. **Paracetamol 500mg** — first-line treatment\n2. **Ibuprofen 400mg** — if inflammation suspected\n\n⚠️ If headaches persist >3 days, I recommend consulting a neurologist. Would you like me to find one?",
  side: "Side effects vary by medicine. Which medication would you like to know about? I can provide detailed information on common and rare side effects.",
};

const getResponse = (input: string): string => {
  const lower = input.toLowerCase();
  if (lower.includes("paracetamol") || lower.includes("acetaminophen")) return botResponses.paracetamol;
  if (lower.includes("headache") || lower.includes("pain")) return botResponses.headache;
  if (lower.includes("side effect")) return botResponses.side;
  return botResponses.default;
};

const AIChatScreen = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Hi! I'm MediTwin AI 🤖\n\nAsk me about medicines, dosage, side effects, or health queries. I can also suggest a doctor if needed." },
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
          <div>
            <p className="font-semibold text-foreground text-sm">MediTwin AI</p>
            <p className="text-[10px] text-success">● Online</p>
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

        {/* Input */}
        <div className="px-4 py-3 border-t border-border bg-background">
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask about medicines..."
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
