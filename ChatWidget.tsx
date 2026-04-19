import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, PhoneCall, Calendar, Sparkles } from "lucide-react";

type Msg = { role: "sara" | "user"; text: string; cta?: { label: string; href: string; kind?: "link" | "tel" }[] };

const PHONE_HREF = "tel:+17328604208";
const PHONE_DISPLAY = "(732) 860-4208";

const QUICK_REPLIES = [
  "How does Sara work?",
  "How much does it cost?",
  "Book a demo",
  "Talk to Sara now",
];

function getReply(input: string): Msg {
  const q = input.toLowerCase();
  if (/(price|cost|pricing|how much|fee|monthly)/.test(q)) {
    return {
      role: "sara",
      text: "Plans start affordable for local businesses and scale with your call volume. The fastest way to get accurate pricing for your business is a quick 15-minute demo — want me to set one up?",
      cta: [{ label: "Book Free Demo", href: "/book-demo" }],
    };
  }
  if (/(demo|book|schedule|appointment|meeting)/.test(q)) {
    return {
      role: "sara",
      text: "Awesome! You can grab a demo slot in under a minute. I'll show you exactly how I'd answer calls and book customers for your business.",
      cta: [{ label: "Book Free Demo", href: "/book-demo" }],
    };
  }
  if (/(call|phone|talk|hear|sample|live|number)/.test(q)) {
    return {
      role: "sara",
      text: `You can call me directly right now at ${PHONE_DISPLAY}. Ask me anything — pricing, hours, booking — and hear how I'd handle a real customer.`,
      cta: [
        { label: `Call ${PHONE_DISPLAY}`, href: PHONE_HREF, kind: "tel" },
        { label: "Talk To Sara page", href: "/talk-to-our-ai" },
      ],
    };
  }
  if (/(how.*work|what.*do|what.*you|features|capabilities)/.test(q)) {
    return {
      role: "sara",
      text: "I answer your phone 24/7, qualify leads, book appointments straight into your calendar, send confirmations, and follow up with reminders — across phone, web chat, SMS, and email.",
      cta: [{ label: "See How It Works", href: "/#how-it-works" }],
    };
  }
  if (/(industries|business|type|fit|salon|hvac|plumb|law|dentist|clinic|restaurant)/.test(q)) {
    return {
      role: "sara",
      text: "I work great for local service businesses — home services, medical & dental practices, salons, law firms, restaurants, and more. If you take phone calls and book customers, I can help.",
      cta: [{ label: "Book Free Demo", href: "/book-demo" }],
    };
  }
  if (/(hi|hello|hey|yo|sup)/.test(q)) {
    return {
      role: "sara",
      text: "Hey there! I'm Sara, the AI receptionist. I can answer questions about how I work, pricing, or set you up with a quick demo. What would you like to know?",
    };
  }
  return {
    role: "sara",
    text: "Great question! The quickest way to get a real answer for your business is to either book a 15-min demo or call me directly so I can show you live.",
    cta: [
      { label: "Book Free Demo", href: "/book-demo" },
      { label: `Call ${PHONE_DISPLAY}`, href: PHONE_HREF, kind: "tel" },
    ],
  };
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "sara",
      text: "Hi, I'm Sara — your AI receptionist. Ask me anything about how I help local businesses never miss a customer.",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((m) => [...m, { role: "user", text: trimmed }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const reply = getReply(trimmed);
      setMessages((m) => [...m, reply]);
      setTyping(false);
    }, 700 + Math.random() * 500);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="w-[360px] max-w-[calc(100vw-2.5rem)] h-[540px] max-h-[calc(100vh-7rem)] bg-white rounded-2xl shadow-2xl border border-border/60 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-br from-primary to-accent text-white px-4 py-3 flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white/15 backdrop-blur flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm leading-tight">Chat with Sara</div>
                <div className="text-xs text-white/80">AI receptionist · online</div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 bg-muted/30 space-y-3">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className="max-w-[85%]">
                    <div
                      className={`px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                        m.role === "user"
                          ? "bg-primary text-white rounded-br-md"
                          : "bg-white border border-border/60 text-foreground rounded-bl-md"
                      }`}
                    >
                      {m.text}
                    </div>
                    {m.cta && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {m.cta.map((c, idx) =>
                          c.kind === "tel" ? (
                            <a
                              key={idx}
                              href={c.href}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white border border-primary text-primary px-3 py-1.5 rounded-full hover:bg-primary hover:text-white transition-colors"
                            >
                              <PhoneCall className="w-3.5 h-3.5" />
                              {c.label}
                            </a>
                          ) : c.href.startsWith("/#") ? (
                            <a
                              key={idx}
                              href={c.href}
                              onClick={() => setOpen(false)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold bg-primary text-white px-3 py-1.5 rounded-full hover:bg-primary/90 transition-colors"
                            >
                              {c.label}
                            </a>
                          ) : (
                            <Link
                              key={idx}
                              href={c.href}
                              onClick={() => setOpen(false)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold bg-primary text-white px-3 py-1.5 rounded-full hover:bg-primary/90 transition-colors"
                            >
                              {c.label.toLowerCase().includes("demo") && <Calendar className="w-3.5 h-3.5" />}
                              {c.label}
                            </Link>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="bg-white border border-border/60 rounded-2xl rounded-bl-md px-3.5 py-3 flex items-center gap-1">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60"
                        animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                        transition={{ duration: 1, repeat: Infinity, delay: d * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {messages.length === 1 && !typing && (
                <div className="pt-2 flex flex-wrap gap-2">
                  {QUICK_REPLIES.map((q, i) => (
                    <button
                      key={i}
                      onClick={() => send(q)}
                      className="text-xs font-medium bg-white border border-border/60 text-foreground px-3 py-1.5 rounded-full hover:border-primary hover:text-primary transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="border-t border-border/60 bg-white px-3 py-2.5 flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Sara anything..."
                className="flex-1 text-sm px-3 py-2 rounded-full bg-muted/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 border border-transparent focus:border-primary/40"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                aria-label="Send"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((o) => !o)}
        className="relative w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-xl flex items-center justify-center"
        aria-label={open ? "Close chat" : "Open chat"}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="w-6 h-6" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <MessageCircle className="w-6 h-6" />
            </motion.span>
          )}
        </AnimatePresence>
        {!open && (
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-white" />
        )}
      </motion.button>
    </div>
  );
}
