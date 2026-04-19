import React, { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, ChevronLeft, Calculator, TrendingDown } from "lucide-react";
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

export default function ContactSales() {
  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    businessType: "",
    phone: "",
    email: "",
    website: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const [callsPerMonth, setCallsPerMonth] = useState(150);
  const [avgCallLength, setAvgCallLength] = useState(3);
  const [showSavings, setShowSavings] = useState(false);
  const LIVE_RATE_PER_MIN = 2.0;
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

  return (
    <div className="min-h-screen bg-muted/30 font-sans">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <Link href="/">
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            <ChevronLeft className="w-4 h-4 mr-1" /> Back to site
          </Button>
        </Link>
      </div>

      <div className="container mx-auto px-4 md:px-6 pb-20">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
              Contact Sales
            </div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
              Talk to our team
            </h1>
            <p className="text-lg text-muted-foreground">
              Tell us about your business and we'll reach out within one business day with a custom quote.
            </p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl border border-border/60 shadow-sm p-10 flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold mb-3">Thanks — we got it!</h2>
              <p className="text-muted-foreground mb-8 max-w-sm">
                We'll reach out to <strong>{formData.email || formData.phone}</strong> within one business day to set up your custom demo.
              </p>
              <Link href="/">
                <Button variant="outline" className="rounded-xl">← Back to Homepage</Button>
              </Link>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-2xl border border-border/60 shadow-sm p-6 md:p-10"
            >
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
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
                  />
                </div>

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
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="businessType" className="text-sm font-medium">
                    Business Type <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={formData.businessType}
                    onValueChange={(val) => setFormData((f) => ({ ...f, businessType: val }))}
                    required
                  >
                    <SelectTrigger id="businessType" className="h-11 rounded-xl">
                      <SelectValue placeholder="Select your industry" />
                    </SelectTrigger>
                    <SelectContent>
                      {INDUSTRIES.map((industry) => (
                        <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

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
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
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
                    />
                  </div>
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
                    />
                  </div>
                </div>

                <div className="pt-4 mt-2 border-t border-slate-100">
                  <h3 className="text-lg md:text-xl font-bold mb-1 leading-tight text-center">
                    What's Your Answering Service Really Costing You?
                  </h3>
                  <p className="text-muted-foreground mb-4 text-sm text-center">
                    Most businesses don't realize how much they spend on missed calls or live answering.
                  </p>
                  <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="callsPerMonth" className="text-sm font-semibold">Calls per month</Label>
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
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="avgCallLength" className="text-sm font-semibold">Avg call length (min)</Label>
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
                        />
                      </div>
                    </div>
                    <Button
                      type="button"
                      onClick={() => setShowSavings(true)}
                      className="w-full h-12 rounded-xl bg-[hsl(220_85%_60%)] hover:bg-[hsl(220_85%_55%)] text-white text-base font-semibold mt-4"
                    >
                      <Calculator className="w-4 h-4 mr-2" />
                      See What You'd Save
                    </Button>
                    {showSavings && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-4 grid grid-cols-2 gap-3"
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
                              Submit the form above to get a custom quote for your business.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                    <p className="text-[11px] text-muted-foreground mt-3 leading-relaxed">
                      Based on industry-standard live answering rates (~$2.00/min). Actual costs vary by provider.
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
                >
                  {submitMutation.isPending ? "Submitting..." : (
                    <>Contact Sales <ArrowRight className="ml-2 w-4 h-4" /></>
                  )}
                </Button>

                <p className="text-center text-xs text-muted-foreground">
                  No commitment. We'll reach out within 1 business day.
                </p>
              </form>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
