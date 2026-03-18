import { BackToTop } from '@/components/back-to-top';
import { Header } from '@/components/header';
import { getHtmlContent } from '@/lib/html-loader';
import { Locale } from '@/lib/i18n';

export default async function CommunityStandardPage({
  searchParams,
}: PageProps<'/community-standard'>) {
  const params = await searchParams;
  const lang = params.lang as Locale;

  try {
    const htmlContent = getHtmlContent('community-standard', lang ?? 'th');

    return (
      <div className='flex min-h-screen flex-col'>
        <Header />
        <main className='flex-1 py-10'>
          <article
            className='prose prose-green-passport prose-neutral max-w-4xl mx-auto w-full'
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />
        </main>
        <BackToTop />
      </div>
    );
  } catch (error) {
    console.error('Error loading community-standard content:', error);
  }
}
