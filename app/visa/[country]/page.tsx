import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Flag from "@/components/Flag";
import { visaPhotos } from "@/lib/photos";
import { getVisaBySlug, visaData } from "@/lib/visa-data";
import type { ContentSection } from "@/lib/visa-data";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { wa } from "@/lib/site";
import { CheckIcon, WhatsAppIcon, ClockIcon, PassportIcon, CalendarIcon, ArrowRight } from "@/components/Icons";
import CtaBand from "@/components/CtaBand";
import Accordion from "@/components/Accordion";

type Props = {
  params: Promise<{ country: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const visa = getVisaBySlug(p.country);
  if (!visa) return { title: "Visa Not Found" };

  return {
    title: visa.pageTitle ?? `${visa.name} Visa Services`,
    description: visa.pageSubtitle ?? `Complete guide and expert assistance for ${visa.name} visa requirements, processing time, and application from Pakistan.`,
    alternates: { canonical: `/visa/${visa.slug}` },
  };
}

export async function generateStaticParams() {
  return visaData.map((v) => ({
    country: v.slug,
  }));
}

/* ---- Section renderer ---- */
function RichSection({ section, idx }: { section: ContentSection; idx: number }) {
  const h = section.heading.toLowerCase();
  const isFaq = h.includes("faq");
  const isNegative = h.includes("rejection") || h.includes("refus");

  // FAQ → accordion (parse "Question — Answer")
  if (isFaq && section.bullets) {
    const items = section.bullets.map((b) => {
      const [q, ...rest] = b.split(" — ");
      return { q: q.trim(), a: rest.join(" — ").trim() };
    });
    return (
      <Reveal delay={(idx % 4) * 0.06}>
        <div className="mb-10">
          <h3 className="mb-5 flex items-center gap-3 font-display text-xl font-bold text-ink md:text-2xl">
            <span className="h-6 w-1 flex-none rounded-full" style={{ background: "linear-gradient(180deg,#37A4D9,#1F2A86)" }} />
            {section.heading}
          </h3>
          {section.paragraphs?.map((p, i) => (
            <p key={i} className="mb-4 text-[0.96rem] leading-relaxed text-ink-soft">{p}</p>
          ))}
          <Accordion items={items} />
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal delay={(idx % 4) * 0.06}>
      <div className="mb-10">
        <h3 className="mb-4 flex items-center gap-3 font-display text-xl font-bold text-ink md:text-2xl">
          <span className="h-6 w-1 flex-none rounded-full" style={{ background: "linear-gradient(180deg,#37A4D9,#1F2A86)" }} />
          {section.heading}
        </h3>

        {section.paragraphs?.map((p, i) => (
          <p key={i} className="mb-3 text-[0.96rem] leading-relaxed text-ink-soft">
            {p}
          </p>
        ))}

        {section.bullets && (
          <ul className="mt-3 grid gap-2.5">
            {section.bullets.map((b, i) => {
              const [bold, ...rest] = b.split(" — ");
              const hasDetail = rest.length > 0;
              return (
                <li key={i} className="flex items-start gap-3 rounded-xl bg-white p-3.5 shadow-sm border border-ink/[0.07] transition-colors hover:border-primary-500/20">
                  {isNegative ? (
                    <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-amber-100 text-amber-600">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round"><path d="M12 8v5M12 16.5v.5" /><path d="M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" strokeWidth={1.7} /></svg>
                    </span>
                  ) : (
                    <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full text-white" style={{ background: "linear-gradient(135deg,#37A4D9,#0E69B2)" }}>
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                  )}
                  <span className="text-[0.95rem] text-ink">
                    {hasDetail ? <><strong>{bold}</strong> — {rest.join(" — ")}</> : b}
                  </span>
                </li>
              );
            })}
          </ul>
        )}

        {section.numbered && (
          <ol className="mt-3 grid gap-3">
            {section.numbered.map((item, i) => {
              const [bold, ...rest] = item.split(" — ");
              const hasDetail = rest.length > 0;
              return (
                <li key={i} className="flex items-start gap-4 rounded-xl bg-white p-4 shadow-sm border border-ink/[0.07]">
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-full text-sm font-bold text-white shadow-sm" style={{ background: "linear-gradient(135deg,#0E69B2,#1F2A86)" }}>
                    {i + 1}
                  </span>
                  <span className="text-[0.95rem] text-ink pt-1">
                    {hasDetail ? <><strong>{bold}</strong> — {rest.join(" — ")}</> : item}
                  </span>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </Reveal>
  );
}

export default async function VisaDetail({ params }: Props) {
  const p = await params;
  const visa = getVisaBySlug(p.country);

  if (!visa) {
    notFound();
  }

  const hasRichContent = !!(visa.intro || visa.sections);

  return (
    <>
      <PageHero
        crumb="Visa Services"
        title={visa.pageTitle ?? `${visa.name} Visa`}
        subtitle={visa.pageSubtitle ?? `Expert assistance for your ${visa.name} visa application. We make the process simple, clear, and hassle-free.`}
        image="/images/banners/visa.png"
        imageAlt={`${visa.name} Visa Services`}
      />

      <section className="section-pad bg-surface">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">

            {/* Left Content */}
            <div className="lg:col-span-8">
              <Reveal>
                <div className="mb-10 flex items-center gap-5 rounded-2xl bg-white p-6 shadow-sm2 border border-ink/10">
                  <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-surface-2 shadow-inner">
                    <Flag flag={visa.flag} className="text-[2.6rem] shadow-sm" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">
                      {visa.pageTitle ?? `${visa.name} Visa Details`}
                    </h2>
                    <p className="mt-1 text-ink-soft">
                      Fast and reliable processing for Pakistani passport holders.
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* Intro paragraphs */}
              {visa.intro && (
                <Reveal delay={0.05}>
                  <div className="mb-10">
                    {visa.intro.map((p, i) => (
                      <p key={i} className="mb-4 text-[0.96rem] leading-relaxed text-ink-soft">
                        {p}
                      </p>
                    ))}
                  </div>
                </Reveal>
              )}

              {/* Pricing cards */}
              {visa.pricing && visa.pricing.length > 0 && (
                <Reveal delay={0.08}>
                  <div className="mb-12">
                    <h3 className="mb-5 flex items-center gap-3 font-display text-xl font-bold text-ink md:text-2xl">
                      <span className="h-6 w-1 flex-none rounded-full" style={{ background: "linear-gradient(180deg,#37A4D9,#1F2A86)" }} />
                      Visit Visa Packages &amp; Fees
                    </h3>
                    <div className="grid gap-5 sm:grid-cols-2">
                      {visa.pricing.map((plan, i) => (
                        <div key={i} className="flex flex-col overflow-hidden rounded-2xl border border-ink/[0.08] bg-white shadow-sm2 transition-all duration-300 hover:-translate-y-1 hover:shadow-md2">
                          {/* header */}
                          <div className="py-3 text-center font-display text-[1.05rem] font-bold text-white" style={{ background: "linear-gradient(135deg,#0E69B2,#1F2A86)" }}>
                            {plan.duration}
                          </div>
                          {/* title */}
                          <div className="border-b border-ink/[0.07] py-4 text-center">
                            <span className="font-display text-[1.2rem] font-bold text-ink">{plan.title}</span>
                          </div>
                          {/* features */}
                          <ul className="flex flex-1 flex-col gap-3 p-6">
                            {plan.features.map((f, fi) => (
                              <li key={fi} className="flex items-center gap-3 text-[0.92rem] text-ink">
                                <span className="grid h-5 w-5 flex-none place-items-center rounded-full text-white" style={{ background: "linear-gradient(135deg,#37A4D9,#0E69B2)" }}>
                                  <CheckIcon className="h-3 w-3" />
                                </span>
                                {f}
                              </li>
                            ))}
                          </ul>
                          {/* price */}
                          <div className="border-t border-ink/[0.07] py-5 text-center">
                            <span className="font-display text-[1.9rem] font-extrabold text-ink">{plan.price}</span>
                            {plan.priceNote ? <span className="text-[0.9rem] text-ink-faint"> {plan.priceNote}</span> : null}
                          </div>
                          <a
                            href={wa(`Hello, I'd like to apply for the ${visa.name} ${plan.duration} ${plan.title} (${plan.price}${plan.priceNote ?? ""}).`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-wa m-4 mt-0"
                          >
                            <WhatsAppIcon className="h-[18px] w-[18px]" /> Book this package
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}

              {/* Rich sections */}
              {visa.sections?.map((section, idx) => (
                <RichSection key={idx} section={section} idx={idx} />
              ))}

              {/* Document Checklist */}
              <Reveal delay={0.1}>
                <div className="mb-12">
                  <h3 className="mb-6 font-display text-2xl font-bold text-ink">
                    {hasRichContent ? "Required Documents Checklist" : "Document Checklist"}
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {visa.documents.map((doc, idx) => (
                      <div key={idx} className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm border border-ink/[0.07] transition hover:border-primary-500/30">
                        <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full text-white" style={{ background: "linear-gradient(135deg,#37A4D9,#0E69B2)" }}>
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-[0.95rem] text-ink">{doc}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 rounded-xl bg-primary-500/[0.07] p-5 border border-primary-500/15">
                    <p className="text-sm text-ink-soft">
                      <strong className="text-ink">Note:</strong> Accurate documentation significantly increases approval probability. Additional documents may be required depending on your specific profile. Contact our visa experts for a customized checklist.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-28">

                {/* Landmark Photo */}
                <Reveal delay={0.2}>
                  <div
                    className="mb-6 relative flex h-48 items-center justify-center overflow-hidden rounded-2xl shadow-lg"
                    style={{ background: "linear-gradient(150deg, #060A14 0%, #111D35 55%, #1F2A86 130%)" }}
                  >
                     {visaPhotos[visa.slug] ? (
                       <>
                         <Image
                           src={visaPhotos[visa.slug]}
                           alt={`${visa.name} landmark`}
                           fill
                           sizes="(max-width: 1024px) 100vw, 33vw"
                           className="object-cover"
                         />
                         <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(6,10,20,0.15) 0%, rgba(6,10,20,0.72) 100%)" }} />
                       </>
                     ) : (
                       <>
                         <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 70% 20%, rgba(55,164,217,0.4), transparent 60%)" }} />
                         <div className="grid-lines absolute inset-0 opacity-40" />
                       </>
                     )}
                     <div className="relative z-10 text-center">
                        <Flag flag={visa.flag} className="mx-auto text-[3.4rem] shadow-lg" />
                        <h4 className="mt-3 font-display text-xl font-bold text-white drop-shadow-md">Visit {visa.name}</h4>
                     </div>
                  </div>
                </Reveal>

                <Reveal delay={0.3}>
                  <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm2">
                    <h3 className="mb-5 font-display text-xl font-bold text-ink">Visa Information</h3>

                    <ul className="mb-8 grid gap-5">
                      <li className="flex items-start gap-3">
                        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary-500/10 text-primary-500">
                          <PassportIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-ink-soft">Visa Type</div>
                          <div className="font-semibold text-ink">{visa.type}</div>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-amber-50 text-amber-600">
                          <ClockIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-ink-soft">Processing Time</div>
                          <div className="font-semibold text-ink">{visa.processingTime}</div>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-emerald-50 text-emerald-600">
                          <CalendarIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-ink-soft">Validity</div>
                          <div className="font-semibold text-ink">{visa.validity}</div>
                        </div>
                      </li>
                    </ul>

                    <div className="pt-2">
                      <a
                        href={wa(`Hello, I'd like to apply for the ${visa.name} visa. Could you provide more details?`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-wa w-full"
                      >
                        <WhatsAppIcon className="mr-2 h-5 w-5" /> Apply on WhatsApp
                      </a>
                    </div>
                  </div>
                </Reveal>

                {/* Other destinations */}
                <Reveal delay={0.4}>
                  <div className="mt-6 rounded-2xl border border-ink/10 bg-white p-6 shadow-sm2">
                    <h3 className="mb-4 font-display text-xl font-bold text-ink">Other Destinations</h3>
                    <div className="-mr-1 max-h-[360px] overflow-y-auto pr-1">
                      <ul className="grid gap-1.5">
                        {visaData
                          .filter((v) => v.slug !== visa.slug)
                          .map((v) => (
                            <li key={v.slug}>
                              <Link
                                href={`/visa/${v.slug}`}
                                className="group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-surface"
                              >
                                <Flag flag={v.flag} className="text-[1.2rem] shadow-sm" />
                                <span className="flex-1 text-[0.92rem] font-medium text-ink">{v.name}</span>
                                <ArrowRight className="h-4 w-4 text-ink-faint transition-all group-hover:translate-x-0.5 group-hover:text-primary-500" />
                              </Link>
                            </li>
                          ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="bg-white pb-24 pt-12">
        <div className="container-x">
          <CtaBand
            title="Ready to start your application?"
            text="Our visa experts are ready to guide you through the process and maximize your approval chances."
          />
        </div>
      </section>
    </>
  );
}
