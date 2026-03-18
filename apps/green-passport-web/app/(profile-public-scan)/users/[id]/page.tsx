'use client';
import React from 'react';

import { ContactInfoCard } from './_components/contact-info-card';
import { CustomerFeedbackCard } from './_components/customer-feedback-card';
import { FarmBioCard } from './_components/farm-bio-card';
import { FarmDetailCard } from './_components/farm-detail-card';
import { FarmInfoCard } from './_components/farm-info-card';
import { FarmTransparencyCard } from './_components/farm-transparency-card';
import { GapCertificateCard } from './_components/gap-certificate-card';
import { LabTestCard } from './_components/lab-test-card';
import { ProfileHeader } from './_components/profile-header';

export default function UserDetailPage() {
  return (
    <div className='relative w-full pb-10'>
      {/* Background gradient */}
      <ProfileHeader />

      {/* Main container */}
      <div className='relative z-10 w-full px-4 pt-40 flex flex-col gap-4'>
        <FarmInfoCard />
        <FarmDetailCard />
        <FarmTransparencyCard />
        <LabTestCard />
        <GapCertificateCard />
        <FarmBioCard />
        <ContactInfoCard />
        <CustomerFeedbackCard />
      </div>
    </div>
  );
}
