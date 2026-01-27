import AboutSection from '@/components/home/about-section';
import { AllInOneBenefitSection } from '@/components/home/allinone-benefit-section';
import { BannerSection } from '@/components/home/banner-section';
import FAQSection from '@/components/home/faqs-section';
import FollowSection from '@/components/home/follow-section';
import { HeroSection } from '@/components/home/hero-section';
import HowGpassWorksSection from '@/components/home/how-gpass-works-section';
import { KeyFeatureSection } from '@/components/home/key-feat-section';
import { MissionSection } from '@/components/home/mission-section';
import { StakeHolderBenefitSection } from '@/components/home/stakeholder-benefit-section';
import { TestimonialSection } from '@/components/home/testimonial-section';
import { LayoutWrapper } from '@/components/layout/layout-wrapper';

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
      <FAQSection />
      <FollowSection />
    </LayoutWrapper>
  );
}
