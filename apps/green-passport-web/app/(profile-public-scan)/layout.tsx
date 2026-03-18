import React from 'react';

interface ProfilePublicScanLayoutProps {
  children: React.ReactNode;
}

export default function ProfilePublicScanLayout({ children }: ProfilePublicScanLayoutProps) {
  return (
    <div className='min-h-screen bg-[#F9FAFB] flex justify-center'>
      <div className='w-full max-w-md bg-[#F9FAFB] min-h-screen relative overflow-x-hidden'>
        {children}
      </div>
    </div>
  );
}
