"use client";

import { useState } from "react";
import { wa } from "@/lib/site";
import { submitInquiryAction } from "@/app/actions";
import {
  CheckCircleIcon,
  SparklesIcon,
  ShieldCheckIcon,
  DocumentTextIcon,
  WhatsAppIcon,
  GlobeIcon,
  PassportIcon,
  UsersIcon,
  ClockIcon,
  ArrowRight,
  PhoneIcon,
  CheckIcon,
} from "@/components/Icons";

type Step = 1 | 2 | 3 | 4;

type Destination = "saudi" | "uae" | "uk" | "schengen" | "turkey" | "malaysia";

type VisaResult = {
  title: string;
  badge: string;
  badgeColor: string;
  description: string;
  duration: string;
  processingTime: string;
  validity: string;
  approvalRate: string;
  requirements: string[];
};

export default function VisaEligibilityChecker() {
  const [step, setStep] = useState<Step>(1);
  const [destination, setDestination] = useState<Destination>("saudi");
  const [nationality, setNationality] = useState<string>("pakistan");
  const [residenceStatus, setResidenceStatus] = useState<string>("pakistan_resident");
  const [purpose, setPurpose] = useState<string>("umrah");
  const [travelersCount, setTravelersCount] = useState<number>(1);
  const [applicantName, setApplicantName] = useState<string>("");
  const [applicantPhone, setApplicantPhone] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const calculateEligibility = (): VisaResult => {
    // Saudi Arabia
    if (destination === "saudi") {
      if (residenceStatus === "gcc_resident") {
        return {
          title: "Saudi GCC Resident Instant eVisa",
          badge: "Instant eVisa Eligible ⚡",
          badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
          description:
            "As a valid GCC Resident (UAE, Qatar, Bahrain, Kuwait, Oman), you qualify for the official Saudi Instant eVisa with 1-Year multiple entry privilege.",
          duration: "90 Days per Visit",
          processingTime: "24 – 48 Hours",
          validity: "1 Year Multiple Entry",
          approvalRate: "99.9% Fast-Track",
          requirements: [
            "Original Passport (Valid min 6 months)",
            "Valid GCC Iqama / Residence Permit (Min 3 months validity)",
            "Passport-size Photo (White background)",
            "Travel Insurance (Included in processing)",
          ],
        };
      }

      if (residenceStatus === "us_uk_schengen_holder") {
        return {
          title: "Saudi eVisa / Visa on Arrival",
          badge: "Express eVisa Eligible 🚀",
          badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/40",
          description:
            "Holding an active valid US, UK, or Schengen Tourist/Business Visa qualifies you for instant Saudi eVisa or Visa on Arrival at all major Saudi international airports.",
          duration: "90 Days per Visit",
          processingTime: "Instant / 24 Hours",
          validity: "1 Year Multiple Entry",
          approvalRate: "99.8% Guaranteed",
          requirements: [
            "Original Passport (Valid min 6 months)",
            "Valid US, UK, or Schengen Visa (Must be used at least once)",
            "Credit/Debit Card for airport fee / portal",
            "Confirmed return flight ticket",
          ],
        };
      }

      if (nationality === "overseas_passport") {
        return {
          title: "Saudi Tourist & Umrah eVisa (Foreign Passports)",
          badge: "Direct eVisa Eligible 🌍",
          badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/40",
          description:
            "International passports (USA, UK, EU, Canada, Australia, Malaysia, etc.) can apply online for 1-Year Multiple Entry Tourist & Umrah eVisa.",
          duration: "90 Days Stay",
          processingTime: "12 – 24 Hours",
          validity: "1 Year Multiple Entry",
          approvalRate: "99.9% Instant Approval",
          requirements: [
            "Valid International Passport",
            "Digital Photo (White background)",
            "Travel & Health Insurance",
          ],
        };
      }

      return {
        title: "Standard Saudi Umrah & Electronic Tourist Visa",
        badge: "Official Agency Processing 🛡️",
        badgeColor: "bg-gold-500/20 text-gold-300 border-gold-500/40",
        description:
          "Buraq e Taiba processes official electronic Umrah & Tourist visas for Pakistani passport holders with quick approval, Tasheer assistance & 100% verification.",
        duration: "90 Days Stay",
        processingTime: "3 – 5 Working Days",
        validity: "90 Days Single / Multiple",
        approvalRate: "100% Official Guarantee",
        requirements: [
          "Original Passport (Valid min 6 months)",
          "CNIC / B-Form Copy",
          "Passport size photo (White/Blue background)",
          "Biometric Enrollment (Tasheer / Saudi Visa app)",
          "Vaccination certificate (if applicable)",
        ],
      };
    }

    // UAE / Dubai
    if (destination === "uae") {
      return {
        title: "UAE (Dubai) Tourist & Visit eVisa",
        badge: "Guaranteed Express Processing 🇦🇪",
        badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
        description:
          "30-day & 90-day Dubai electronic tourist visas processed with minimal paperwork and high approval rate for Pakistani families & solo travelers.",
        duration: "30 or 90 Days Stay",
        processingTime: "2 – 4 Working Days",
        validity: "60 Days to Enter UAE",
        approvalRate: "99.5% Success Rate",
        requirements: [
          "Passport First 2 Pages Scan",
          "Passport Size Digital Photo (White BG)",
          "CNIC Copy",
          "Family Relationship Proof (for family visas)",
        ],
      };
    }

    // United Kingdom
    if (destination === "uk") {
      return {
        title: "UK Standard Visitor Visa Assistance",
        badge: "Expert Documentation File 🇬🇧",
        badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/40",
        description:
          "Complete professional end-to-end guidance for UK Standard Visitor Visa including financial file structuring, appointment booking, cover letter & document checklist.",
        duration: "Up to 6 Months Stay",
        processingTime: "3 – 6 Weeks",
        validity: "6 Months Multiple Entry",
        approvalRate: "High Approval File Prep",
        requirements: [
          "6-Month Bank Statement with solid balance",
          "Proof of Income / Business registration / Salary slips",
          "Property / Asset documents (if available)",
          "Cover Letter & Detailed Travel Itinerary",
          "Biometrics appointment at VFS Global",
        ],
      };
    }

    // Schengen Europe
    if (destination === "schengen") {
      return {
        title: "Schengen Tourist & Business Visa Assistance",
        badge: "Complete File Structuring 🇪🇺",
        badgeColor: "bg-indigo-500/20 text-indigo-300 border-indigo-500/40",
        description:
          "Professional visa filing for France, Germany, Italy, Spain, Netherlands & 29 European Schengen nations with flight/hotel reservations & travel insurance.",
        duration: "15 to 90 Days Stay",
        processingTime: "2 – 4 Weeks",
        validity: "As per Embassy Grant",
        approvalRate: "Professional Assessment",
        requirements: [
          "6-Month Bank Statement & NTN / Tax Returns",
          "Employment letter / Business registration documents",
          "Verified Flight Reservation & Hotel Booking",
          "Schengen Approved Travel Insurance ($30,000 cover)",
          "VFS / BLS Biometrics appointment",
        ],
      };
    }

    // Türkiye
    if (destination === "turkey") {
      return {
        title: "Türkiye Tourist eVisa & Sticker Visa",
        badge: "Fast Track Assistance 🇹🇷",
        badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/40",
        description:
          "Instant Turkish eVisa for valid US/UK/Schengen visa holders, or complete sticker visa file preparation for embassy submission.",
        duration: "30 Days Stay",
        processingTime: "Instant (eVisa) / 7-10 Days (Sticker)",
        validity: "180 Days / Single Entry",
        approvalRate: "99.7% Fast Approval",
        requirements: [
          "Passport Scan (Min 6 months validity)",
          "Valid US/UK/Schengen Visa (for instant eVisa)",
          "Bank Statement & FRC (for sticker visa)",
          "Travel Insurance & Hotel Voucher",
        ],
      };
    }

    // Malaysia
    return {
      title: "Malaysia Electronic Tourist eVisa",
      badge: "Quick Approval 🇲🇾",
      badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/40",
      description:
        "Official Malaysia eVISA processing for tourists and families with quick turnaround directly from Karachi.",
      duration: "30 Days Stay",
      processingTime: "3 – 5 Working Days",
      validity: "3 Months Single Entry",
      approvalRate: "99.8% Approval Rate",
      requirements: [
        "Passport Scan (Valid 6 months)",
        "Passport Photo with White BG (35mm x 50mm)",
        "Return Flight Ticket & Hotel Confirmation",
        "Bank Statement (Last 3 months)",
      ],
    };
  };

  const result = calculateEligibility();

  const handleFinishAndSubmit = async () => {
    setIsSubmitting(true);
    const detailsText = `Visa Query: ${result.title} | Destination: ${destination.toUpperCase()} | Passport: ${nationality} | Status: ${residenceStatus} | Purpose: ${purpose} | Travelers: ${travelersCount}`;

    if (applicantName || applicantPhone) {
      await submitInquiryAction({
        name: applicantName || "Website Visitor",
        phone: applicantPhone || "N/A",
        type: "visa_eligibility",
        details: detailsText,
      });
      setSubmitted(true);
    }

    // Construct custom WhatsApp message
    const destName =
      destination === "saudi"
        ? "Saudi Arabia 🇸🇦"
        : destination === "uae"
        ? "UAE / Dubai 🇦🇪"
        : destination === "uk"
        ? "United Kingdom 🇬🇧"
        : destination === "schengen"
        ? "Schengen Europe 🇪🇺"
        : destination === "turkey"
        ? "Türkiye 🇹🇷"
        : "Malaysia 🇲🇾";

    const msg = `Hi Buraq e Taiba, I checked my Visa Eligibility on your website!\n\n📋 *Inquiry Details:*\n• *Target Country:* ${destName}\n• *Selected Option:* ${result.title}\n• *Passport:* ${
      nationality === "pakistan" ? "Pakistani Passport" : "Overseas Passport"
    }\n• *Residence Status:* ${
      residenceStatus === "gcc_resident"
        ? "GCC Iqama Holder"
        : residenceStatus === "us_uk_schengen_holder"
        ? "Valid US/UK/Schengen Visa Holder"
        : "Resident in Pakistan"
    }\n• *Purpose:* ${purpose}\n• *Travelers:* ${travelersCount} Person(s)\n• *Name:* ${
      applicantName || "Not provided"
    }\n• *Contact:* ${
      applicantPhone || "Not provided"
    }\n\nPlease share exact visa charges and document submission procedure.`;

    window.open(wa(msg), "_blank");
    setIsSubmitting(false);
  };

  const destinationOptions = [
    { id: "saudi", name: "Saudi Arabia", flag: "🇸🇦", subtitle: "Umrah & Visit" },
    { id: "uae", name: "UAE / Dubai", flag: "🇦🇪", subtitle: "30 & 90 Days Visit" },
    { id: "uk", name: "United Kingdom", flag: "🇬🇧", subtitle: "Standard Visitor" },
    { id: "schengen", name: "Schengen Europe", flag: "🇪🇺", subtitle: "29 EU Countries" },
    { id: "turkey", name: "Türkiye", flag: "🇹🇷", subtitle: "eVisa & Sticker" },
    { id: "malaysia", name: "Malaysia", flag: "🇲🇾", subtitle: "eVISA Tourist" },
  ] as const;

  return (
    <div className="w-full max-w-4xl mx-auto bg-[#070B16] rounded-3xl p-6 sm:p-10 border border-gold-500/40 shadow-2xl relative overflow-hidden text-white">
      {/* Background ambient glows */}
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-gold-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-royal-600/30 rounded-full blur-3xl pointer-events-none" />
      <div className="grid-lines absolute inset-0 opacity-25 pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-8 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/40 text-gold-300 text-xs sm:text-sm font-bold mb-3 shadow-gold">
          <SparklesIcon className="w-4 h-4 text-gold-400 animate-pulse" />
          <span>Interactive Visa Eligibility Assistant</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-white mb-2 tracking-tight">
          Check Your Visa Eligibility Instantly
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Select your target country, passport nationality & status to see required documents, approval timelines, and instant filing options.
        </p>
      </div>

      {/* Step Progress Bar */}
      <div className="relative z-10 mb-10">
        <div className="flex items-center justify-between max-w-xl mx-auto relative">
          {/* Background Connecting Line */}
          <div className="absolute top-1/2 left-4 right-4 -translate-y-1/2 h-1 bg-[#16223B] rounded-full z-0" />
          {/* Active Progress Line */}
          <div
            className="absolute top-1/2 left-4 -translate-y-1/2 h-1 bg-gradient-to-r from-gold-500 via-emerald-400 to-gold-400 rounded-full z-0 transition-all duration-500"
            style={{ width: `${((step - 1) / 3) * 92}%` }}
          />

          {[
            { num: 1, label: "Nationality" },
            { num: 2, label: "Destination" },
            { num: 3, label: "Details" },
            { num: 4, label: "Result" },
          ].map((s) => (
            <div key={s.num} className="flex flex-col items-center relative z-10">
              <button
                type="button"
                onClick={() => s.num < step && setStep(s.num as Step)}
                disabled={s.num > step}
                className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-extrabold text-xs sm:text-sm transition-all duration-300 ${
                  step === s.num
                    ? "bg-gold-500 text-navy-950 shadow-gold scale-110 border-2 border-white ring-4 ring-gold-500/30"
                    : step > s.num
                    ? "bg-emerald-500 text-navy-950 shadow-md font-bold"
                    : "bg-[#0E172C] text-slate-400 border border-[#1C2B4B]"
                }`}
              >
                {step > s.num ? <CheckIcon className="w-5 h-5 stroke-[3]" /> : s.num}
              </button>
              <span
                className={`text-[11px] font-bold mt-1.5 ${
                  step === s.num ? "text-gold-300" : step > s.num ? "text-emerald-400" : "text-slate-400"
                }`}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* --- STEP 1: Passport Nationality & Residence --- */}
      {step === 1 && (
        <div className="space-y-6 relative z-10 animate-fadeIn">
          <div className="text-center">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
              Step 1: Select Your Passport & Residence Status
            </h3>
            <p className="text-xs text-slate-300">Choose the profile that matches your travel document</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => {
                setNationality("pakistan");
                setResidenceStatus("pakistan_resident");
              }}
              className={`p-5 rounded-2xl border text-left transition-all duration-300 flex items-start gap-4 relative overflow-hidden group ${
                nationality === "pakistan" && residenceStatus === "pakistan_resident"
                  ? "bg-[#111C35] border-gold-500 shadow-gold ring-2 ring-gold-500/50"
                  : "bg-[#0E172C] border-[#1C2B4B] hover:border-gold-500/50 hover:bg-[#131F3A]"
              }`}
            >
              <span className="text-4xl shrink-0 p-2 rounded-xl bg-[#070B16] border border-[#1C2B4B] shadow-inner">
                🇵🇰
              </span>
              <div>
                <div className="font-bold text-white text-base group-hover:text-gold-200 transition-colors flex items-center gap-2">
                  <span>Pakistani Passport</span>
                  {nationality === "pakistan" && residenceStatus === "pakistan_resident" && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-gold-500 text-navy-950 font-black">
                      SELECTED
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Resident in Karachi, Lahore, Islamabad or any city in Pakistan. Standard govt passport.
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setNationality("pakistan");
                setResidenceStatus("gcc_resident");
              }}
              className={`p-5 rounded-2xl border text-left transition-all duration-300 flex items-start gap-4 relative overflow-hidden group ${
                residenceStatus === "gcc_resident"
                  ? "bg-[#111C35] border-gold-500 shadow-gold ring-2 ring-gold-500/50"
                  : "bg-[#0E172C] border-[#1C2B4B] hover:border-gold-500/50 hover:bg-[#131F3A]"
              }`}
            >
              <span className="text-4xl shrink-0 p-2 rounded-xl bg-[#070B16] border border-[#1C2B4B] shadow-inner">
                🇸🇦
              </span>
              <div>
                <div className="font-bold text-white text-base group-hover:text-gold-200 transition-colors flex items-center gap-2">
                  <span>GCC Iqama Resident</span>
                  {residenceStatus === "gcc_resident" && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-gold-500 text-navy-950 font-black">
                      SELECTED
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Holding valid Iqama / residence permit in UAE, Qatar, Kuwait, Bahrain, or Oman.
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setNationality("pakistan");
                setResidenceStatus("us_uk_schengen_holder");
              }}
              className={`p-5 rounded-2xl border text-left transition-all duration-300 flex items-start gap-4 relative overflow-hidden group ${
                residenceStatus === "us_uk_schengen_holder"
                  ? "bg-[#111C35] border-gold-500 shadow-gold ring-2 ring-gold-500/50"
                  : "bg-[#0E172C] border-[#1C2B4B] hover:border-gold-500/50 hover:bg-[#131F3A]"
              }`}
            >
              <span className="text-4xl shrink-0 p-2 rounded-xl bg-[#070B16] border border-[#1C2B4B] shadow-inner">
                🇪🇺
              </span>
              <div>
                <div className="font-bold text-white text-base group-hover:text-gold-200 transition-colors flex items-center gap-2">
                  <span>US / UK / Schengen Visa Holder</span>
                  {residenceStatus === "us_uk_schengen_holder" && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-gold-500 text-navy-950 font-black">
                      SELECTED
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Have an active, valid US, UK, or European Schengen Tourist/Business Visa.
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setNationality("overseas_passport");
                setResidenceStatus("international");
              }}
              className={`p-5 rounded-2xl border text-left transition-all duration-300 flex items-start gap-4 relative overflow-hidden group ${
                nationality === "overseas_passport"
                  ? "bg-[#111C35] border-gold-500 shadow-gold ring-2 ring-gold-500/50"
                  : "bg-[#0E172C] border-[#1C2B4B] hover:border-gold-500/50 hover:bg-[#131F3A]"
              }`}
            >
              <span className="text-4xl shrink-0 p-2 rounded-xl bg-[#070B16] border border-[#1C2B4B] shadow-inner">
                🌍
              </span>
              <div>
                <div className="font-bold text-white text-base group-hover:text-gold-200 transition-colors flex items-center gap-2">
                  <span>Overseas / Foreign Passport</span>
                  {nationality === "overseas_passport" && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-gold-500 text-navy-950 font-black">
                      SELECTED
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-300 mt-1 leading-relaxed">
                  US, UK, EU, Canadian, Australian, Gulf, Malaysian, or other international passport.
                </div>
              </div>
            </button>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="btn btn-gold px-8 py-3.5 rounded-xl font-bold flex items-center gap-2 text-sm shadow-gold"
            >
              <span>Next: Target Country</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* --- STEP 2: Target Destination Country --- */}
      {step === 2 && (
        <div className="space-y-6 relative z-10 animate-fadeIn">
          <div className="text-center">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
              Step 2: Where do you plan to travel?
            </h3>
            <p className="text-xs text-slate-300">Select your destination country for visa evaluation</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {destinationOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDestination(opt.id as Destination)}
                className={`p-4 sm:p-5 rounded-2xl border text-center transition-all duration-300 flex flex-col items-center justify-between group ${
                  destination === opt.id
                    ? "bg-[#111C35] border-gold-500 shadow-gold ring-2 ring-gold-500/50"
                    : "bg-[#0E172C] border-[#1C2B4B] hover:border-gold-500/50 hover:bg-[#131F3A]"
                }`}
              >
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">{opt.flag}</div>
                <div>
                  <div className="font-bold text-white text-sm sm:text-base group-hover:text-gold-200">
                    {opt.name}
                  </div>
                  <div className="text-[11px] text-slate-300 mt-0.5">{opt.subtitle}</div>
                </div>
                {destination === opt.id && (
                  <span className="mt-3 text-[10px] font-black px-2.5 py-0.5 rounded-full bg-gold-500 text-navy-950">
                    SELECTED
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="flex justify-between pt-4">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="btn btn-ghost text-xs text-slate-300 hover:text-white px-5 py-2.5"
            >
              ← Back to Nationality
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="btn btn-gold px-8 py-3.5 rounded-xl font-bold flex items-center gap-2 text-sm shadow-gold"
            >
              <span>Next: Purpose & Contact</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* --- STEP 3: Purpose & Contact Info --- */}
      {step === 3 && (
        <div className="space-y-6 relative z-10 animate-fadeIn">
          <div className="text-center">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
              Step 3: Purpose of Visit & Traveler Details
            </h3>
            <p className="text-xs text-slate-300">
              Provide travel specifics to personalize your document checklist & WhatsApp quote
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#0B1224] p-5 sm:p-6 rounded-2xl border border-[#1C2B4B]">
            {/* Purpose */}
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                Purpose of Visit
              </label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { id: "umrah", label: "Umrah & Religious Pilgrimage", icon: "🕌" },
                  { id: "tourism", label: "Tourism & Sightseeing", icon: "🌴" },
                  { id: "family_business", label: "Family / Business Visit", icon: "💼" },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPurpose(p.id)}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center gap-3 transition ${
                      purpose === p.id
                        ? "bg-gold-500/20 border-gold-500 text-gold-300 font-bold"
                        : "bg-[#0E172C] border-[#1C2B4B] text-slate-300 hover:text-white"
                    }`}
                  >
                    <span className="text-base">{p.icon}</span>
                    <span>{p.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Traveler Counter */}
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                Number of Travelers
              </label>
              <div className="bg-[#0E172C] border border-[#1C2B4B] rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <UsersIcon className="w-5 h-5 text-gold-400" />
                  <span className="text-sm font-semibold text-white">Total Persons</span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setTravelersCount((c) => Math.max(1, c - 1))}
                    className="w-9 h-9 rounded-lg bg-[#070B16] border border-[#1C2B4B] text-gold-400 font-bold text-lg hover:border-gold-500 flex items-center justify-center transition"
                  >
                    -
                  </button>
                  <span className="text-lg font-extrabold text-white w-6 text-center">
                    {travelersCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTravelersCount((c) => Math.min(20, c + 1))}
                    className="w-9 h-9 rounded-lg bg-[#070B16] border border-[#1C2B4B] text-gold-400 font-bold text-lg hover:border-gold-500 flex items-center justify-center transition"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Applicant Name & Phone Inputs */}
              <div className="mt-4 space-y-3">
                <div>
                  <label className="block text-[11px] text-slate-300 mb-1 font-medium">
                    Your Name (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Muhammad Ali"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    className="w-full bg-[#0E172C] border border-[#1C2B4B] rounded-xl px-3.5 py-2 text-xs text-white focus:border-gold-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-slate-300 mb-1 font-medium">
                    WhatsApp Phone Number (Optional)
                  </label>
                  <div className="relative">
                    <PhoneIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      placeholder="0331 1234567"
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      className="w-full bg-[#0E172C] border border-[#1C2B4B] rounded-xl pl-9 pr-3.5 py-2 text-xs text-white focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="btn btn-ghost text-xs text-slate-300 hover:text-white px-5 py-2.5"
            >
              ← Back to Destination
            </button>
            <button
              type="button"
              onClick={() => setStep(4)}
              className="btn btn-gold px-8 py-3.5 rounded-xl font-bold flex items-center gap-2 text-sm shadow-gold"
            >
              <span>See Instant Eligibility Result 🎉</span>
            </button>
          </div>
        </div>
      )}

      {/* --- STEP 4: Results & Instant Action --- */}
      {step === 4 && (
        <div className="space-y-6 relative z-10 animate-fadeIn">
          <div className="bg-[#0B1224] border-2 border-gold-500/50 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            {/* Top Badge & Verified status */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <span className={`px-3.5 py-1.5 rounded-full text-xs font-bold border ${result.badgeColor}`}>
                {result.badge}
              </span>
              <span className="text-xs text-slate-300 flex items-center gap-1.5 font-semibold bg-[#070B16] px-3 py-1 rounded-full border border-[#1C2B4B]">
                <ShieldCheckIcon className="w-4 h-4 text-emerald-400" />
                <span>Verified Agency Processing</span>
              </span>
            </div>

            {/* Title & Description */}
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2 font-display">
              {result.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
              {result.description}
            </p>

            {/* Key Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              <div className="bg-[#070B16] p-3.5 rounded-2xl border border-[#1C2B4B] text-center">
                <ClockIcon className="w-4 h-4 text-gold-400 mx-auto mb-1" />
                <div className="text-[11px] text-slate-400">Processing Time</div>
                <div className="font-bold text-gold-300 text-xs sm:text-sm mt-0.5">
                  {result.processingTime}
                </div>
              </div>

              <div className="bg-[#070B16] p-3.5 rounded-2xl border border-[#1C2B4B] text-center">
                <GlobeIcon className="w-4 h-4 text-gold-400 mx-auto mb-1" />
                <div className="text-[11px] text-slate-400">Allowed Stay</div>
                <div className="font-bold text-gold-300 text-xs sm:text-sm mt-0.5 font-sans">
                  {result.duration}
                </div>
              </div>

              <div className="bg-[#070B16] p-3.5 rounded-2xl border border-[#1C2B4B] text-center">
                <PassportIcon className="w-4 h-4 text-gold-400 mx-auto mb-1" />
                <div className="text-[11px] text-slate-400">Visa Validity</div>
                <div className="font-bold text-gold-300 text-xs sm:text-sm mt-0.5">
                  {result.validity}
                </div>
              </div>

              <div className="bg-[#070B16] p-3.5 rounded-2xl border border-[#1C2B4B] text-center">
                <ShieldCheckIcon className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                <div className="text-[11px] text-slate-400">Success Rate</div>
                <div className="font-bold text-emerald-300 text-xs sm:text-sm mt-0.5">
                  {result.approvalRate}
                </div>
              </div>
            </div>

            {/* Document Checklist */}
            <div className="bg-[#070B16] p-4 sm:p-5 rounded-2xl border border-[#1C2B4B] mb-6">
              <div className="text-xs sm:text-sm font-bold text-white flex items-center gap-2 mb-3">
                <DocumentTextIcon className="w-4 h-4 text-gold-400" />
                <span>Required Documents Checklist:</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
                {result.requirements.map((req, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-[#0E172C] p-2.5 rounded-xl border border-[#1C2B4B]">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="font-medium text-white">{req}</span>
                  </div>
                ))}
              </div>
            </div>

            {submitted && (
              <div className="mb-4 p-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs rounded-xl font-medium">
                ✓ Your inquiry has been saved into our system. Opening WhatsApp for instant guidance!
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-[#1C2B4B]">
              <button
                type="button"
                onClick={handleFinishAndSubmit}
                disabled={isSubmitting}
                className="btn btn-wa w-full sm:w-auto px-8 py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2.5 text-sm shadow-xl hover:scale-102 transition-transform"
              >
                <WhatsAppIcon className="w-5 h-5 fill-current" />
                <span>Apply & Get Quote on WhatsApp 💬</span>
              </button>

              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs text-slate-300 hover:text-white font-semibold underline underline-offset-4"
              >
                🔄 Re-check another profile / destination
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
