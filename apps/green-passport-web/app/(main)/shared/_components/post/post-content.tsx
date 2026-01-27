'use client';

interface PostContentProps {
  content: string;
}

export function PostContent({ content }: PostContentProps) {
  return (
    <div className='flex gap-2 flex-col p-4'>
      <p className='text-base text-gray-700 leading-relaxed'>{content}</p>
    </div>
  );
}
