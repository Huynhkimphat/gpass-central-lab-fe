import React from 'react';

import { ChevronRight, Star } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

import { SectionCard } from './section-card';

interface FeedbackItemProps {
  avatar?: string;
  name: string;
  time: string;
  rating: number;
  comment: string;
}

const FeedbackItem = ({ name, time, rating, comment }: FeedbackItemProps) => (
  <div className='flex flex-col gap-3 py-4'>
    <div className='flex items-center gap-3'>
      <Avatar className='h-10 w-10 rounded-full'>
        <AvatarImage src='/profile-public-scan/placeholder-user.png' />
        <AvatarFallback className='bg-[#F3F4F6] text-[#6B7280] font-semibold text-sm'>
          {name.charAt(0)}
        </AvatarFallback>
      </Avatar>
      <div className='flex flex-col'>
        <span className='text-sm font-semibold text-[#1A1A1A]'>{name}</span>
        <span className='text-xs text-[#9CA3AF]'>{time}</span>
      </div>
    </div>

    <div className='flex items-center gap-0.5'>
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${i < rating ? 'fill-[#F59E0B] text-[#F59E0B]' : 'text-[#D1D5DB]'}`}
        />
      ))}
    </div>

    <p className='text-xs text-[#6B7280] leading-relaxed'>{comment}</p>
  </div>
);

export const CustomerFeedbackCard = () => {
  return (
    <SectionCard className='flex flex-col gap-4'>
      <div className='flex items-center justify-between'>
        <h2 className='text-sm font-semibold text-[#1A1A1A]'>Customer feedback</h2>
        <div className='flex items-center gap-1.5'>
          <Star className='w-4 h-4 fill-[#F59E0B] text-[#F59E0B]' />
          <span className='text-sm font-bold text-[#1A1A1A]'>4.9</span>
          <Separator orientation='vertical' className='h-3 bg-[#D1D5DB]' />
          <span className='text-xs text-[#6B7280]'>20 reviews</span>
        </div>
      </div>

      <div className='flex flex-col'>
        <FeedbackItem
          name='ThaiFruit Global Co.'
          time='8 days ago'
          rating={5}
          comment='Explore the vibrant world of farming, where lush fields and hardworking hands come together to create bountiful harvests.'
        />
        <Separator className='bg-[#F3F4F6]' />
        <FeedbackItem
          name='ThaiFruit Global Co.'
          time='12 days ago'
          rating={5}
          comment='Explore the vibrant world of farming, where lush fields and hardworking hands come together to create bountiful harvests.'
        />
      </div>

      <Button
        variant='outline'
        className='rounded-full max-w-[50%] h-11 border-2 border-[#E5E7EB] bg-white text-sm font-semibold text-[#1A1A1A] gap-2'
      >
        See all 20 reviews
        <ChevronRight className='w-4 h-4 text-foreground ml-auto' />
      </Button>
    </SectionCard>
  );
};
