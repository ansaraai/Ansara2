import React, { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { 
  PhoneCall, 
  Calendar, 
  MessageSquare, 
  Globe, 
  Users, 
  ShieldCheck, 
  ArrowRight,
  X,
  Menu,
  CheckCircle2,
  Clock,
  FileText,
  Smartphone,
  Bell,
  PhoneForwarded,
  Mail,
  BarChart3,
  Share2,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";

function MiniPreview({ kind }: { kind: string }) {
  const stroke = "#9CA3AF";
  const accent = "#6366F1";
  switch (kind) {
    case "wave":
      return (
        <svg viewBox="0 0 160 40" className="w-3/4 h-10">
          {Array.from({ length: 28 }).map((_, i) => {
            const h = 6 + Math.abs(Math.sin(i * 0.7)) * 22 + (i % 3) * 2;
            return (
              <motion.rect
                key={i}
                x={i * 5.5 + 2}
                y={20 - h / 2}
                width="2"
                height={h}
                rx="1"
                fill={stroke}
                animate={{ scaleY: [1, 0.4, 1, 0.7, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.05, ease: "easeInOut" }}
                style={{ transformOrigin: `${i * 5.5 + 3}px 20px` }}
              />
            );
          })}
        </svg>
      );
    case "chat":
      return (
        <div className="flex items-center gap-2">
          <motion.div
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="h-6 w-12 rounded-full bg-gray-300"
          />
          <motion.div
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
            className="h-6 w-10 rounded-full bg-primary/70 flex items-center justify-center gap-0.5"
          >
            {[0, 1, 2].map((d) => (
              <motion.span
                key={d}
                className="w-1 h-1 rounded-full bg-white"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: d * 0.2 }}
              />
            ))}
          </motion.div>
        </div>
      );
    case "form":
      return (
        <div className="w-3/4 space-y-1.5">
          {[100, 70, 90].map((w, i) => (
            <div key={i} className="flex items-center gap-2">
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-primary/70"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.3 }}
              />
              <motion.div
                className="h-2 rounded-full bg-gray-300"
                initial={{ width: 0 }}
                animate={{ width: `${w}%` }}
                transition={{ duration: 1.4, delay: i * 0.2, ease: "easeOut" }}
                style={{ maxWidth: "100%" }}
              />
            </div>
          ))}
        </div>
      );
    case "sms":
      return (
        <div className="w-4/5 flex items-center justify-between">
          <motion.div
            animate={{ x: [0, 2, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="h-5 w-20 rounded-full bg-primary/15 flex items-center px-2"
          >
            <span className="w-1 h-1 rounded-full bg-primary mr-1" />
            <div className="h-1 flex-1 rounded-full bg-primary/40" />
          </motion.div>
          <div className="flex flex-col gap-1">
            <div className="h-1 w-5 rounded-full bg-gray-300" />
            <div className="h-1 w-4 rounded-full bg-gray-300" />
          </div>
        </div>
      );
    case "check":
      return (
        <div className="w-3/4 space-y-1.5">
          {[true, true, false].map((c, i) => (
            <div key={i} className="flex items-center gap-2">
              <motion.span
                className={`w-3 h-3 rounded-full flex items-center justify-center ${c ? "bg-primary" : "border-2 border-gray-300"}`}
                animate={c ? { scale: [1, 1.15, 1] } : {}}
                transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.3 }}
              >
                {c && <CheckCircle2 className="w-2 h-2 text-white" strokeWidth={4} />}
              </motion.span>
              <div className="h-1.5 flex-1 rounded-full bg-gray-300" />
            </div>
          ))}
        </div>
      );
    case "calendar":
      return (
        <div className="w-20 rounded-md bg-white border border-gray-200 overflow-hidden">
          <div className="h-2 bg-primary/70" />
          <div className="grid grid-cols-5 gap-0.5 p-1.5">
            {Array.from({ length: 10 }).map((_, i) => (
              <motion.span
                key={i}
                className={`h-1.5 rounded-sm ${i === 6 ? "bg-primary" : "bg-gray-200"}`}
                animate={i === 6 ? { opacity: [0.5, 1, 0.5] } : {}}
                transition={{ duration: 1.6, repeat: Infinity }}
              />
            ))}
          </div>
        </div>
      );
    case "transfer":
      return (
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full bg-gray-300 flex items-center justify-center">
            <PhoneCall className="w-3.5 h-3.5 text-gray-600" />
          </div>
          <motion.div
            className="relative w-14 h-0.5 bg-gray-300 overflow-hidden"
            initial={{}}
          >
            <motion.span
              className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary"
              animate={{ x: [-8, 56] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
          <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center">
            <PhoneForwarded className="w-3.5 h-3.5 text-primary" />
          </div>
        </div>
      );
    case "bell":
    case "reminder":
      return (
        <motion.div
          animate={{ rotate: [0, -10, 10, -6, 6, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1.2 }}
          className="relative w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center"
        >
          <Bell className="w-5 h-5 text-primary" />
          <motion.span
            className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-rose-500 border-2 border-muted/60"
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
        </motion.div>
      );
    case "share":
      return (
        <svg viewBox="0 0 120 40" className="w-3/4 h-10">
          <motion.path
            d="M 10 30 Q 40 0, 60 20 T 110 10"
            stroke={accent}
            strokeWidth="1.5"
            strokeDasharray="3 3"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
          <circle cx="10" cy="30" r="3" fill={stroke} />
          <circle cx="110" cy="10" r="3" fill={accent} />
        </svg>
      );
    case "mail":
      return (
        <div className="relative w-16 h-10">
          <motion.div
            className="absolute inset-0 rounded-md bg-white border border-gray-300"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="absolute inset-x-1 top-1 h-0.5 bg-gray-300 rounded" />
            <div className="absolute inset-x-1 top-2.5 h-0.5 w-2/3 bg-gray-300 rounded" />
            <div className="absolute inset-x-1 top-4 h-0.5 w-1/2 bg-gray-300 rounded" />
          </motion.div>
          <motion.span
            className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-primary"
            animate={{ scale: [0.8, 1.1, 0.8] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
        </div>
      );
    case "chart":
      return (
        <div className="flex items-end gap-1.5 h-12">
          {[40, 70, 55, 90, 65, 80].map((h, i) => (
            <motion.div
              key={i}
              className={`w-2 rounded-sm ${i === 3 ? "bg-primary" : "bg-gray-300"}`}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
            />
          ))}
        </div>
      );
    default:
      return null;
  }
}

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showPromo, setShowPromo] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true, margin: "-100px" },
    transition: { staggerChildren: 0.1 }
  };

  const staggerItem = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary selection:text-white">
      {/* 1. Top announcement bar */}
      <AnimatePresence>
        {showPromo && (
          <motion.div 
            initial={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-primary text-white py-2 px-4 relative z-50 overflow-hidden"
          >
            <div className="container mx-auto flex items-center justify-center text-sm font-medium">
              <span className="bg-white/20 px-2 py-0.5 rounded-md mr-2 text-xs">New</span>
              <span>Book a free AI demo for your business</span>
              <Link href="/book-demo" className="ml-2 underline underline-offset-2 hover:text-accent transition-colors flex items-center" data-testid="link-promo-try">
                Try it now <ArrowRight className="ml-1 w-3 h-3" />
              </Link>
              <button 
                onClick={() => setShowPromo(false)} 
                className="absolute right-4 hover:bg-white/20 rounded-full p-1 transition-colors"
                aria-label="Dismiss promo"
                data-testid="button-dismiss-promo"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Sticky navigation */}
      <header 
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled ? "bg-white/90 backdrop-blur-md border-b border-border shadow-sm py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 z-50" data-testid="link-home">
            <img src="/ansara-logo.png" alt="AnSara Logo" className="h-20 md:h-28 w-auto object-contain mt-16 md:mt-[72px] ml-[43px]" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-sm">
            <a href="#features" className="text-foreground/80 hover:text-primary transition-colors" data-testid="link-nav-features">Features</a>
            <a href="#how-it-works" className="text-foreground/80 hover:text-primary transition-colors" data-testid="link-nav-how">How It Works</a>
            <Link href="/talk-to-our-ai" className="text-foreground/80 hover:text-primary transition-colors" data-testid="link-nav-talk-ai">Talk To Sara</Link>
            <Link href="/book-demo" className="text-foreground/80 hover:text-primary transition-colors" data-testid="link-nav-book-demo">Book Demo</Link>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary/5" asChild>
              <Link href="/contact-sales" data-testid="button-nav-contact-sales">Contact Sales</Link>
            </Button>
            <Button className="bg-primary hover:bg-primary/90 text-white" asChild>
              <Link href="/book-demo" data-testid="button-nav-start">Book Free Demo</Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden z-50 p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>

          {/* Mobile Nav */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute top-full left-0 w-full bg-white border-b border-border shadow-lg p-6 flex flex-col gap-6 md:hidden"
              >
                <nav className="flex flex-col gap-4 text-lg font-medium">
                  <a href="#features" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary">Features</a>
                  <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary">How It Works</a>
                  <Link href="/book-demo" onClick={() => setMobileMenuOpen(false)} className="hover:text-primary">Book Demo</Link>
                </nav>
                <div className="flex flex-col gap-3 pt-4 border-t border-border">
                  <Button variant="outline" className="w-full justify-center" asChild onClick={() => setMobileMenuOpen(false)}>
                    <Link href="/contact-sales">Contact Sales</Link>
                  </Button>
                  <Button className="w-full justify-center bg-primary" asChild onClick={() => setMobileMenuOpen(false)}>
                    <Link href="/book-demo">Book Free Demo</Link>
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <main>
        {/* 3. Hero section */}
        <section className="pt-20 pb-24 md:pt-32 md:pb-36 overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div 
                className="max-w-2xl text-center lg:text-left"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  Available 24/7/365
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
                  The easiest way to <br className="hidden md:block" />
                  never miss a <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">customer.</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg mx-auto">
                  Meet Sara. Your always-on AI receptionist. She answers calls, books appointments, and keeps your business running — even when you can't pick up.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white h-14 px-8 text-lg rounded-xl" asChild>
                    <a href="tel:+17328604208" data-testid="button-hero-call-sara">
                      <ArrowRight className="mr-2 w-5 h-5" /> <PhoneCall className="mr-2 w-5 h-5" /> Call Sara
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-xl border-primary text-primary hover:bg-primary/5" asChild>
                    <Link href="/contact-sales" data-testid="button-hero-start">Contact Sales</Link>
                  </Button>
                </div>
                <div className="mt-8 flex items-center justify-center gap-4 text-sm text-muted-foreground font-medium">
                  <div className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-primary" /> No credit card</div>
                  <div className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-primary" /> 5-minute setup</div>
                </div>
              </motion.div>

              <motion.div
                className="relative lg:ml-auto w-full max-w-[460px] mx-auto"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="absolute -inset-6 bg-gradient-to-tr from-primary/25 via-accent/20 to-transparent blur-3xl rounded-full pointer-events-none" />
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border/60 bg-white aspect-[3/4]">
                  <img
                    src={`${import.meta.env.BASE_URL}sara-receptionist.png`}
                    alt="Sara, the AI receptionist"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3"
                  >
                    <div className="relative">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white">
                        <PhoneCall className="w-4 h-4" />
                      </div>
                      <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-foreground leading-tight">Sara is on a call</div>
                      <div className="text-xs text-muted-foreground">Booking an appointment · 0:42</div>
                    </div>
                    <div className="flex items-end gap-0.5 h-5">
                      {[0.4, 0.8, 0.5, 1, 0.6].map((s, i) => (
                        <motion.span
                          key={i}
                          className="w-1 rounded-full bg-primary"
                          animate={{ scaleY: [s, 1, s, 0.4, s] }}
                          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.1 }}
                          style={{ height: "100%", transformOrigin: "bottom" }}
                        />
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
              <motion.div
                className="hidden"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary/20 to-accent/20 blur-3xl rounded-full z-0 pointer-events-none" />
                <div className="relative z-10 bg-white border border-border rounded-3xl shadow-2xl overflow-hidden aspect-[9/16] sm:aspect-auto sm:h-[600px] flex flex-col">
                  <div className="bg-muted p-4 border-b border-border flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <PhoneCall className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm">Incoming Call</div>
                        <div className="text-xs text-muted-foreground flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> AnSara AI Active
                        </div>
                      </div>
                    </div>
                    <div className="text-xs font-medium text-muted-foreground">0:42</div>
                  </div>
                  
                  <div className="flex-1 p-6 flex flex-col gap-6 overflow-hidden bg-gray-50/50">
                    <div className="flex gap-4 max-w-[85%]">
                      <div className="w-8 h-8 rounded-full bg-gray-200 shrink-0 flex items-center justify-center text-gray-500 font-medium text-xs">C</div>
                      <div className="bg-white border border-border p-3 rounded-2xl rounded-tl-sm text-sm shadow-sm">
                        Hi, do you have any availability for a plumbing inspection tomorrow morning?
                      </div>
                    </div>
                    
                    <motion.div 
                      className="flex gap-4 max-w-[85%] self-end"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.5, duration: 0.4 }}
                    >
                      <div className="bg-primary text-white p-3 rounded-2xl rounded-tr-sm text-sm shadow-sm">
                        Hello! Yes, I'd be happy to help you with that. Our team has an opening at 9:00 AM or 11:30 AM tomorrow. Which works better for you?
                      </div>
                      <div className="w-8 h-8 rounded-full bg-primary shrink-0 flex items-center justify-center">
                        <img src="/ansara-logo.png" alt="AnSara" className="w-5 h-5 object-contain brightness-0 invert" />
                      </div>
                    </motion.div>

                    <motion.div 
                      className="flex gap-4 max-w-[85%]"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 3, duration: 0.4 }}
                    >
                      <div className="w-8 h-8 rounded-full bg-gray-200 shrink-0 flex items-center justify-center text-gray-500 font-medium text-xs">C</div>
                      <div className="bg-white border border-border p-3 rounded-2xl rounded-tl-sm text-sm shadow-sm">
                        9:00 AM would be perfect.
                      </div>
                    </motion.div>

                    <motion.div 
                      className="flex gap-4 max-w-[85%] self-end"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 4.5, duration: 0.4 }}
                    >
                      <div className="bg-primary text-white p-3 rounded-2xl rounded-tr-sm text-sm shadow-sm flex items-center gap-2">
                        <motion.div 
                          className="flex gap-1"
                          initial={{ opacity: 1 }}
                          animate={{ opacity: 0, display: "none" }}
                          transition={{ delay: 1.5 }}
                        >
                          <span className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce"></span>
                          <span className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></span>
                          <span className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></span>
                        </motion.div>
                        <motion.span
                          initial={{ opacity: 0, display: "none" }}
                          animate={{ opacity: 1, display: "block" }}
                          transition={{ delay: 1.5 }}
                        >
                          Great, you're booked for 9:00 AM tomorrow. I've sent a confirmation text to this number. Is there anything specific you'd like the plumber to know?
                        </motion.span>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-primary shrink-0 flex items-center justify-center">
                        <img src="/ansara-logo.png" alt="AnSara" className="w-5 h-5 object-contain brightness-0 invert" />
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 4. Works With logos — infinite marquee */}
        <section className="py-16 border-y border-border bg-white overflow-hidden">
          <p className="text-center text-sm md:text-base text-muted-foreground mb-10">
            AnSara Works With 20,000+ Platforms
          </p>
          <div className="marquee-mask overflow-hidden">
            <div className="marquee-track flex items-center gap-x-16 md:gap-x-24">
              {[...Array(2)].map((_, dupIdx) => (
                <div key={dupIdx} className="flex items-center gap-x-16 md:gap-x-24 shrink-0 pr-16 md:pr-24" aria-hidden={dupIdx === 1}>
                  {/* Google Calendar */}
                  <div className="flex items-center gap-2 shrink-0">
                    <svg className="w-7 h-7" viewBox="0 0 48 48">
                      <path fill="#fff" d="M37 12H11v26h26z"/>
                      <path fill="#1e88e5" d="M21 19h6v10h-6z"/>
                      <path fill="#fbc02d" d="M37 38l4-4V12h-4z"/>
                      <path fill="#4caf50" d="M11 38h26v4H11z"/>
                      <path fill="#1565c0" d="M37 12V8H11v4h26z"/>
                      <path fill="#e53935" d="M11 38H7V12h4z"/>
                      <path fill="#1565c0" d="M7 38v4h4v-4z"/>
                    </svg>
                    <span className="text-sm text-slate-600 font-medium whitespace-nowrap">Google Calendar</span>
                  </div>

                  {/* Calendly */}
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="w-7 h-7 rounded-md bg-[#006bff] flex items-center justify-center text-white text-xs font-bold">C</div>
                    <span className="text-sm text-slate-600 font-medium whitespace-nowrap">Calendly</span>
                  </div>

                  {/* HubSpot */}
                  <div className="flex items-center gap-2 shrink-0">
                    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="#ff7a59">
                      <path d="M18.164 7.93V5.084a2.198 2.198 0 0 0 1.267-1.978v-.067A2.2 2.2 0 0 0 17.238.846h-.067a2.2 2.2 0 0 0-2.193 2.193v.067a2.197 2.197 0 0 0 1.252 1.973l.013.005v2.852a6.22 6.22 0 0 0-2.969 1.31l.012-.01-7.851-6.122a2.499 2.499 0 1 0-1.169 1.5l-.011.006L11.99 8.74a6.245 6.245 0 0 0 .098 7.041l-.014-.022-2.348 2.348a2.026 2.026 0 1 0 1.071 1.114l.005-.014 2.322-2.322a6.27 6.27 0 1 0 5.043-9.077l-.044-.005zm-1.064 9.4a3.213 3.213 0 1 1 3.213-3.213 3.213 3.213 0 0 1-3.213 3.213z"/>
                    </svg>
                    <span className="text-sm text-slate-600 font-medium whitespace-nowrap">HubSpot</span>
                  </div>

                  {/* Salesforce */}
                  <div className="flex items-center gap-2 shrink-0">
                    <svg className="w-9 h-7" viewBox="0 0 24 17" fill="#00a1e0">
                      <path d="M9.99 1.86a4.2 4.2 0 0 1 3.04-1.31c1.61 0 3.02.9 3.77 2.23a5.13 5.13 0 0 1 2.1-.45 5.21 5.21 0 0 1 5.22 5.21c0 2.88-2.34 5.21-5.22 5.21-.35 0-.7-.04-1.03-.1a3.78 3.78 0 0 1-3.31 1.95 3.74 3.74 0 0 1-1.64-.38 4.32 4.32 0 0 1-4.01 2.7 4.31 4.31 0 0 1-3.94-2.55 3.99 3.99 0 0 1-.83.09A4.06 4.06 0 0 1 .07 10.4c0-1.5.82-2.81 2.04-3.5a4.65 4.65 0 0 1-.39-1.86A4.66 4.66 0 0 1 6.4.39a4.66 4.66 0 0 1 3.6 1.47"/>
                    </svg>
                    <span className="text-sm text-slate-600 font-medium whitespace-nowrap">Salesforce</span>
                  </div>

                  {/* Square */}
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="w-7 h-7 rounded-md bg-black flex items-center justify-center">
                      <div className="w-3 h-3 border-2 border-white rounded-sm"></div>
                    </div>
                    <span className="text-sm text-slate-600 font-medium whitespace-nowrap">Square</span>
                  </div>

                  {/* Stripe */}
                  <div className="flex items-center gap-2 shrink-0">
                    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="#635bff">
                      <path d="M13.479 9.883c-1.626-.604-2.512-1.067-2.512-1.803 0-.622.511-.978 1.423-.978 1.667 0 3.379.642 4.558 1.22l.666-4.111c-.935-.446-2.847-1.177-5.49-1.177-1.87 0-3.425.489-4.536 1.401-1.158.954-1.755 2.336-1.755 4.005 0 3.024 1.847 4.319 4.847 5.404 1.936.689 2.587 1.18 2.587 1.928 0 .732-.625 1.155-1.762 1.155-1.412 0-3.745-.689-5.265-1.578l-.666 4.158c1.31.733 3.731 1.488 6.244 1.488 1.978 0 3.624-.467 4.738-1.36 1.244-.989 1.888-2.444 1.888-4.333 0-3.086-1.889-4.378-4.978-5.418z"/>
                    </svg>
                    <span className="text-sm text-slate-600 font-medium whitespace-nowrap">Stripe</span>
                  </div>

                  {/* Zapier */}
                  <div className="flex items-center gap-2 shrink-0">
                    <svg className="w-7 h-7" viewBox="0 0 244 244" fill="#ff4f00">
                      <path d="M152.7 122c0 8.9-1.6 17.4-4.5 25.2a78.8 78.8 0 0 1-25.2 4.5h-.2a78.8 78.8 0 0 1-25.2-4.5 78.8 78.8 0 0 1-4.5-25.2v-.2c0-9 1.6-17.5 4.5-25.2a78.8 78.8 0 0 1 25.2-4.5h.2c9 0 17.5 1.6 25.2 4.5 2.9 7.7 4.5 16.2 4.5 25.2v.2zm75.6-14.9h-67.7l47.9-47.9a121 121 0 0 0-21.6-21.6L139 85.5V17.7a124 124 0 0 0-30.6 0v67.8L60.5 37.6a121 121 0 0 0-21.6 21.6l47.9 47.9H19a124 124 0 0 0 0 30.6h67.8l-47.9 47.9a121 121 0 0 0 21.6 21.6l47.9-47.9v67.8a124 124 0 0 0 30.6 0v-67.8l47.9 47.9a121 121 0 0 0 21.6-21.6l-47.9-47.9h67.7a124 124 0 0 0 0-30.6z"/>
                    </svg>
                    <span className="text-sm text-slate-600 font-medium whitespace-nowrap">Zapier</span>
                  </div>

                  {/* Gmail */}
                  <div className="flex items-center gap-2 shrink-0">
                    <svg className="w-7 h-7" viewBox="0 0 48 48">
                      <path fill="#4caf50" d="M45,16.2l-5,2.75l-5,4.75L35,40h7c1.657,0,3-1.343,3-3V16.2z"/>
                      <path fill="#1e88e5" d="M3,16.2l3.614,1.71L13,23.7V40H6c-1.657,0-3-1.343-3-3V16.2z"/>
                      <polygon fill="#e53935" points="35,11.2 24,19.45 13,11.2 12,17 13,23.7 24,31.95 35,23.7 36,17"/>
                      <path fill="#c62828" d="M3,12.298V16.2l10,7.5V11.2L9.876,8.859C9.132,8.301,8.228,8,7.298,8h0C4.924,8,3,9.924,3,12.298z"/>
                      <path fill="#fbc02d" d="M45,12.298V16.2l-10,7.5V11.2l3.124-2.341C38.868,8.301,39.772,8,40.702,8h0 C43.076,8,45,9.924,45,12.298z"/>
                    </svg>
                    <span className="text-sm text-slate-600 font-medium whitespace-nowrap">Gmail</span>
                  </div>

                  {/* Outlook */}
                  <div className="flex items-center gap-2 shrink-0">
                    <svg className="w-7 h-7" viewBox="0 0 48 48">
                      <path fill="#103262" d="M44,21.2V11c0-1.1-0.9-2-2-2H21v32h21c1.1,0,2-0.9,2-2v-9.5L44,21.2z"/>
                      <rect width="22" height="30" x="22" y="9" fill="#fff" opacity="0"/>
                      <path fill="#0078d4" d="M28 14H42V21H28zM28 22H42V29H28zM28 30H42V37H28z"/>
                      <path fill="#0078d4" d="M2,9.5v29l28,5.5V4L2,9.5z M16.5,30c-3.6,0-6.5-2.7-6.5-6s2.9-6,6.5-6S23,20.7,23,24S20.1,30,16.5,30z"/>
                      <ellipse cx="16.5" cy="24" fill="#fff" rx="3.5" ry="4"/>
                    </svg>
                    <span className="text-sm text-slate-600 font-medium whitespace-nowrap">Outlook</span>
                  </div>

                  {/* Google Maps */}
                  <div className="flex items-center gap-2 shrink-0">
                    <svg className="w-7 h-7" viewBox="0 0 48 48">
                      <path fill="#48b564" d="M35.76,26.36h0.01c0,0-3.77,5.53-6.94,9.64c-2.74,3.55-3.54,6.59-3.77,8.06C24.97,44.6,24.53,45,24,45s-0.97-0.4-1.06-0.94c-0.23-1.47-1.03-4.51-3.77-8.06c-0.42-0.55-0.85-1.12-1.28-1.7L28.24,22l8.33-9.88C37.49,14.05,38,16.21,38,18.5C38,21.4,37.17,24.09,35.76,26.36z"/>
                      <path fill="#fcc60e" d="M28.24,22L17.89,34.3c-2.82-3.78-5.66-7.94-5.66-7.94h0.01c-0.3-0.48-0.57-0.97-0.8-1.48L19.76,15c-0.79,0.95-1.26,2.17-1.26,3.5c0,3.04,2.46,5.5,5.5,5.5C25.71,24,27.24,23.22,28.24,22z"/>
                      <path fill="#2c85eb" d="M28.4,4.74l-8.57,10.18L13.27,9.59C15.83,6.21,19.69,4,24,4C25.54,4,27.04,4.26,28.4,4.74z"/>
                      <path fill="#ed5748" d="M19.83,14.92L11.44,24.88C10.52,22.95,10,20.79,10,18.5c0-3.54,1.23-6.79,3.27-9.41L19.83,14.92z"/>
                      <path fill="#5695f6" d="M28.24,22c0.79-0.95,1.26-2.17,1.26-3.5c0-3.04-2.46-5.5-5.5-5.5c-1.71,0-3.24,0.78-4.24,2L28.4,4.74c3.59,1.26,6.43,4.08,7.71,7.66L28.24,22z"/>
                    </svg>
                    <span className="text-sm text-slate-600 font-medium whitespace-nowrap">Google Maps</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Customer stories */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div 
              className="text-center max-w-3xl mx-auto mb-16"
              variants={fadeIn}
              initial="initial"
              whileInView="whileInView"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Don't just take our word for it</h2>
              <p className="text-lg text-muted-foreground">Hear from business owners who have transformed their operations with AnSara.</p>
            </motion.div>

            <motion.div 
              className="grid md:grid-cols-3 gap-8"
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
            >
              {[
                {
                  quote: "We used to miss 5-10 calls a day while on the job. Now AnSara catches every single one, and we've seen a 30% increase in booked jobs this month alone.",
                  name: "Marcus T.",
                  business: "Marcus Plumbing & Heating, Edison, NJ",
                  result: "30% more jobs booked",
                  initials: "MT",
                  color: "bg-blue-100 text-blue-700"
                },
                {
                  quote: "The appointment booking integration is flawless. Patients think they're talking to a real person, and my front desk staff can finally focus on the patients in the clinic.",
                  name: "Dr. Sarah Jenkins",
                  business: "Westside Dental Group, Princeton, NJ",
                  result: "Saved 15 hours a week",
                  initials: "SJ",
                  color: "bg-purple-100 text-purple-700"
                },
                {
                  quote: "As a salon owner, answering the phone ruins the client experience in the chair. AnSara handles bookings perfectly and answers all the common questions about pricing.",
                  name: "Elena R.",
                  business: "Luxe Salon & Spa, New Brunswick, NJ",
                  result: "Zero interrupted appointments",
                  initials: "ER",
                  color: "bg-pink-100 text-pink-700"
                }
              ].map((story, i) => (
                <motion.div key={i} variants={staggerItem} className="bg-white p-8 rounded-2xl shadow-sm border border-border relative">
                  <div className="text-4xl text-primary/20 font-serif absolute top-6 left-6">"</div>
                  <p className="text-foreground/80 relative z-10 pt-4 mb-8 italic">
                    "{story.quote}"
                  </p>
                  <div className="flex items-center gap-4 mt-auto">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${story.color}`}>
                      {story.initials}
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{story.name}</div>
                      <div className="text-sm text-muted-foreground">{story.business}</div>
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t border-border">
                    <div className="text-sm font-bold text-primary">{story.result}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 6. Features section */}
        <section id="features" className="py-24 scroll-m-20">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div 
              className="text-center max-w-3xl mx-auto mb-16"
              variants={fadeIn}
              initial="initial"
              whileInView="whileInView"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything a front desk does, automated.</h2>
              <p className="text-lg text-muted-foreground">AnSara doesn't just take messages. It actively manages your business communications with human-like intelligence.</p>
            </motion.div>

            <motion.div 
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
            >
              {[
                {
                  icon: <PhoneCall className="w-6 h-6 text-primary" />,
                  title: "24/7 Call Answering",
                  description: "Never send a customer to voicemail again. AnSara answers instantly, day or night, weekends and holidays."
                },
                {
                  icon: <Calendar className="w-6 h-6 text-primary" />,
                  title: "Appointment Booking",
                  description: "Integrates with your existing calendar to book, reschedule, or cancel appointments directly on the call."
                },
                {
                  icon: <ShieldCheck className="w-6 h-6 text-primary" />,
                  title: "Intelligent Escalation",
                  description: "Knows the difference between a routine question and an emergency, routing urgent calls directly to you."
                },
                {
                  icon: <MessageSquare className="w-6 h-6 text-primary" />,
                  title: "SMS Follow-Up",
                  description: "Automatically sends confirmation texts, links, or follow-up information after the call concludes."
                },
                {
                  icon: <Globe className="w-6 h-6 text-primary" />,
                  title: "Multilingual Support",
                  description: "Seamlessly switches languages based on the caller, expanding your accessible customer base instantly."
                },
                {
                  icon: <Users className="w-6 h-6 text-primary" />,
                  title: "CRM & Integrations",
                  description: "Logs every interaction directly into your CRM, creating new contacts and updating existing client records."
                }
              ].map((feature, i) => (
                <motion.div key={i} variants={staggerItem} className="bg-white p-8 rounded-2xl shadow-sm border border-border hover:border-primary/30 transition-colors group">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 7. How It Works */}
        <section id="how-it-works" className="py-24 bg-white scroll-m-20">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div 
              className="text-center max-w-3xl mx-auto mb-16"
              variants={fadeIn}
              initial="initial"
              whileInView="whileInView"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">How AnSara Works</h2>
              <p className="text-lg text-muted-foreground">From the first call to a booked customer — Sara handles every step, automatically.</p>
            </motion.div>

            <div className="space-y-4 md:space-y-6">
              {([
                {
                  num: "01",
                  title: "Lead Capture",
                  tagline: "Every touchpoint. Always on.",
                  description: "Capture customer data across every channel — phone, chat, forms, and SMS — 24 hours a day, 7 days a week.",
                  items: [
                    { icon: PhoneCall, title: "AI Phone Receptionist", subtitle: "Never miss a call again", preview: "wave" },
                    { icon: MessageSquare, title: "Web Chatbot", subtitle: "Instant website engagement", preview: "chat" },
                    { icon: FileText, title: "Smart Forms", subtitle: "Intelligent data collection", preview: "form" },
                    { icon: Smartphone, title: "AI SMS Agent", subtitle: "Automated text conversations", preview: "sms" },
                  ],
                  connector: { label: "Raw customer data", pills: ["Calls", "Chats", "Forms", "SMS"] },
                },
                {
                  num: "02",
                  title: "Qualify & Book",
                  tagline: "Right customer. Right time.",
                  description: "Sara asks the right questions, qualifies the lead, and books the appointment straight into your calendar — without you lifting a finger.",
                  items: [
                    { icon: CheckCircle2, title: "Smart Qualification", subtitle: "Filters tire-kickers from real buyers", preview: "check" },
                    { icon: Calendar, title: "Live Calendar Sync", subtitle: "Books directly into your schedule", preview: "calendar" },
                    { icon: PhoneForwarded, title: "Live Call Transfer", subtitle: "Hot leads sent straight to you", preview: "transfer" },
                    { icon: Bell, title: "Instant Confirmations", subtitle: "Text + email sent automatically", preview: "bell" },
                  ],
                  connector: { label: "Booked appointments", pills: ["Qualified", "Scheduled", "Transferred", "Confirmed"] },
                },
                {
                  num: "03",
                  title: "Follow Up & Convert",
                  tagline: "Turn calls into customers.",
                  description: "Sara stays in touch after the first call — sending reminders, re-engaging cold leads, and tracking every interaction in one place.",
                  items: [
                    { icon: Bell, title: "Appointment Reminders", subtitle: "Reduce no-shows by up to 60%", preview: "reminder" },
                    { icon: Share2, title: "Outbound Re-engagement", subtitle: "Win back warm leads automatically", preview: "share" },
                    { icon: Mail, title: "AI Email Follow-ups", subtitle: "Drafted and sent for you", preview: "mail" },
                    { icon: BarChart3, title: "CRM Dashboard", subtitle: "Every lead, every channel, one view", preview: "chart" },
                  ],
                  connector: null,
                },
              ] as const).map((step, i, arr) => (
                <React.Fragment key={i}>
                <motion.div
                  key={i}
                  variants={fadeIn}
                  initial="initial"
                  whileInView="whileInView"
                  viewport={{ once: true, margin: "-100px" }}
                  className="bg-muted/40 border border-border/60 rounded-3xl p-6 md:p-10"
                >
                  <div className="grid lg:grid-cols-3 gap-8 lg:gap-10">
                    <div className="lg:col-span-1">
                      <div className="flex items-baseline gap-4 mb-4">
                        <span className="text-3xl md:text-4xl font-bold text-primary/40">{step.num}</span>
                        <h3 className="text-2xl md:text-3xl font-bold text-foreground">{step.title}</h3>
                      </div>
                      <p className="text-primary font-semibold mb-4">{step.tagline}</p>
                      <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                      {i < 2 && (
                        <div className="mt-6 flex flex-wrap gap-2.5">
                          {(i === 0
                            ? [
                                { Icon: PhoneCall, label: "Calls" },
                                { Icon: MessageSquare, label: "Chat" },
                                { Icon: Smartphone, label: "SMS" },
                                { Icon: FileText, label: "Forms" },
                                { Icon: Mail, label: "Email" },
                              ]
                            : [
                                { Icon: Calendar, label: "Calendar" },
                                { Icon: CheckCircle2, label: "Qualify" },
                                { Icon: PhoneForwarded, label: "Transfer" },
                                { Icon: Bell, label: "Confirm" },
                                { Icon: Users, label: "CRM" },
                              ]
                          ).map((F, idx) => (
                            <motion.div
                              key={idx}
                              animate={{ y: [0, -6, 0] }}
                              transition={{
                                duration: 2.6 + (idx % 3) * 0.4,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: idx * 0.25,
                              }}
                              className="inline-flex items-center gap-1.5 bg-white border border-border/60 rounded-full pl-2 pr-3 py-1.5 shadow-sm"
                            >
                              <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                                <F.Icon className="w-3.5 h-3.5 text-primary" />
                              </span>
                              <span className="text-xs font-medium text-foreground">{F.label}</span>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
                      {step.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="group bg-white border border-border/60 rounded-2xl p-4 hover:shadow-md transition-shadow"
                        >
                          <div className="rounded-xl bg-muted/60 h-24 mb-4 flex items-center justify-center overflow-hidden">
                            <MiniPreview kind={item.preview} />
                          </div>
                          <h4 className="font-bold text-foreground mb-1 inline-flex items-center gap-1">
                            {item.title}
                            <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground/60 group-hover:text-primary transition-colors" />
                          </h4>
                          <p className="text-sm text-muted-foreground">{item.subtitle}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
                {step.connector && i < arr.length - 1 && (
                  <motion.div
                    variants={fadeIn}
                    initial="initial"
                    whileInView="whileInView"
                    viewport={{ once: true }}
                    className="flex flex-col items-center py-2"
                  >
                    <svg width="100%" height="80" viewBox="0 0 600 80" preserveAspectRatio="none" className="max-w-2xl">
                      <path
                        d="M 0 20 C 120 -10, 240 60, 300 40 S 480 0, 600 30"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeDasharray="1 5"
                        strokeLinecap="round"
                        fill="none"
                        className="text-primary/30"
                      />
                      {/* Static decorative dots along the curve */}
                      {[
                        { cx: 60, cy: 12, r: 2, op: 0.35 },
                        { cx: 130, cy: 30, r: 2.5, op: 0.45 },
                        { cx: 200, cy: 48, r: 2, op: 0.4 },
                        { cx: 270, cy: 46, r: 2.5, op: 0.5 },
                        { cx: 340, cy: 36, r: 2, op: 0.4 },
                        { cx: 410, cy: 22, r: 2.5, op: 0.55 },
                        { cx: 480, cy: 14, r: 2, op: 0.4 },
                        { cx: 550, cy: 22, r: 2.5, op: 0.5 },
                      ].map((d, idx) => (
                        <circle
                          key={`s${idx}`}
                          cx={d.cx}
                          cy={d.cy}
                          r={d.r}
                          className="fill-primary"
                          style={{ opacity: d.op }}
                        />
                      ))}
                      {/* Moving dots */}
                      {[0, 0.8, 1.6, 2.4].map((delay, dotIdx) => (
                        <circle key={dotIdx} r="3.5" className="fill-primary">
                          <animateMotion
                            dur="3.2s"
                            repeatCount="indefinite"
                            begin={`${delay}s`}
                            path="M 0 20 C 120 -10, 240 60, 300 40 S 480 0, 600 30"
                          />
                          <animate
                            attributeName="opacity"
                            values="0;1;1;0"
                            keyTimes="0;0.1;0.85;1"
                            dur="3.2s"
                            begin={`${delay}s`}
                            repeatCount="indefinite"
                          />
                        </circle>
                      ))}
                    </svg>
                    <div className="-mt-2 inline-flex flex-col items-center gap-2 bg-white border border-border/60 rounded-full px-5 py-2 shadow-sm">
                      <span className="text-sm font-semibold text-foreground">{step.connector.label}</span>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        {step.connector.pills.map((p, idx) => (
                          <React.Fragment key={p}>
                            <span>{p}</span>
                            {idx < step.connector!.pills.length - 1 && <span className="text-primary/40">·</span>}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
                </React.Fragment>
              ))}
            </div>

            <motion.div 
              className="mt-16 text-center"
              variants={fadeIn}
              initial="initial"
              whileInView="whileInView"
            >
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white h-14 px-8 text-lg rounded-xl" asChild>
                <Link href="/book-demo" data-testid="button-how-start">Book Free Demo</Link>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* 8. Industries */}
        <section id="industries" className="py-24 scroll-m-20 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div 
              className="text-center max-w-3xl mx-auto mb-16"
              variants={fadeIn}
              initial="initial"
              whileInView="whileInView"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for local service businesses</h2>
              <p className="text-lg text-muted-foreground">AnSara is specifically trained on the nuances and terminology of local industries.</p>
            </motion.div>

            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
            >
              {[
                "Law Firms", "Restaurants", "HVAC & Plumbing", "Salons & Spas",
                "Real Estate", "Dental Offices", "Home Services", "& 100+ more industries"
              ].map((industry, i) => (
                <motion.div 
                  key={i} 
                  variants={staggerItem}
                  className="bg-white p-6 rounded-xl border border-border text-center hover:border-primary/50 hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="font-semibold text-foreground group-hover:text-primary transition-colors">{industry}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 10. FAQ */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <motion.div 
              className="text-center mb-12"
              variants={fadeIn}
              initial="initial"
              whileInView="whileInView"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            </motion.div>

            <motion.div
              variants={fadeIn}
              initial="initial"
              whileInView="whileInView"
            >
              <Accordion type="single" collapsible className="w-full bg-white rounded-2xl shadow-sm border border-border p-2">
                {[
                  {
                    q: "How difficult is the setup process?",
                    a: "It's completely hands-off for you. Our onboarding team handles 100% of the setup. We just need a 15-minute call to understand your business, and we take care of the technical integration with your phone system and calendar."
                  },
                  {
                    q: "Will my customers know they are talking to an AI?",
                    a: "AnSara uses ultra-realistic conversational AI. While we don't hide that it's an automated assistant if asked, most callers converse with it exactly as they would a human receptionist. It understands context, pauses, and interruptions naturally."
                  },
                  {
                    q: "What happens if a call requires human intervention?",
                    a: "We set up custom escalation rules with you. If a caller has an emergency, asks to speak to a manager, or has a complex issue the AI cannot resolve, AnSara will seamlessly route the call to a designated staff member or take a detailed message."
                  },
                  {
                    q: "Does it integrate with my scheduling software?",
                    a: "Yes. AnSara integrates with all major calendar and booking systems including Calendly, Mindbody, Acuity, Google Calendar, ServiceTitan, and many industry-specific CRMs."
                  },
                  {
                    q: "Do I have to sign a long-term contract?",
                    a: "No. All our standard plans are month-to-month. You can cancel at any time with 30 days notice. We also offer annual plans for a 20% discount if you prefer."
                  },
                  {
                    q: "What if I go over my monthly minute allotment?",
                    a: "If you exceed your minutes, we simply bill a low per-minute overage rate for the remainder of the month. We will notify you when you reach 80% and 100% of your limit, and you can easily upgrade your plan if your call volume has permanently increased."
                  }
                ].map((faq, i) => (
                  <AccordionItem value={`item-${i}`} key={i} className="border-b-0 px-4">
                    <AccordionTrigger className="text-left font-semibold text-base py-4 hover:no-underline hover:text-primary transition-colors" data-testid={`faq-trigger-${i}`}>
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed pb-4" data-testid={`faq-content-${i}`}>
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </div>
        </section>

        {/* 11. CTA Banner */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-foreground z-0"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-accent/40 z-0 opacity-80 mix-blend-multiply"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-[radial-gradient(circle,rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:24px_24px] z-0 opacity-30"></div>
          
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Never miss another customer call.</h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Join hundreds of local businesses who have upgraded their front desk with AnSara. Set up takes less than 5 minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 h-14 px-8 text-lg rounded-xl font-semibold shadow-lg" asChild>
                <Link href="/book-demo" data-testid="button-cta-start">Book Free Demo</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-xl border-white/30 text-white hover:bg-white/10" asChild>
                <Link href="/book-demo" data-testid="button-cta-sales">Talk to Sales</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* 12. Footer */}
      <footer className="bg-white pt-16 pb-8 border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
            <div className="col-span-2 md:col-span-2">
              <Link href="/" className="inline-block mb-6">
                <img src="/ansara-logo.png" alt="AnSara Logo" className="h-10 w-auto object-contain" />
              </Link>
              <p className="text-muted-foreground mb-6 max-w-xs">
                The intelligent virtual receptionist that answers calls, books appointments, and grows your local business 24/7.
              </p>
              <div className="flex items-center gap-4 text-muted-foreground">
                {/* Social placeholders */}
                <a href="#" className="hover:text-primary transition-colors" aria-label="Twitter"><div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">𝕏</div></a>
                <a href="#" className="hover:text-primary transition-colors" aria-label="LinkedIn"><div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">in</div></a>
                <a href="#" className="hover:text-primary transition-colors" aria-label="Facebook"><div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">f</div></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a></li>
                <li><Link href="/book-demo" className="hover:text-primary transition-colors">Book Demo</Link></li>
                <li><a href="#" className="hover:text-primary transition-colors">Integrations</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Industries</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Law Firms</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Medical & Dental</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Home Services</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Salons & Spas</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <div>&copy; {new Date().getFullYear()} AnSara Technologies Inc. All rights reserved.</div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" /> Always open.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}