'use client';

import * as React from 'react';

import { ChevronsDownUp, ChevronsUpDown } from 'lucide-react';

import { ApplicationContent } from '@/app/(form)/application/new/_lib/type';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import { Step1 } from './step1';
import { Step2 } from './step2';
import { Step3 } from './step3';
import { Step4 } from './step4';

const WIZARD_SECTION_IDS = [
  'step1-service',
  'step2-company',
  'step2-contact',
  'step3-sample',
  'step3-delivery',
  'step3-options',
  'step4-submitted',
] as const;

export type WizardSectionId = (typeof WIZARD_SECTION_IDS)[number];

const initialOpenSections: Record<WizardSectionId, boolean> = Object.fromEntries(
  WIZARD_SECTION_IDS.map((id) => [id, true])
) as Record<WizardSectionId, boolean>;

export const WizardViewContent = ({
  application,
}: {
  application: ApplicationContent;
}) => {
  const [openSections, setOpenSections] =
    React.useState<Record<WizardSectionId, boolean>>(initialOpenSections);

  const allOpen = WIZARD_SECTION_IDS.every((id) => openSections[id]);
  const handleExpandCollapseAll = () => {
    const next = !allOpen;
    setOpenSections(
      (prev) =>
        Object.fromEntries(WIZARD_SECTION_IDS.map((id) => [id, next])) as Record<
          WizardSectionId,
          boolean
        >
    );
  };

  const getSectionProps = (id: WizardSectionId) => ({
    open: openSections[id] ?? true,
    onOpenChange: (open: boolean) => setOpenSections((prev) => ({ ...prev, [id]: open })),
  });

  return (
    <div className='flex flex-col gap-4'>
      <div className='flex items-center justify-end'>
        <Button
          type='button'
          variant='outline'
          size='sm'
          onClick={handleExpandCollapseAll}
          aria-label={allOpen ? 'Collapse all sections' : 'Expand all sections'}
          className={cn('gap-1.5')}
        >
          {allOpen ? (
            <>
              <ChevronsDownUp className='size-4' aria-hidden />
              Collapse all
            </>
          ) : (
            <>
              <ChevronsUpDown className='size-4' aria-hidden />
              Expand all
            </>
          )}
        </Button>
      </div>
      <Step1
        data={application.step1ServiceSelection}
        sectionProps={getSectionProps('step1-service')}
      />
      <Step2
        data={application.step2ApplicantInformation}
        sectionProps={{
          company: getSectionProps('step2-company'),
          contact: getSectionProps('step2-contact'),
        }}
      />
      <Step3
        data={application.step3Sample}
        sectionProps={{
          sample: getSectionProps('step3-sample'),
          delivery: getSectionProps('step3-delivery'),
          options: getSectionProps('step3-options'),
        }}
      />
      <Step4
        data={application.step4SummaryAndSubmit}
        sectionProps={getSectionProps('step4-submitted')}
      />
    </div>
  );
};
