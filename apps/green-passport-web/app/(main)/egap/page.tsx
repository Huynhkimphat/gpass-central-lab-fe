import AboutSection from '@/app/(main)/egap/_components/home/about-section';
import { AllInOneBenefitSection } from '@/app/(main)/egap/_components/home/allinone-benefit-section';
import { BannerSection } from '@/app/(main)/egap/_components/home/banner-section';
import FAQSection from '@/app/(main)/egap/_components/home/faqs-section';
import FollowSection from '@/app/(main)/egap/_components/home/follow-section';
import { HeroSection } from '@/app/(main)/egap/_components/home/hero-section';
import HowGpassWorksSection from '@/app/(main)/egap/_components/home/how-gpass-works-section';
import { KeyFeatureSection } from '@/app/(main)/egap/_components/home/key-feat-section';
import { MissionSection } from '@/app/(main)/egap/_components/home/mission-section';
import { StakeHolderBenefitSection } from '@/app/(main)/egap/_components/home/stakeholder-benefit-section';
import { TestimonialSection } from '@/app/(main)/egap/_components/home/testimonial-section';
import { LayoutWrapper } from '@/app/(main)/egap/_components/layout/layout-wrapper';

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
