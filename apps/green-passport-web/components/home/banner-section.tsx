import Link from 'next/link';

import Image from '@/components/image';

const GAP_MAN_LINK =
  'https://forms.office.com/Pages/ResponsePage.aspx?id=DUZv56KktEeyZbAcdStJ8gn73JIDhrdNgt71vIpohMpUMlI0QUlFMzhNRUJMSUhNMDQyN1FZUU1KSy4u&lang=th';

export const BannerSection = () => {
  return (
    <>
      <MobileBannerSection />
      <PCBannerSection />
    </>
  );
};

const MobileBannerSection = () => {
  return (
    <section className='w-full md:hidden mb-8'>
      <div className='container px-(--section-px-mobile)'>
        <Link href={GAP_MAN_LINK} target='_blank' className='gap-man-link'>
          <Image
            internalAsset
            src='/home/gap-man-banner-mb.png'
            alt='Gap Man Banner'
            width={362}
            height={347}
            className='w-full h-auto object-cover shadow-[0_0.75rem_2rem_0_rgba(0,0,0,0.08)]'
          />
        </Link>
      </div>
    </section>
  );
};
const PCBannerSection = () => {
  return (
    <section className='hidden md:block mb-32'>
      {/* Onclick image open link in new tab */}
      <div className='container px-(--section-px-pc)'>
        <Link href={GAP_MAN_LINK} target='_blank' className='gap-man-link'>
          <Image
            internalAsset
            src='/home/gap-man-banner-pc.png'
            alt='Gap Man Banner'
            width={1198}
            height={298}
            className='w-full h-auto object-cover'
          />
        </Link>
      </div>
    </section>
  );
};
