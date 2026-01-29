import { BackToTop } from '@/app/(main)/egap/_components/policy/BackToTop';
import BannerSection from '@/app/(main)/egap/_components/policy/BannerSection';
import { PDPANotifier } from '@/app/(main)/egap/_components/policy/PDPANotifier';
import { LayoutWrapper } from '@/components/layout/layout-wrapper';
import { getHtmlContent } from '@/lib/html-loader';
import { Locale } from '@/lib/i18n';
import { serverTranslation } from '@/lib/i18n.server';

export default async function TermsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const lang = params.lang as Locale;
  const hideLayout = params.embedded === 'true';
  const { locale, messages } = await serverTranslation();
  const dict = messages.terms;

  try {
    const htmlContent = getHtmlContent('terms', lang ?? locale);

    return (
      <LayoutWrapper>
        {/* PDPA Notifier - sends message to parent window */}
        <PDPANotifier />

        {/* Header */}
        <div
          className={
            !hideLayout
              ? 'h-(--header-height-mb) md:h-(--header-height-pc) bg-transparent'
              : ''
          }
        />

        <BannerSection title={dict.title} />

        {/* Main Content */}
        <article
          className='prose prose-gpass prose-neutral max-w-4xl mx-auto w-full'
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />

        <div className={!hideLayout ? 'mb-24' : ''}></div>

        <BackToTop />
      </LayoutWrapper>
    );
  } catch (error) {
    console.error('Error loading terms content:', error);
    return (
      <LayoutWrapper>
        <div className='text-center text-neutral-500'>
          Terms and conditions not available
        </div>
      </LayoutWrapper>
    );
  }
}
