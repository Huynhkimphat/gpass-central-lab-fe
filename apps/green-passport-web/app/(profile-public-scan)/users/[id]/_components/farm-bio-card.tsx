import Image from 'next/image';
import React, { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';

import 'yet-another-react-lightbox/styles.css';

import { Badge } from '@/components/ui/badge';

import { SectionCard } from './section-card';

export const FarmBioCard = ({ role = 'farmer' }: { role?: 'farmer' | 'packing_house' }) => {
  const [open, setOpen] = useState(false);
  const isPackingHouse = role === 'packing_house';

  const images = [
    {
      src: '/profile-public-scan/placeholder-farm-post.png',
      alt: isPackingHouse ? 'Durian Harvests Co. Landscape' : 'Haven Durian Orchard Landscape',
    },
  ];

  return (
    <>
      <SectionCard className='flex flex-col gap-4'>
        <div className='flex flex-col gap-4'>
          <h2 className='text-lg font-medium text-foreground'>
            {isPackingHouse ? 'About Durian Harvests Co.' : 'About Haven Durian Orchard'}
          </h2>
        </div>

        <div
          className='relative overflow-hidden rounded-xl h-60 bg-[#F3F4F6] cursor-pointer active:scale-[0.98] transition-transform duration-200'
          onClick={() => setOpen(true)}
        >
          {/* Farm image placeholder */}
          <Image
            src='/profile-public-scan/placeholder-farm-post.png'
            alt='Haven Durian Orchard Landscape'
            className='w-full h-full object-cover'
            fill
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                'https://placehold.co/400x200?text=Farm+Landscape';
            }}
          />

          <Badge className='absolute top-3 right-3 bg-black/80 backdrop-blur-sm border-none text-white rounded-lg px-2.5 py-3 text-sm font-medium'>
            1/12
          </Badge>
        </div>

        <p className='text-sm text-accent-foreground font-light leading-relaxed'>
          Welcome to our vibrant durian farm in Nonthaburi! Located in the lush Bang Yai District,
          we focus on growing the finest durians with sustainable practices. Each fruit is
          carefully nurtured, ensuring a delightful experience for all durian enthusiasts. Visit
          us and taste the difference!
        </p>
      </SectionCard>

      <Lightbox open={open} close={() => setOpen(false)} slides={images} />
    </>
  );
};
