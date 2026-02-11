'use client';

import React from 'react';
import { useState } from 'react';

import { Apple, Check, ChevronRight, FlaskConical, Ship, Timer, X } from 'lucide-react';
import { useFormContext } from 'react-hook-form';

import { MaskedInputController } from '@/components/form-controllers/MaskedInputController';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MaskedGapNumberInput } from '@/components/ui/masked-input';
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
 * ServiceCard - Individual service option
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
      onClick={onClick}
      className={cn(
        'w-full text-left transition-all duration-200',
        'p-4 rounded-xl border-2 group',
        isSelected
          ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 shadow-md'
          : 'border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700 hover:bg-gray-50 dark:hover:bg-gray-900/50'
      )}
    >
      <div className='flex items-start justify-between mb-3'>
        <div className='flex items-start gap-3 flex-1'>
          <div
            className={cn(
              'p-2 rounded-lg shrink-0 transition-colors',
              isSelected
                ? 'bg-emerald-100 dark:bg-emerald-900'
                : 'bg-gray-100 dark:bg-gray-800'
            )}
          >
            {service.icon}
          </div>
          <div className='flex-1'>
            <h3 className='font-bold text-foreground text-base leading-tight'>
              {service.name}
            </h3>
            <p className='text-sm text-muted-foreground mt-1'>{service.description}</p>
          </div>
        </div>
        {isSelected && <Check className='size-5 text-emerald-600 shrink-0 ml-2 mt-1' />}
      </div>

      <div className='flex items-center gap-2 text-xs font-semibold text-muted-foreground group-hover:text-foreground transition-colors'>
        <Timer className='size-3.5' />
        <span>{service.turnaroundTime}</span>
      </div>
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
      onClick={onClick}
      className={cn(
        'w-full text-left transition-all duration-200',
        'p-4 rounded-xl border-2 relative group',
        isSelected
          ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/30'
          : 'border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700 hover:bg-gray-50 dark:hover:bg-gray-900/50'
      )}
    >
      {pkg.isFeatured && (
        <div className='absolute -top-3 right-4 bg-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow'>
          ★ FEATURED
        </div>
      )}

      <div className='flex items-start justify-between'>
        <div className='flex-1'>
          <h4 className='font-bold text-foreground text-base'>{pkg.name}</h4>
          {pkg.description && (
            <p className='text-sm text-muted-foreground mt-0.5'>{pkg.description}</p>
          )}
        </div>
        <div className='flex flex-col items-end ml-4'>
          <span className='text-lg font-bold text-emerald-600'>
            ฿{pkg.price.toLocaleString()}
          </span>
          {isSelected && <Check className='size-4 text-emerald-600 mt-1' />}
        </div>
      </div>
    </button>
  );
};

/**
 * DetailedInfo - Service details with What, How, Benefits, Pros, and Cons
 */
const DetailedInfo = ({ service }: { service: Service | null }) => {
  if (!service) return null;

  return (
    <Card className='border-2 border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden'>
      <CardHeader className='bg-gradient-to-r from-emerald-600 to-emerald-700 text-white p-4'>
        <CardTitle className='flex items-center gap-2 text-lg'>
          <Check className='size-5' />
          Service Details
        </CardTitle>
      </CardHeader>
      <CardContent className='p-6 space-y-6'>
        {/* What */}
        <div className='space-y-2'>
          <h3 className='font-bold text-foreground text-base flex items-center gap-2'>
            <div className='w-1 h-1 bg-emerald-600 rounded-full' />
            What
          </h3>
          <p className='text-sm text-muted-foreground leading-relaxed'>{service.what}</p>
        </div>

        {/* How */}
        <div className='space-y-2 border-t border-gray-200 dark:border-gray-700 pt-6'>
          <h3 className='font-bold text-foreground text-base flex items-center gap-2'>
            <div className='w-1 h-1 bg-emerald-600 rounded-full' />
            How
          </h3>
          <p className='text-sm text-muted-foreground leading-relaxed'>{service.how}</p>
        </div>

        {/* Benefits */}
        <div className='space-y-2 border-t border-gray-200 dark:border-gray-700 pt-6'>
          <h3 className='font-bold text-foreground text-base flex items-center gap-2'>
            <div className='w-1 h-1 bg-emerald-600 rounded-full' />
            Benefits
          </h3>
          <ul className='space-y-1.5'>
            {service.benefits.map((benefit, idx) => (
              <li
                key={idx}
                className='flex items-start gap-2 text-sm text-muted-foreground'
              >
                <Check className='size-4 text-emerald-600 shrink-0 mt-0.5' />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pros and Cons */}
        <div className='grid grid-cols-2 gap-4 border-t border-gray-200 dark:border-gray-700 pt-6'>
          <div className='space-y-2'>
            <h3 className='font-bold text-foreground text-base flex items-center gap-2'>
              <Check className='size-4 text-emerald-600' />
              Pros
            </h3>
            <ul className='space-y-1.5'>
              {service.pros.map((pro, idx) => (
                <li
                  key={idx}
                  className='flex items-start gap-2 text-xs text-muted-foreground'
                >
                  <span className='text-emerald-600 font-bold'>•</span>
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className='space-y-2'>
            <h3 className='font-bold text-foreground text-base flex items-center gap-2'>
              <X className='size-4 text-red-500' />
              Cons
            </h3>
            <ul className='space-y-1.5'>
              {service.cons.map((con, idx) => (
                <li
                  key={idx}
                  className='flex items-start gap-2 text-xs text-muted-foreground'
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
  );
};

/**
 * SummaryPanel - Sticky right sidebar with selected items and total
 */
const SummaryPanel = ({
  selectedService,
  selectedPackages,
}: {
  selectedService: Service | null;
  selectedPackages: Package[];
}) => {
  const { control } = useFormContext<CentralLabApplicationData>();
  const totalPrice = selectedPackages.reduce((sum, pkg) => sum + pkg.price, 0);

  return (
    <Card className='border-2 border-gray-200 dark:border-gray-700 rounded-xl shadow-lg sticky top-6 h-fit'>
      <CardHeader className='bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-t-lg p-4'>
        <CardTitle className='flex items-center gap-2 text-lg'>
          <Check className='size-5' />
          Summary
        </CardTitle>
      </CardHeader>
      <CardContent className='p-6 space-y-6'>
        {selectedService ? (
          <>
            <div className='space-y-3'>
              <p className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
                Selected Service
              </p>
              <div className='flex items-center gap-2 p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg border border-emerald-200 dark:border-emerald-800'>
                <div className='p-1.5 bg-white dark:bg-gray-800 rounded-lg'>
                  {selectedService.icon}
                </div>
                <span className='font-bold text-foreground text-sm'>
                  {selectedService.name}
                </span>
              </div>
            </div>

            {selectedPackages.length > 0 ? (
              <>
                <div className='space-y-3'>
                  <p className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
                    Selected Packages ({selectedPackages.length})
                  </p>
                  <div className='space-y-2 max-h-48 overflow-y-auto'>
                    {selectedPackages.map((pkg) => (
                      <div
                        key={pkg.id}
                        className='flex items-center justify-between p-2.5 bg-gray-50 dark:bg-gray-900 rounded-lg text-sm'
                      >
                        <span className='font-medium text-foreground'>{pkg.name}</span>
                        <span className='text-emerald-600 font-bold'>
                          ฿{pkg.price.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className='text-xs font-semibold text-muted-foreground uppercase tracking-wide'>
                    GAP Number
                  </p>
                  <p className='font-mono text-xs text-muted-foreground'>
                    If your farm has a GAP number, please enter it here
                  </p>
                  <MaskedInputController
                    name='step1ServiceSelection.gapNumber'
                    control={control}
                    component={MaskedGapNumberInput}
                  />
                </div>

                <div className='border-t border-gray-200 dark:border-gray-700 pt-4'>
                  <div className='flex items-baseline justify-between'>
                    <span className='text-sm text-muted-foreground'>
                      Total Estimate Cost:
                    </span>
                    <span className='text-3xl font-bold text-emerald-600'>
                      ฿{totalPrice.toLocaleString()}
                    </span>
                  </div>
                </div>

                <Button size='lg' className='w-full my-auto flex items-center'>
                  Continue
                  <ChevronRight className='size-4 mt-1' />
                </Button>
              </>
            ) : (
              <div className='py-8 text-center'>
                <p className='text-muted-foreground text-sm'>
                  Select packages from the {selectedService.name} service to continue
                </p>
              </div>
            )}
          </>
        ) : (
          <div className='py-8 text-center'>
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
}

export const ServiceSelectionNew = ({
  onCentralLabChange,
}: ServiceSelectionNewProps = {}) => {
  const [selectedCentralLabId, setSelectedCentralLabId] = useState<string | null>(null);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [selectedPackageIds, setSelectedPackageIds] = useState<string[]>([]);

  const selectedCentralLab =
    CENTRAL_LABS.find((lab) => lab.id === selectedCentralLabId) || null;
  const availableServices = selectedCentralLab
    ? SERVICES.filter((s) => selectedCentralLab.serviceIds.includes(s.id))
    : SERVICES;

  const selectedService = SERVICES.find((s) => s.id === selectedServiceId) || null;
  const selectedPackages = selectedService
    ? selectedService.packages.filter((p) => selectedPackageIds.includes(p.id))
    : [];

  const handleCentralLabSelect = (labId: string) => {
    setSelectedCentralLabId(labId);
    setSelectedServiceId(null);
    setSelectedPackageIds([]);
    onCentralLabChange?.(labId);
  };

  const handleServiceSelect = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setSelectedPackageIds([]); // Reset packages when changing service
  };

  const handlePackageToggle = (packageId: string) => {
    setSelectedPackageIds((prev) =>
      prev.includes(packageId)
        ? prev.filter((id) => id !== packageId)
        : [...prev, packageId]
    );
  };

  return (
    <div className='min-h-screen bg-gradient-to-br p-4'>
      <div className='max-w-7xl mx-auto'>
        {/* Header */}
        <div className='mb-8'>
          <h1 className='text-3xl lg:text-4xl font-bold text-foreground mb-2'>
            Select Your Service
          </h1>
          <p className='text-muted-foreground text-lg'>
            Choose a central lab, select a testing service, and configure your packages
          </p>
        </div>

        {/* Central Lab Selection */}
        <div className='mb-8'>
          <h2 className='text-lg font-bold text-foreground mb-4'>Central Lab Branch</h2>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
            {CENTRAL_LABS.map((lab) => (
              <button
                key={lab.id}
                onClick={() => handleCentralLabSelect(lab.id)}
                className={cn(
                  'p-4 rounded-lg border-2 transition-all text-left',
                  selectedCentralLabId === lab.id
                    ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/30'
                    : 'border-gray-200 dark:border-gray-700 hover:border-emerald-300'
                )}
              >
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='font-bold text-foreground'>{lab.name}</p>
                    <p className='text-sm text-muted-foreground'>
                      {lab.serviceIds.length} service
                      {lab.serviceIds.length !== 1 ? 's' : ''} available
                    </p>
                  </div>
                  {selectedCentralLabId === lab.id && (
                    <Check className='size-5 text-emerald-600 shrink-0' />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {!selectedCentralLabId ? (
          <div className='py-12 text-center rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600'>
            <p className='text-muted-foreground text-lg mb-2'>
              Please select a central lab branch to proceed
            </p>
            <p className='text-sm text-muted-foreground'>
              Choose a lab from the options above to view available services
            </p>
          </div>
        ) : (
          <div className='grid grid-cols-1 lg:grid-cols-5 gap-8'>
            {/* Left Column - Services and Packages */}
            <div className='lg:col-span-3 space-y-8'>
              {/* Services List */}
              <div>
                <h2 className='text-lg font-bold text-foreground mb-4'>
                  Available Services at {selectedCentralLab?.name}
                </h2>
                <div className='space-y-3'>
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
                <div className='animate-in fade-in slide-in-from-top-2 duration-300 space-y-8'>
                  <div>
                    <div className='flex items-center justify-between mb-4'>
                      <h2 className='text-lg font-bold text-foreground'>
                        Available Packages
                      </h2>
                      <span className='text-xs font-semibold text-muted-foreground bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded-full'>
                        select one
                      </span>
                    </div>

                    <Card className='border-2 border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden'>
                      <CardHeader className='bg-gray-100 dark:bg-gray-800 p-4 border-b border-gray-200 dark:border-gray-700'>
                        <CardTitle className='text-base'>
                          {selectedService.name} - Packages
                        </CardTitle>
                      </CardHeader>
                      <CardContent className='p-4'>
                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-96 overflow-y-auto'>
                          {selectedService.packages.map((pkg) => (
                            <PackageOption
                              key={pkg.id}
                              pkg={pkg}
                              isSelected={selectedPackageIds.includes(pkg.id)}
                              onClick={() => handlePackageToggle(pkg.id)}
                            />
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Detailed Info */}
                  <DetailedInfo service={selectedService} />
                </div>
              )}
            </div>

            {/* Right Column - Summary */}
            <div className='lg:col-span-2'>
              <SummaryPanel
                selectedService={selectedService}
                selectedPackages={selectedPackages}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
