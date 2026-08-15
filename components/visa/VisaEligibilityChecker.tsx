"use client";

import { useState } from "react";
import { wa } from "@/lib/site";
import { submitInquiryAction } from "@/app/actions";
import { CheckCircleIcon, SparklesIcon, ShieldCheckIcon, DocumentTextIcon, WhatsAppIcon } from "@/components/Icons";

type Step = 1 | 2 | 3 | 4;

type VisaResult = {
  title: string;
  badge: string;
  badgeColor: string;
  description: string;
  duration: string;
  processingTime: string;
  validity: string;
  requirements: string[];
};

export default function VisaEligibilityChecker() {
  const [step, setStep] = useState<Step>(1);
  const [nationality, setNationality] = useState<string>("pakistan");
  const [residenceStatus, setResidenceStatus] = useState<string>("pakistan_resident");
  const [purpose, setPurpose] = useState<string>("umrah");
  const [travelersCount, setTravelersCount] = useState<number>(1);
  const [applicantName, setApplicantName] = useState<string>("");
  const [applicantPhone, setApplicantPhone] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const calculateEligibility = (): VisaResult => {
    if (residenceStatus === "gcc_resident") {
      return {
        title: "Saudi GCC Resident Instant eVisa",
        badge: "Eligible for eVisa",
        badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
        description: "As a GCC Resident (UAE, Qatar, Bahrain, Kuwait, Oman), you qualify for the Saudi Instant eVisa with 1-Year multiple entry privilege.",
        duration: "90 Days Stay per Visit",
        processingTime: "24 – 48 Hours",
        validity: "1 Year Multiple Entry",
        requirements: [
          "Original Passport (Valid at least 6 months)",
          "Valid GCC Iqama / Residence Permit (Min 3 months validity)",
          "Passport-size Photo (White background)",
          "Travel Insurance (Included in processing)",
        ],
      };
    }

    if (residenceStatus === "us_uk_schengen_holder") {
      return {
        title: "Saudi eVisa / Visa on Arrival",
        badge: "Instant eVisa Eligible",
        badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
        description: "Holding a valid US, UK, or Schengen Tourist/Business Visa qualifies you for instant Saudi eVisa or Visa on Arrival at Saudi international airports.",
        duration: "90 Days Stay per Visit",
        processingTime: "Instant / 24 Hours",
        validity: "1 Year Multiple Entry",
        requirements: [
          "Original Passport (Valid min 6 months)",
          "Valid US, UK, or Schengen Visa (Must be used at least once)",
          "Credit/Debit Card for Saudi Airport fee / eVisa portal",
          "Confirmed return flight ticket",
        ],
      };
    }

    if (nationality === "overseas_passport") {
      return {
        title: "Saudi Tourist eVisa (Eligible Passports)",
        badge: "Fast Track eVisa",
        badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
        description: "Eligible international passports (EU, USA, UK, Canada, Australia, Malaysia, etc.) can apply for 1-Year Multiple Entry Tourist & Umrah eVisa.",
        duration: "90 Days Stay",
        processingTime: "12 – 24 Hours",
        validity: "1 Year Multiple Entry",
        requirements: [
          "Valid International Passport",
          "Digital Photo (White background)",
          "Travel & Health Insurance",
        ],
      };
    }

    // Standard Pakistani Passport
    return {
      title: "Standard Saudi Umrah & Tourist Visa",
      badge: "Full Agency Processing",
      badgeColor: "bg-gold-500/20 text-gold-300 border-gold-500/30",
      description: "Buraq e Taiba processes official electronic Umrah & Tourist visas for Pakistani passport holders with quick approval and 100% verification.",
      duration: "90 Days Stay",
      processingTime: "3 – 5 Working Days",
      validity: "90 Days Single / Multiple Entry",
      requirements: [
        "Original Passport (Valid min 6 months)",
        "CNIC / B-Form Copy",
        "Passport size photo with Blue/White background",
        "Biometric Enrollment (Tasheer / Saudi Visa app)",
        "Vaccination certificate (if applicable)",
      ],
    };
  };

  const result = calculateEligibility();

  const handleFinishAndSubmit = async () => {
    setIsSubmitting(true);
    const detailsText = `Visa Query: ${result.title} | Passport: ${nationality} | Status: ${residenceStatus} | Purpose: ${purpose} | Travelers: ${travelersCount}`;
    
    if (applicantName && applicantPhone) {
      await submitInquiryAction({
        name: applicantName,
        phone: applicantPhone,
        type: "visa_eligibility",
        details: detailsText,
      });
      setSubmitted(true);
    }

    // Construct custom WhatsApp message
    const msg = `Hi Buraq e Taiba, I checked my Saudi Visa Eligibility on your website!\n\n📋 *Details:*\n• *Name:* ${applicantName || "Visitor"}\n• *Phone:* ${applicantPhone || "N/A"}\n• *Visa Type:* ${result.title}\n• *Passport:* ${nationality === "pakistan" ? "Pakistani Passport" : "Overseas Passport"}\n• *Status:* ${residenceStatus}\n• *Travelers:* ${travelersCount} Person(s)\n\nPlease guide me on prices and exact document submission.`;

    window.open(wa(msg), "_blank");
    setIsSubmitting(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto glass-dark rounded-3xl p-6 sm:p-10 border border-gold-500/20 shadow-2xl relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-royal-600/20 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs sm:text-sm font-semibold mb-3">
          <SparklesIcon className="w-4 h-4 text-gold-400" />
          <span>Interactive Visa Assistant</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-bold font-display text-white mb-2">
          Saudi Visa Eligibility Checker
        </h2>
        <p className="text-sm sm:text-base text-slate-300">
          Answer 3 quick questions to instantly discover your Saudi Visa options, document requirements, and approval timeline.
        </p>
      </div>

      {/* Step Progress Bar */}
      <div className="flex items-center justify-center gap-2 sm:gap-4 mb-8">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="flex items-center gap-2 sm:gap-4">
            <div
              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm transition-all duration-300 ${
                step === s
                  ? "bg-gold-500 text-navy-950 shadow-glow"
                  : step > s
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                  : "bg-navy-800 text-slate-400 border border-navy-700"
              }`}
            >
              {step > s ? "✓" : s}
            </div>
            {s < 4 && (
              <div
                className={`w-8 sm:w-16 h-1 rounded-full transition-all duration-300 ${
                  step > s ? "bg-emerald-500/60" : "bg-navy-800"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* STEP 1: Nationality */}
      {step === 1 && (
        <div className="space-y-6 animate-fadeIn">
          <h3 className="text-lg font-semibold text-white text-center">
            Step 1: Select your Passport Nationality
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setNationality("pakistan")}
              className={`p-5 rounded-2xl border text-left transition-all duration-200 flex items-start gap-4 ${
                nationality === "pakistan"
                  ? "bg-navy-800/90 border-gold-500 shadow-gold"
                  : "bg-navy-900/50 border-navy-700 hover:border-navy-500"
              }`}
            >
              <div className="text-3xl">🇵🇰</div>
              <div>
                <div className="font-bold text-white text-base">Pakistani Passport</div>
                <div className="text-xs text-slate-300 mt-1">
                  Issued by Govt of Pakistan (Standard / Official)
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setNationality("overseas_passport")}
              className={`p-5 rounded-2xl border text-left transition-all duration-200 flex items-start gap-4 ${
                nationality === "overseas_passport"
                  ? "bg-navy-800/90 border-gold-500 shadow-gold"
                  : "bg-navy-900/50 border-navy-700 hover:border-navy-500"
              }`}
            >
              <div className="text-3xl">🌍</div>
              <div>
                <div className="font-bold text-white text-base">International / Overseas Passport</div>
                <div className="text-xs text-slate-300 mt-1">
                  US, UK, EU, Canada, Gulf, or foreign nationality
                </div>
              </div>
            </button>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="btn btn-gold px-8 py-3 rounded-xl font-bold"
            >
              Next Step →
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Residence & Active Visas */}
      {step === 2 && (
        <div className="space-y-6 animate-fadeIn">
          <h3 className="text-lg font-semibold text-white text-center">
            Step 2: What is your current residence status or valid visas?
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => setResidenceStatus("pakistan_resident")}
              className={`p-4 rounded-2xl border text-left transition-all ${
                residenceStatus === "pakistan_resident"
                  ? "bg-navy-800/90 border-gold-500 shadow-gold"
                  : "bg-navy-900/50 border-navy-700 hover:border-navy-500"
              }`}
            >
              <div className="font-bold text-white mb-1">Resident in Pakistan</div>
              <div className="text-xs text-slate-300">Living in Karachi, Lahore, Islamabad or any city in Pakistan</div>
            </button>

            <button
              type="button"
              onClick={() => setResidenceStatus("gcc_resident")}
              className={`p-4 rounded-2xl border text-left transition-all ${
                residenceStatus === "gcc_resident"
                  ? "bg-navy-800/90 border-gold-500 shadow-gold"
                  : "bg-navy-900/50 border-navy-700 hover:border-navy-500"
              }`}
            >
              <div className="font-bold text-white mb-1">GCC Iqama Resident</div>
              <div className="text-xs text-slate-300">Valid Iqama holder in UAE, Qatar, Kuwait, Bahrain, or Oman</div>
            </button>

            <button
              type="button"
              onClick={() => setResidenceStatus("us_uk_schengen_holder")}
              className={`p-4 rounded-2xl border text-left transition-all ${
                residenceStatus === "us_uk_schengen_holder"
                  ? "bg-navy-800/90 border-gold-500 shadow-gold"
                  : "bg-navy-900/50 border-navy-700 hover:border-navy-500"
              }`}
            >
              <div className="font-bold text-white mb-1">US / UK / Schengen Visa</div>
              <div className="text-xs text-slate-300">Have an active valid US, UK, or European Schengen visa</div>
            </button>
          </div>

          <div className="flex justify-between pt-4">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="btn btn-ghost text-slate-300 hover:text-white"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="btn btn-gold px-8 py-3 rounded-xl font-bold"
            >
              Next Step →
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Travel Purpose & Details */}
      {step === 3 && (
        <div className="space-y-6 animate-fadeIn">
          <h3 className="text-lg font-semibold text-white text-center">
            Step 3: Purpose of Visit & Traveler Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Purpose of Visit</label>
              <select
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="w-full bg-navy-900 border border-navy-700 rounded-xl p-3 text-white focus:border-gold-500 focus:outline-none"
              >
                <option value="umrah">Umrah & Religious Pilgrimage</option>
                <option value="tourism">Tourism & Sightseeing</option>
                <option value="family_business">Family / Business Visit</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Number of Travelers</label>
              <input
                type="number"
                min={1}
                max={20}
                value={travelersCount}
                onChange={(e) => setTravelersCount(Number(e.target.value))}
                className="w-full bg-navy-900 border border-navy-700 rounded-xl p-3 text-white focus:border-gold-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="border-t border-navy-800 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Your Full Name (Optional)</label>
              <input
                type="text"
                placeholder="e.g. Muhammad Ali"
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                className="w-full bg-navy-900 border border-navy-700 rounded-xl p-3 text-white focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">WhatsApp Phone Number</label>
              <input
                type="tel"
                placeholder="e.g. 0331 1234567"
                value={applicantPhone}
                onChange={(e) => setApplicantPhone(e.target.value)}
                className="w-full bg-navy-900 border border-navy-700 rounded-xl p-3 text-white focus:border-gold-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="btn btn-ghost text-slate-300 hover:text-white"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={() => setStep(4)}
              className="btn btn-gold px-8 py-3 rounded-xl font-bold"
            >
              See Instant Result 🎉
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Results & Action */}
      {step === 4 && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-navy-900/90 border border-navy-700 rounded-2xl p-6 sm:p-8 relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-bold border ${result.badgeColor}`}>
                {result.badge}
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <ShieldCheckIcon className="w-4 h-4 text-emerald-400" /> Guaranteed Processing
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">{result.title}</h3>
            <p className="text-sm text-slate-300 mb-6">{result.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-navy-950/60 p-3.5 rounded-xl border border-navy-800">
                <div className="text-xs text-slate-400">Processing Time</div>
                <div className="font-bold text-gold-300 text-sm">{result.processingTime}</div>
              </div>
              <div className="bg-navy-950/60 p-3.5 rounded-xl border border-navy-800">
                <div className="text-xs text-slate-400">Allowed Stay</div>
                <div className="font-bold text-gold-300 text-sm">{result.duration}</div>
              </div>
              <div className="bg-navy-950/60 p-3.5 rounded-xl border border-navy-800">
                <div className="text-xs text-slate-400">Visa Validity</div>
                <div className="font-bold text-gold-300 text-sm">{result.validity}</div>
              </div>
            </div>

            <div className="space-y-2 mb-6">
              <div className="text-sm font-semibold text-white flex items-center gap-2">
                <DocumentTextIcon className="w-4 h-4 text-gold-400" />
                Required Documents Checklist:
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                {result.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-center gap-2 bg-navy-950/40 p-2 rounded-lg">
                    <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {submitted && (
              <div className="mb-4 p-3 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs rounded-xl">
                ✓ Your inquiry has been saved into our system. Our team will contact you shortly!
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button
                type="button"
                onClick={handleFinishAndSubmit}
                disabled={isSubmitting}
                className="btn btn-wa w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg"
              >
                <WhatsAppIcon className="w-5 h-5 fill-current" />
                <span>Apply & Get Quote on WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={() => setStep(1)}
                className="btn btn-ghost text-xs text-slate-400 hover:text-white"
              >
                Check another profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
