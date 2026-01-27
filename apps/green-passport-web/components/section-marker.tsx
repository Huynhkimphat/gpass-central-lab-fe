import { FC } from 'react';

type Props = {
  name: string;
};

export const SectionMarker: FC<Props> = ({ name }) => {
  return (
    <div className='bg-blue-100 text-blue-600 border-[1px] border-blue-200 rounded-full font-kanit font-normal py-1 px-3 w-fit'>
      {name}
    </div>
  );
};
