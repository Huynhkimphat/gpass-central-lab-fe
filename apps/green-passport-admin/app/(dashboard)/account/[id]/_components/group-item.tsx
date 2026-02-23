'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export interface GroupItemProps {
  name: string;
  coverSrc: string;
}

export const GroupItem = ({ name, coverSrc }: GroupItemProps) => {
  return (
    <div className='flex flex-row items-center gap-[10px]'>
      <Avatar size='sm' className='border border-border shrink-0'>
        <AvatarImage src={coverSrc} alt={name} />
        <AvatarFallback>{name.charAt(0)}</AvatarFallback>
      </Avatar>
      <span className='text-[13px] font-light text-foreground line-clamp-2'>
        {name}
      </span>
    </div>
  );
};
