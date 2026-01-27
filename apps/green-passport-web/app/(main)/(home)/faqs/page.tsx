import FAQSection from '@/components/faqs/faq-section';
import { SupportOutro } from '@/components/faqs/support-outro';
import { LayoutWrapper } from '@/components/layout/layout-wrapper';

export default async function FAQPage() {
  return (
    <LayoutWrapper>
      <div className='h-(--header-height-mobile) md:h-(--header-height-pc)' />
      <FAQSection />
      <SupportOutro />
    </LayoutWrapper>
  );
}
