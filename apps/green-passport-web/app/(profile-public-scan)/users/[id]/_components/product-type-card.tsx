import React from 'react';

import { Badge } from '@/components/ui/badge';

import { SectionCard } from './section-card';

export const ProductTypeCard = () => {
  const products = ['Durian', 'Longan', 'Mangosteen'];

  return (
    <SectionCard className='flex flex-col gap-4'>
      <h2 className='text-base font-semibold text-[#6B7280] uppercase tracking-wider'>
        Product type
      </h2>

      <div className='flex flex-wrap gap-2'>
        {products.map((product) => (
          <Badge
            key={product}
            variant='outline'
            className='bg-[#E6F3FC] text-[#0083DC] border-[#B0D9F4] px-4 py-3 text-sm rounded-lg'
          >
            {product}
          </Badge>
        ))}
      </div>
    </SectionCard>
  );
};
