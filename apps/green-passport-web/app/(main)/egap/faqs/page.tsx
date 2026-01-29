import FAQSection from '../_components/home/faqs-section';
import { LayoutWrapper } from '../_components/layout/layout-wrapper';
import { SupportOutro } from './_components/faqs/support-outro';

export default async function FAQPage() {
  return (
    <LayoutWrapper>
      <div className='h-(--header-height-mobile) md:h-(--header-height-pc)' />
      <FAQSection />
      <SupportOutro />
    </LayoutWrapper>
  );
}
