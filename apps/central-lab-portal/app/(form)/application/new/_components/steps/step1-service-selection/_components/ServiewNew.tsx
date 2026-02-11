'use client';

import React from 'react';
import { useState } from 'react';

import {
  Apple,
  Check,
  ChevronRight,
  FlaskConical,
  Info,
  Ship,
  Timer,
  X,
} from 'lucide-react';
import { useFormContext } from 'react-hook-form';

import { MaskedInputController } from '@/components/form-controllers/MaskedInputController';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { MaskedGapNumberInput } from '@/components/ui/masked-input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

import { CentralLabApplicationData } from '../../../../_lib/schema';

// Mock data - replace with real data from your schema
interface Service {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  turnaroundTime: string;
  packages: Package[];
  what: string;
  how: string;
  benefits: string[];
  pros: string[];
  cons: string[];
}

interface Package {
  id: string;
  name: string;
  price: number;
  description?: string;
  isFeatured?: boolean;
}

interface CentralLab {
  id: string;
  name: string;
  serviceIds: string[];
}

// Central Labs with their available services
const CENTRAL_LABS: CentralLab[] = [
  {
    id: 'BANGKOK',
    name: 'Bangkok Branch',
    serviceIds: ['export-to-china', 'cadmium', 'general-fruits'],
  },
  {
    id: 'CHIANG_MAI',
    name: 'Chiang Mai Branch',
    serviceIds: ['cadmium', 'general-fruits'],
  },
  {
    id: 'KHON_KAEN',
    name: 'Khon Kaen Branch',
    serviceIds: ['export-to-china', 'cadmium'],
  },
  {
    id: 'SONGKHLA',
    name: 'Songkhla Branch',
    serviceIds: ['export-to-china', 'general-fruits'],
  },
  {
    id: 'CHACHOENGSAO',
    name: 'Chachoengsao Branch',
    serviceIds: ['cadmium', 'general-fruits'],
  },
  {
    id: 'SAMUT_SAKHON',
    name: 'Samut Sakhon Branch',
    serviceIds: ['export-to-china', 'cadmium', 'general-fruits'],
  },
];

const SERVICES: Service[] = [
  {
    id: 'export-to-china',
    name: 'Durian check',
    description: 'Verify the safety and quality of fresh durian',
    icon: <Ship className='size-6 text-emerald-600' />,
    turnaroundTime: '5 Days',
    what: 'Unlock Global Markets - Ensure your products meet international standards for seamless export to China and other countries.',
    how: 'Our comprehensive testing analyzes your products against China export standards to verify compliance and safety requirements before shipping.',
    benefits: [
      'Official lab result to show buyers and customs',
      'Reduces rejection risk at destination countries',
      'Builds buyer confidence in product quality',
      'Ensures compliance with local regulations',
    ],
    pros: [
      'Specifically designed for China export requirements',
      'Covers key safety risks required by export markets',
      'Reduces rejection risk at destination countries',
      'Builds buyer confidence in global markets',
    ],
    cons: [
      'Only applicable to China and specific markets',
      'Higher cost than general tests',
      'Limited value for domestic sales only',
    ],
    packages: [
      {
        id: 'basic-yellow-2',
        name: 'Basic yellow 2',
        price: 3785,
        description: '5 kg',
      },
      {
        id: 'cadmium',
        name: 'Cadmium',
        price: 2100,
        description: '5 kg',
        isFeatured: true,
      },
    ],
  },
  {
    id: 'cadmium',
    name: 'Cadmium',
    description: 'Heavy metal testing and analysis',
    icon: <FlaskConical className='size-6 text-purple-600' />,
    turnaroundTime: '5 Days',
    what: 'Cadmium Testing - Test the cadmium level in your products to ensure they meet international standards and are safe for consumption.',
    how: 'We use advanced laboratory techniques to measure cadmium concentration levels in various sample types including water, soil, and agricultural products.',
    benefits: [
      'Detects cadmium contamination accurately',
      'Required by importing countries for compliance',
      'Protects consumers from heavy metal exposure',
      'Useful for risk assessment of soil and crops',
    ],
    pros: [
      'Detects cadmium contamination accurately',
      'Required by some importing countries',
      'Protects consumers from heavy metal exposure',
      'Useful for risk assessment of soil and crops',
    ],
    cons: [
      'Tests only one parameter (Cd)',
      'May require additional tests for full compliance',
      'Extra cost if combined with other services',
    ],
    packages: [
      {
        id: 'water',
        name: 'Water',
        price: 500,
        description: '500 ml',
      },
      {
        id: 'soil',
        name: 'Soil',
        price: 500,
        description: '1 kg',
      },
      {
        id: 'leaves',
        name: 'Leaves',
        price: 500,
        description: '500 g',
      },
      {
        id: 'flowers',
        name: 'Flowers',
        price: 500,
        description: '500 g',
      },
      {
        id: 'fertilizer',
        name: 'Fertilizer',
        price: 500,
        description: '200-500 g',
      },
    ],
  },
  {
    id: 'general-fruits',
    name: 'General Fruits',
    description: 'Standard fruit quality testing',
    icon: <Apple className='size-6 text-blue-600' />,
    turnaroundTime: '3-5 Days',
    what: 'General Fruits Testing - Test your fruits to ensure they meet international quality and safety standards for export and domestic sales.',
    how: 'We perform comprehensive quality and pesticide residue testing on various fruit types to verify they are safe and meet buyer requirements.',
    benefits: [
      'Lab report confirming pesticide safety levels',
      'Suitable for many crop types',
      'Lower cost compared to specialized tests',
      'Good for both domestic and export sales',
    ],
    pros: [
      'Suitable for many crop types',
      'Lower cost compared to specialized tests',
      'Good for basic safety and quality checks',
      'Flexible for domestic and some export uses',
    ],
    cons: [
      'Not tailored to specific high-risk crops',
      'May not meet strict export requirements',
      'Limited coverage of advanced contaminants',
    ],
    packages: [
      {
        id: 'durian',
        name: 'Durian',
        price: 1200,
        description: 'Premium fruit testing',
      },
      {
        id: 'longan',
        name: 'Longan',
        price: 1000,
        description: 'Quality assurance',
      },
      {
        id: 'mangosteen',
        name: 'Mangosteen',
        price: 1100,
        description: 'Complete analysis',
      },
      {
        id: 'rambutan',
        name: 'Rambutan',
        price: 900,
        description: 'Safety testing',
      },
    ],
  },
];

/**
 * ServiceDetailPopover - Service details shown in a popover
 */
const ServiceDetailPopover = ({ service }: { service: Service }) => {
  return (
    <Popover>
      <PopoverTrigger
        onClick={(e) => e.stopPropagation()}
        className='inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer'
        render={<span />}
        nativeButton={false}
      >
        <Info className='size-4' />
        <span>Details</span>
      </PopoverTrigger>
      <PopoverContent
        side='right'
        sideOffset={8}
        className='w-96 max-h-[70vh] overflow-y-auto py-3 px-1'
      >
        <Card className='border-0 shadow-none py-0'>
          <CardHeader className='pb-0'>
            <CardTitle># What</CardTitle>
            <CardDescription className='leading-relaxed'>{service.what}</CardDescription>
          </CardHeader>

          <CardContent className='space-y-3'>
            <Separator />
            <div className='space-y-1'>
              <CardTitle># How</CardTitle>
              <CardDescription className='leading-relaxed'>{service.how}</CardDescription>
            </div>

            <Separator />
            <div className='space-y-1'>
              <CardTitle># Benefits</CardTitle>
              <ul className='space-y-0.5 p-2 rounded-md bg-background'>
                {service.benefits.map((benefit, idx) => (
                  <li
                    key={idx}
                    className='flex items-start gap-1.5 text-sm text-muted-foreground'
                  >
                    <Check className='size-3.5 text-emerald-600 shrink-0 mt-0.5' />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Separator />
            <div className='grid grid-cols-2 gap-3'>
              <div className='space-y-1'>
                <CardTitle className='flex items-center gap-1'>
                  <Check className='size-3.5 text-emerald-600' />
                  Pros
                </CardTitle>
                <ul className='space-y-0.5'>
                  {service.pros.map((pro, idx) => (
                    <li
                      key={idx}
                      className='flex items-start gap-1.5 text-sm text-muted-foreground'
                    >
                      <span className='text-emerald-600 font-bold'>•</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className='space-y-1'>
                <CardTitle className='flex items-center gap-1'>
                  <X className='size-3.5 text-red-500' />
                  Cons
                </CardTitle>
                <ul className='space-y-0.5'>
                  {service.cons.map((con, idx) => (
                    <li
                      key={idx}
                      className='flex items-start gap-1.5 text-sm text-muted-foreground'
                    >
                      <span className='text-red-500 font-bold'>•</span>
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </PopoverContent>
    </Popover>
  );
};

/**
 * ServiceCard - Compact service option with popover details
 */
const ServiceCard = ({
  service,
  isSelected,
  onClick,
}: {
  service: Service;
  isSelected: boolean;
  onClick: () => void;
}) => {
  return (
    <button
      type='button'
      onClick={onClick}
      className={cn(
        'w-full text-left transition-all duration-200',
        'p-3 rounded-lg border group',
        isSelected
          ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/30'
          : 'border-border hover:border-emerald-300 dark:hover:border-emerald-700 hover:bg-muted/50'
      )}
    >
      <span className='flex items-center gap-2.5'>
        <span
          className={cn(
            'p-1.5 rounded-md shrink-0 transition-colors',
            isSelected ? 'bg-emerald-100 dark:bg-emerald-900' : 'bg-muted'
          )}
        >
          {service.icon}
        </span>
        <span className='flex-1 min-w-0'>
          <span className='flex items-center gap-2'>
            <span className='font-semibold text-foreground text-base leading-tight'>
              {service.name}
            </span>
            {isSelected && <Check className='size-4 text-emerald-600 shrink-0' />}
          </span>
          <span className='text-sm text-muted-foreground mt-0.5 line-clamp-1 block'>
            {service.description}
          </span>
          <span className='text-sm text-muted-foreground flex items-center gap-1 mt-0.5'>
            <Timer className='size-3.5' />
            {service.turnaroundTime}
          </span>
        </span>
        <ServiceDetailPopover service={service} />
      </span>
    </button>
  );
};

/**
 * PackageOption - Individual package/plan option
 */
const PackageOption = ({
  pkg,
  isSelected,
  onClick,
}: {
  pkg: Package;
  isSelected: boolean;
  onClick: () => void;
}) => {
  return (
    <button
      type='button'
      onClick={onClick}
      className={cn(
        'w-full text-left transition-all duration-200',
        'p-3 rounded-lg border relative group overflow-visible',
        isSelected
          ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/30'
          : 'border-border hover:border-emerald-300 dark:hover:border-emerald-700 hover:bg-muted/50'
      )}
    >
      {pkg.isFeatured && (
        <span className='absolute -top-2.5 right-3 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow'>
          ★ FEATURED
        </span>
      )}
      <span className='flex items-center justify-between'>
        <span className='flex-1 min-w-0'>
          <span className='font-semibold text-foreground text-base block'>
            {pkg.name}
          </span>
          {pkg.description && (
            <span className='text-sm text-muted-foreground block'>{pkg.description}</span>
          )}
        </span>
        <span className='flex items-center gap-2 ml-3 shrink-0'>
          <span className='text-sm font-bold text-emerald-600'>
            ฿{pkg.price.toLocaleString()}
          </span>
          {isSelected && <Check className='size-3.5 text-emerald-600' />}
        </span>
      </span>
    </button>
  );
};

/**
 * SummaryPanel - Sticky right sidebar with selected items and total
 */
const SummaryPanel = ({
  selectedService,
  selectedPackage,
  onContinue,
}: {
  selectedService: Service | null;
  selectedPackage: Package | null;
  onContinue?: () => void;
}) => {
  const { control } = useFormContext<CentralLabApplicationData>();

  return (
    <Card size='sm' className='rounded-lg shadow-sm sticky top-12 h-fit py-0 gap-0'>
      <CardHeader>
        <CardTitle className='text-base font-semibold'>Summary</CardTitle>
      </CardHeader>
      <CardContent className='px-3 py-3 space-y-3'>
        {selectedService ? (
          <>
            <div className='space-y-2'>
              <p className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
                Selected Service
              </p>
              <div className='flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-900 rounded-md text-sm'>
                <div className='p-1 bg-muted rounded-lg'>{selectedService.icon}</div>
                <span className='font-medium text-foreground'>
                  {selectedService.name}
                </span>
              </div>
            </div>

            {selectedPackage ? (
              <>
                <div className='space-y-2'>
                  <p className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
                    Selected Package
                  </p>
                  <div className='p-2 bg-emerald-50 dark:bg-emerald-950/30 rounded-md border border-emerald-200 dark:border-emerald-800'>
                    <div className='flex items-center justify-between'>
                      <div className='flex items-center gap-2'>
                        <Check className='size-4 text-emerald-600 shrink-0' />
                        <span className='font-semibold text-foreground text-sm'>
                          {selectedPackage.name}
                        </span>
                      </div>
                      <span className='text-sm font-bold text-emerald-600'>
                        ฿{selectedPackage.price.toLocaleString()}
                      </span>
                    </div>
                    {selectedPackage.description && (
                      <p className='text-xs text-muted-foreground mt-1 ml-6'>
                        {selectedPackage.description}
                      </p>
                    )}
                  </div>
                </div>

                <p className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
                  GAP Number
                </p>
                <p className='text-xs text-muted-foreground -mt-3'>
                  If your farm has a GAP number, enter it here
                </p>
                <MaskedInputController
                  name='step1ServiceSelection.gapNumber'
                  control={control}
                  component={MaskedGapNumberInput}
                />

                <div className='border-t pt-3'>
                  <div className='flex items-baseline justify-between'>
                    <span className='text-sm text-muted-foreground'>
                      Total Estimate Cost:
                    </span>
                    <span className='text-lg font-bold text-emerald-600'>
                      ฿{selectedPackage.price.toLocaleString()}
                    </span>
                  </div>
                </div>

                <Button
                  className='w-full flex items-center'
                  onClick={onContinue}
                  size='lg'
                  type='button'
                >
                  Continue
                  <ChevronRight className='size-4' />
                </Button>
              </>
            ) : (
              <div className='py-4 text-center'>
                <p className='text-muted-foreground text-sm'>
                  Select a package from the {selectedService.name} service to continue
                </p>
              </div>
            )}
          </>
        ) : (
          <div className='py-4 text-center'>
            <p className='text-muted-foreground text-sm'>
              Select a service to get started
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

/**
 * ServiceSelectionNew - Main component with improved UX
 */
interface ServiceSelectionNewProps {
  onCentralLabChange?: (labId: string) => void;
  onContinue?: () => void;
}

export const ServiceSelectionNew = ({
  onCentralLabChange,
  onContinue,
}: ServiceSelectionNewProps = {}) => {
  const [selectedCentralLabId, setSelectedCentralLabId] = useState<string | null>(null);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(null);

  const selectedCentralLab =
    CENTRAL_LABS.find((lab) => lab.id === selectedCentralLabId) || null;
  const availableServices = selectedCentralLab
    ? SERVICES.filter((s) => selectedCentralLab.serviceIds.includes(s.id))
    : SERVICES;

  const selectedService = SERVICES.find((s) => s.id === selectedServiceId) || null;
  const selectedPackage =
    selectedService?.packages.find((p) => p.id === selectedPackageId) || null;

  const handleCentralLabSelect = (labId: string) => {
    setSelectedCentralLabId(labId);
    setSelectedServiceId(null);
    setSelectedPackageId(null);
    onCentralLabChange?.(labId);
  };

  const handleServiceSelect = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setSelectedPackageId(null);
  };

  const handlePackageSelect = (packageId: string) => {
    setSelectedPackageId((prev) => (prev === packageId ? null : packageId));
  };

  return (
    <div className='p-2'>
      <div className='max-w-7xl mx-auto'>
        {/* Header */}
        <div className='mb-4'>
          <h1 className='text-xl text-primary font-bold'>Select Your Service</h1>
          <p className='text-muted-foreground text-sm'>
            Choose a central lab, select a testing service, and configure your packages
          </p>
        </div>

        {/* Central Lab Selection */}
        <div className='mb-4'>
          <h2 className='text-base font-semibold text-foreground mb-2'>
            Central Lab Branch
          </h2>
          <ul className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3 list-none p-0 m-0'>
            {CENTRAL_LABS.map((lab) => (
              <li key={lab.id}>
                <button
                  type='button'
                  onClick={() => handleCentralLabSelect(lab.id)}
                  className={cn(
                    'w-full h-auto py-3 px-6 border rounded-lg justify-start text-left cursor-pointer bg-transparent',
                    selectedCentralLabId === lab.id &&
                      'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 hover:bg-emerald-50'
                  )}
                >
                  <span className='flex items-center justify-between w-full'>
                    <span className='gap-1 flex flex-col'>
                      <span className='font-semibold text-foreground text-sm'>
                        {lab.name}
                      </span>
                      <span className='text-xs text-muted-foreground font-normal'>
                        {lab.serviceIds.length} service
                        {lab.serviceIds.length !== 1 ? 's' : ''} available
                      </span>
                    </span>
                    {selectedCentralLabId === lab.id && (
                      <Check className='size-3.5 text-emerald-600 shrink-0' />
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {!selectedCentralLabId ? (
          <div className='py-6 text-center rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600'>
            <p className='text-muted-foreground text-sm mb-0.5'>
              Please select a central lab branch to proceed
            </p>
            <p className='text-xs text-muted-foreground'>
              Choose a lab from the options above to view available services
            </p>
          </div>
        ) : (
          <div className='grid grid-cols-1 lg:grid-cols-6 gap-4'>
            {/* Left Column - Services and Packages */}
            <div className='lg:col-span-3 space-y-4'>
              {/* Services List */}
              <div>
                <h2 className='text-base font-semibold text-foreground mb-2'>
                  Available Services at {selectedCentralLab?.name}
                </h2>
                <div className='space-y-2'>
                  {availableServices.length === 0 ? (
                    <Card className='border-2 border-gray-200 dark:border-gray-700 rounded-xl'>
                      <CardContent className='p-6 text-center'>
                        <p className='text-muted-foreground'>
                          No services available at this central lab
                        </p>
                      </CardContent>
                    </Card>
                  ) : (
                    availableServices.map((service) => (
                      <ServiceCard
                        key={service.id}
                        service={service}
                        isSelected={selectedServiceId === service.id}
                        onClick={() => handleServiceSelect(service.id)}
                      />
                    ))
                  )}
                </div>
              </div>

              {/* Packages Section */}
              {selectedService && (
                <div className='animate-in fade-in slide-in-from-top-2 duration-300'>
                  <div className='flex items-center justify-between mb-2'>
                    <h2 className='text-base font-semibold text-foreground'>
                      Available Packages
                    </h2>
                    <span className='text-xs font-semibold text-muted-foreground bg-gray-200 dark:bg-gray-700 px-2 py-0.5 rounded-full'>
                      select one
                    </span>
                  </div>

                  <Card size='sm' className='rounded-lg py-0 gap-0'>
                    <CardHeader className='px-3 py-2 border-b [.border-b]:pb-2'>
                      <CardTitle className='text-sm font-semibold'>
                        {selectedService.name} - Packages
                      </CardTitle>
                    </CardHeader>
                    <CardContent className='px-3 py-3'>
                      <div className='grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pt-3'>
                        {selectedService.packages.map((pkg) => (
                          <PackageOption
                            key={pkg.id}
                            pkg={pkg}
                            isSelected={selectedPackageId === pkg.id}
                            onClick={() => handlePackageSelect(pkg.id)}
                          />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>

            {/* Right Column - Summary */}
            <div className='lg:col-span-3 mt-8'>
              <SummaryPanel
                selectedService={selectedService}
                selectedPackage={selectedPackage}
                onContinue={onContinue}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
