import Image from 'next/image';

export function CommentEmpty() {
  return (
    <div className='flex flex-col items-center justify-center py-12 px-4'>
      <div className='mb-6'>
        <Image
          src='/common/no-comment.png'
          alt='No comments'
          width={200}
          height={200}
          className='w-auto h-auto'
          objectFit='contain'
        />
      </div>
      <div className='text-center space-y-2'>
        <p className='text-lg font-medium text-gray-900'>No comments yet</p>
        <p className='text-sm text-gray-500'>Share something to wake up RIN.</p>
      </div>
    </div>
  );
}
