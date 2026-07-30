import Hero from "@/components/home/Hero";
import AirlinePartners from "@/components/home/AirlinePartners";
import Services from "@/components/home/Services";
import TrustBenefits from "@/components/home/TrustBenefits";
import FeaturedPackages from "@/components/home/FeaturedPackages";
import PremiumHotels from "@/components/home/PremiumHotels";
import CustomUmrahSection from "@/components/home/CustomUmrahSection";
import PopularRoutes from "@/components/home/PopularRoutes";
import VisaTeaser from "@/components/home/VisaTeaser";
import WhyUs from "@/components/home/WhyUs";
import Testimonials from "@/components/home/Testimonials";
import Faq from "@/components/home/Faq";
import { faqs } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AirlinePartners />
      <Services />
      <FeaturedPackages />
      <TrustBenefits />
      <CustomUmrahSection />
      <PopularRoutes />
      <VisaTeaser />
      <WhyUs />
      <PremiumHotels />
      <Testimonials />
      <Faq items={faqs} />
    </>
  );
}
