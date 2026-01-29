import { FC } from 'react';

import { CheckCircle2 } from 'lucide-react';

type Props = {
  name: string;
};

export const KeyFeatMarker: FC<Props> = ({ name }) => {
  return (
    <div className='bg-[#EEF2FA] text-blue-600 border-none rounded-full py-2 pl-2 pr-4 flex items-center gap-2'>
      <div className='w-8 h-8 rounded-full bg-green-500 flex items-center justify-center'>
        <CheckCircle2 className='w-4 h-4 text-white' />
      </div>
      <span className='text-blue-600'>{name}</span>
    </div>
  );
};
