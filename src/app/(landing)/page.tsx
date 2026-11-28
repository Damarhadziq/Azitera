import {
  HeroSection,
  LocationCtaSection,
  ServicesSection,
  SterilizationSection,
  TestimonialSection,
  TherapistSection,
} from "@/features/landing";

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <SterilizationSection />
      <ServicesSection />
      <TherapistSection />
      <TestimonialSection />
      <LocationCtaSection />
    </div>
  );
}
