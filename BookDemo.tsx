import React, { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  Calendar,
  Star,
  ChevronLeft,
  Calculator,
  TrendingDown,
  MessageSquare,
  Bell,
  PhoneForwarded,
  HelpCircle,
  Clock,
  Zap,
  Languages,
  Mic,
  Sparkles,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSubmitDemoRequest } from "@workspace/api-client-react";

const INDUSTRIES = [
  "Law Firm",
  "Barbershop",
  "HVAC & Plumbing",
  "Salon & Spa",
  "Real Estate",
  "Dental Office",
  "Home Services",
  "Restaurant",
  "Other",
];

const TESTIMONIALS = [
  {
    quote:
      "We used to miss 30% of our calls. AnSara handles every single one — even at midnight. It paid for itself in the first week.",
    name: "Marcus T.",
    business: "Elite Barbershop, Westfield, NJ",
    stars: 5,
  },
  {
    quote:
      "My law office used to lose potential clients who called after hours. AnSara qualifies them and books consultations while I sleep.",
    name: "Sandra L.",
    business: "Lawson & Associates, Princeton, NJ",
    stars: 5,
  },
  {
    quote:
      "Our HVAC company books 40% more service calls since we started with AnSara. The AI handles everything exactly like a real dispatcher.",
    name: "Carlos R.",
    business: "ProTemp HVAC, Hillsborough, NJ",
    stars: 5,
  },
];

const BENEFITS = [
  { icon: Sparkles, text: "Sounds 100% human — Customers can't tell the difference" },
  { icon: Calendar, text: "Books appointments 24/7, 365 — Never miss a booking" },
  { icon: PhoneForwarded, text: "Live call transfers in seconds" },
  { icon: Bell, text: "Text reminders before every appointment to cut down on no-shows" },
  { icon: Languages, text: "Speaks your customers' language" },
  { icon: Mic, text: "Multiple voices — Men, women, and accents to match your brand" },
  { icon: Users, text: "Works alongside your team — Not instead of them" },
  { icon: CheckCircle2, text: "Custom AI trained specifically for your business" },
];

export default function BookDemo() {
  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    businessType: "",
    phone: "",
    email: "",
    website: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [testimonialIdx] = useState(() => Math.floor(Math.random() * TESTIMONIALS.length));

  // Savings calculator
  const [callsPerMonth, setCallsPerMonth] = useState(150);
  const [avgCallLength, setAvgCallLength] = useState(3);
  const [showSavings, setShowSavings] = useState(false);

  const LIVE_RATE_PER_MIN = 2.0; // industry-standard live answering rate
  const currentCost = Math.round(callsPerMonth * avgCallLength * LIVE_RATE_PER_MIN);
  const yearlyCost = currentCost * 12;

  const submitMutation = useSubmitDemoRequest({
    mutation: { onSuccess: () => setSubmitted(true) },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.businessName || !formData.businessType || !formData.phone) return;
    submitMutation.mutate({ data: formData });
  };

  const t = TESTIMONIALS[testimonialIdx];

  return (
    <div className="min-h-screen flex flex-col md:flex-row font-sans">
      {/* LEFT PANEL — dark brand */}
      <div className="relative md:w-[45%] bg-primary flex flex-col justify-between p-8 md:p-12 overflow-hidden">
        {/* Background texture */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(258_80%_55%),_transparent_60%)] opacity-60 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_hsl(18_90%_40%),_transparent_60%)] opacity-30 pointer-events-none" />

        {/* Logo + back */}
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm mb-8 w-fit">
            <ChevronLeft className="w-4 h-4" />
            Back to site
          </Link>
          <img src="/ansara-logo.png" alt="AnSara" className="h-10 w-auto object-contain brightness-0 invert mb-10" />

          <h1 className="text-3xl md:text-4xl font-bold text-white leading-snug mb-4">
            Your AI receptionist.<br />
            <span className="text-accent">Always on. Always perfect.</span>
          </h1>
          <p className="text-white/70 text-lg mb-10 leading-relaxed">
            Book a free personalized demo and see exactly how AnSara handles
            calls for your type of business — no commitment, no credit card.
          </p>

          <ul className="space-y-4 mb-10">
            {BENEFITS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-white/90">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-accent" />
                </div>
                <span className="text-sm">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Testimonial */}
        <div className="relative z-10 bg-white/10 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
          <div className="flex gap-0.5 mb-3">
            {Array.from({ length: t.stars }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-accent text-accent" />
            ))}
          </div>
          <p className="text-white/90 text-sm leading-relaxed mb-4">"{t.quote}"</p>
          <div>
            <p className="text-white font-semibold text-sm">{t.name}</p>
            <p className="text-white/60 text-xs">{t.business}</p>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL — Calendly scheduler */}
      <div className="md:w-[55%] bg-white flex flex-col p-6 md:p-10 lg:p-12">
        <div className="max-w-2xl mx-auto w-full mb-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Pick a time that works</h2>
          <p className="text-muted-foreground text-sm">
            Grab a 15-minute slot below — no forms, no friction.
          </p>
        </div>
        <div className="flex-1 min-h-[680px] rounded-2xl overflow-hidden border border-border/60 shadow-sm bg-white">
          <iframe
            src="https://calendly.com/julian-getansara/new-meeting-1?hide_gdpr_banner=1&primary_color=4f46e5"
            title="Book a 15-minute demo"
            className="w-full h-full"
            style={{ minHeight: 680, border: 0 }}
            loading="lazy"
          />
        </div>
        <div className="hidden">
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center text-center max-w-md mx-auto"
          >
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold mb-3">You're on the list!</h2>
            <p className="text-muted-foreground mb-8">
              We'll reach out to <strong>{formData.email || formData.phone}</strong> within one
              business day to schedule your personalized demo.
            </p>
            <Link href="/">
              <Button variant="outline" className="rounded-xl">
                ← Back to Homepage
              </Button>
            </Link>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-md mx-auto w-full"
          >
            <div className="mb-8 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">Book Your Free Demo</h2>
              <p className="text-muted-foreground">
                Takes 30 seconds to fill out. We'll do the rest.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="name" className="text-sm font-medium">
                  Your Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  placeholder="Jane Smith"
                  value={formData.name}
                  onChange={(e) => setFormData((f) => ({ ...f, name: e.target.value }))}
                  required
                  className="h-11 rounded-xl"
                  data-testid="input-name"
                />
              </div>

              {/* Business Name */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="businessName" className="text-sm font-medium">
                  Business Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="businessName"
                  placeholder="Acme HVAC Services"
                  value={formData.businessName}
                  onChange={(e) => setFormData((f) => ({ ...f, businessName: e.target.value }))}
                  required
                  className="h-11 rounded-xl"
                  data-testid="input-business-name"
                />
              </div>

              {/* Business Type */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="businessType" className="text-sm font-medium">
                  Business Type <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={formData.businessType}
                  onValueChange={(val) => setFormData((f) => ({ ...f, businessType: val }))}
                  required
                >
                  <SelectTrigger id="businessType" className="h-11 rounded-xl" data-testid="select-business-type">
                    <SelectValue placeholder="Select your industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {INDUSTRIES.map((industry) => (
                      <SelectItem key={industry} value={industry}>
                        {industry}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Website */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="website" className="text-sm font-medium">
                  Website <span className="text-muted-foreground text-xs font-normal">(optional)</span>
                </Label>
                <Input
                  id="website"
                  placeholder="www.mybusiness.com"
                  value={formData.website}
                  onChange={(e) => setFormData((f) => ({ ...f, website: e.target.value }))}
                  className="h-11 rounded-xl"
                  data-testid="input-website"
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="phone" className="text-sm font-medium">
                  Phone Number <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="(555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData((f) => ({ ...f, phone: e.target.value }))}
                  required
                  className="h-11 rounded-xl"
                  data-testid="input-phone"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email <span className="text-muted-foreground text-xs font-normal">(optional)</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="jane@mybusiness.com"
                  value={formData.email}
                  onChange={(e) => setFormData((f) => ({ ...f, email: e.target.value }))}
                  className="h-11 rounded-xl"
                  data-testid="input-email"
                />
              </div>

              {/* Savings Calculator */}
              <div className="pt-4 mt-2 border-t border-slate-100">
                <h3 className="text-lg md:text-xl font-bold mb-1 leading-tight text-center">
                  What's Your Answering Service Really Costing You?
                </h3>
                <p className="text-muted-foreground mb-4 text-sm text-center">
                  Most businesses don't realize how much they spend on missed calls or live answering.
                </p>

                <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="callsPerMonth" className="text-sm font-semibold">
                        Calls per month
                      </Label>
                      <Input
                        id="callsPerMonth"
                        type="number"
                        min={1}
                        value={callsPerMonth}
                        onChange={(e) => {
                          setCallsPerMonth(Math.max(0, Number(e.target.value) || 0));
                          setShowSavings(false);
                        }}
                        className="h-11 rounded-xl bg-white"
                        data-testid="input-calls-per-month"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="avgCallLength" className="text-sm font-semibold">
                        Average call length (minutes)
                      </Label>
                      <Input
                        id="avgCallLength"
                        type="number"
                        min={1}
                        value={avgCallLength}
                        onChange={(e) => {
                          setAvgCallLength(Math.max(0, Number(e.target.value) || 0));
                          setShowSavings(false);
                        }}
                        className="h-11 rounded-xl bg-white"
                        data-testid="input-avg-call-length"
                      />
                    </div>
                    <Button
                      type="button"
                      onClick={() => setShowSavings(true)}
                      className="w-full h-12 rounded-xl bg-[hsl(220_85%_60%)] hover:bg-[hsl(220_85%_55%)] text-white text-base font-semibold mt-1"
                      data-testid="button-see-savings"
                    >
                      <Calculator className="w-4 h-4 mr-2" />
                      See What You'd Save
                    </Button>

                    {showSavings && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-2 grid grid-cols-2 gap-3"
                        data-testid="savings-results"
                      >
                        <div className="rounded-xl bg-white border border-slate-200 p-4">
                          <p className="text-xs text-muted-foreground mb-1">You're spending now</p>
                          <p className="text-xl font-bold text-slate-900">
                            ${currentCost.toLocaleString()}
                            <span className="text-xs font-normal text-muted-foreground">/mo</span>
                          </p>
                        </div>
                        <div className="rounded-xl bg-white border border-slate-200 p-4">
                          <p className="text-xs text-muted-foreground mb-1">That's per year</p>
                          <p className="text-xl font-bold text-slate-900">
                            ${yearlyCost.toLocaleString()}
                            <span className="text-xs font-normal text-muted-foreground">/yr</span>
                          </p>
                        </div>
                        <div className="col-span-2 rounded-xl bg-gradient-to-r from-emerald-50 to-emerald-50/40 border border-emerald-200 p-4 flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                            <TrendingDown className="w-5 h-5 text-emerald-600" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-emerald-800 leading-tight">
                              AnSara typically costs a fraction of this.
                            </p>
                            <p className="text-xs text-emerald-700 mt-0.5">
                              Book a free demo below to get a custom quote for your business.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-3 leading-relaxed">
                    Based on industry-standard live answering rates (~$2.00/min). Your actual current cost will vary by provider.
                  </p>
                </div>
              </div>

              {submitMutation.isError && (
                <p className="text-sm text-destructive">Something went wrong. Please try again.</p>
              )}

              <Button
                type="submit"
                size="lg"
                className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white text-base font-semibold mt-1"
                disabled={submitMutation.isPending}
                data-testid="button-submit"
              >
                {submitMutation.isPending ? "Submitting..." : (
                  <>Book My Free Demo <ArrowRight className="ml-2 w-4 h-4" /></>
                )}
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                No commitment required. We'll contact you within 1 business day.
              </p>
            </form>
          </motion.div>
        )}
        </div>
      </div>
    </div>
  );
}
