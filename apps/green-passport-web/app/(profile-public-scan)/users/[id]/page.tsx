'use client';
import React from 'react';

import { BusinessInfoCard } from './_components/business-info-card';
import { ContactInfoCard } from './_components/contact-info-card';
import { CustomerFeedbackCard } from './_components/customer-feedback-card';
import { DoaGmpCertificateCard } from './_components/doa-gmp-certificate-card';
import { FarmBioCard } from './_components/farm-bio-card';
import { FarmDetailCard } from './_components/farm-detail-card';
import { FarmInfoCard } from './_components/farm-info-card';
import { FarmTransparencyCard } from './_components/farm-transparency-card';
import { GapCertificateCard } from './_components/gap-certificate-card';
import { LabTestCard } from './_components/lab-test-card';
import { ProductTypeCard } from './_components/product-type-card';
import { ProfileHeader } from './_components/profile-header';
import { QrCodeCard } from './_components/qr-code-card';

export type UserRole = 'farmer' | 'packing_house';

// const USER_ROLE: UserRole = 'packing_house';
const USER_ROLE: UserRole = 'farmer';

export default function UserDetailPage() {
  return (
    <div className='relative w-full pb-10'>
      {/* Background gradient */}
      <ProfileHeader />

      {/* Main container */}
      <div className='relative z-10 w-full px-4 pt-40 flex flex-col gap-4'>
        {USER_ROLE === 'farmer' ? (
          <>
            <FarmInfoCard role='farmer' />
            <FarmDetailCard />
            <FarmTransparencyCard />
            <LabTestCard />
            <GapCertificateCard />
            <FarmBioCard role='farmer' />
            <ContactInfoCard role='farmer' />
            <CustomerFeedbackCard role='farmer' />
            <QrCodeCard />
          </>
        ) : (
          <>
            <FarmInfoCard role='packing_house' />
            <BusinessInfoCard />
            <ProductTypeCard />
            <DoaGmpCertificateCard />
            <FarmBioCard role='packing_house' />
            <CustomerFeedbackCard role='packing_house' />
            <ContactInfoCard role='packing_house' />
            <QrCodeCard />
          </>
        )}
      </div>
    </div>
  );
}
