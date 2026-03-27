import AboutSection from '@/app/(homepage)/home/_components/home/about-section';
import { AllInOneBenefitSection } from '@/app/(homepage)/home/_components/home/allinone-benefit-section';
import { BannerSection } from '@/app/(homepage)/home/_components/home/banner-section';
import FAQSection from '@/app/(homepage)/home/_components/home/faqs-section';
import FollowSection from '@/app/(homepage)/home/_components/home/follow-section';
import { HeroSection } from '@/app/(homepage)/home/_components/home/hero-section';
import HowGpassWorksSection from '@/app/(homepage)/home/_components/home/how-gpass-works-section';
import { KeyFeatureSection } from '@/app/(homepage)/home/_components/home/key-feat-section';
import { MissionSection } from '@/app/(homepage)/home/_components/home/mission-section';
import { StakeHolderBenefitSection } from '@/app/(homepage)/home/_components/home/stakeholder-benefit-section';
import { TestimonialSection } from '@/app/(homepage)/home/_components/home/testimonial-section';
import { LayoutWrapper } from '@/app/(homepage)/home/_components/layout/layout-wrapper';

export default function HomePage() {
  return (
    <LayoutWrapper>
      <HeroSection />
      <BannerSection />
      <KeyFeatureSection />
      <MissionSection />
      <TestimonialSection />
      <AboutSection />
      <AllInOneBenefitSection />
      <StakeHolderBenefitSection />
      <HowGpassWorksSection />
      {/* <FAQSection /> */}
      <FollowSection />
    </LayoutWrapper>
  );
}
