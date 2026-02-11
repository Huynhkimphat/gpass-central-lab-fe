import {
  Apple,
  BadgeCheck,
  Check,
  FlaskConical,
  Microscope,
  Ship,
  Star,
  Timer,
  X,
} from 'lucide-react';
import { useController, useFormContext } from 'react-hook-form';

import { SectionTitle } from '@/app/(form)/application/new/_components/section-title';
import { FEATURED_INFO } from '@/app/(form)/application/new/_lib/dummy-data';
import type { CentralLabApplicationData } from '@/app/(form)/application/new/_lib/schema';
import { labServiceOptions } from '@/app/(form)/application/new/_lib/utils';
import {
  CheckboxGroupController,
  FieldWrapper,
  InputController,
  MaskedInputController,
  RadioGroupController,
} from '@/components/form-controllers';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { FieldLabel } from '@/components/ui/field';
import { MaskedGapNumberInput } from '@/components/ui/masked-input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import { LabService, type ServiceInfo, SubPlan } from '@/types/central-lab-form';
import { formatNumber } from '@/utils/number';

/** Sum of prices for selected sub-plan ids for a given service */
const getTotalPriceForSubPlans = (service: ServiceInfo, subPlanIds: string[]): number =>
  service.subPlans
    .filter((p) => subPlanIds.includes(p.id))
    .reduce((sum, p) => sum + p.price, 0);

export const getServiceIcon = (service: LabService) => {
  switch (service) {
    case LabService.EXPORT_TO_CHINA:
      return <Ship className='size-5 text-green-600' />;
    case LabService.CADMIUM:
      return <FlaskConical className='size-5 text-purple-600' />;
    case LabService.GENERAL_FRUITS:
      return <Apple className='size-5 text-blue-600' />;
    default:
      return null;
  }
};

/**
 * ServiceList - Stunning vertical service cards with gradient accents
 */
const ServiceList = ({
  onServiceChange,
}: {
  onServiceChange: (serviceId: string) => void;
}) => {
  const { control, watch } = useFormContext<CentralLabApplicationData>();
  const selectedServiceId = watch('step1ServiceSelection.labService');

  const getServiceGradient = (service: LabService) => {
    switch (service) {
      case LabService.EXPORT_TO_CHINA:
        return 'from-green-500 to-emerald-600';
      case LabService.CADMIUM:
        return 'from-purple-500 to-violet-600';
      case LabService.GENERAL_FRUITS:
        return 'from-blue-500 to-cyan-600';
      default:
        return 'from-gray-500 to-slate-600';
    }
  };

  const getServiceDescription = (service: LabService) => {
    switch (service) {
      case LabService.EXPORT_TO_CHINA:
        return 'Comprehensive testing for China export standards';
      case LabService.CADMIUM:
        return 'Heavy metal testing and analysis';
      case LabService.GENERAL_FRUITS:
        return 'Standard fruit quality testing';
      default:
        return '';
    }
  };

  return (
    <div className='space-y-3 w-full'>
      <RadioGroupController
        name='step1ServiceSelection.labService'
        control={control}
        required
        className='flex flex-col gap-3 w-full'
        onAfterChange={onServiceChange}
      >
        {labServiceOptions.map((service) => {
          const isSelected = selectedServiceId === service.value;
          return (
            <FieldLabel
              key={service.value}
              className={cn(
                'relative group cursor-pointer transition-all duration-300 w-full',
                'hover:scale-[1.02] hover:shadow-lg',
                isSelected && 'scale-[1.02]'
              )}
            >
              <div
                className={cn(
                  'relative overflow-hidden rounded-xl border-2 transition-all duration-300 w-full',
                  isSelected
                    ? 'border-primary shadow-lg shadow-primary/20'
                    : 'border-border hover:border-primary/30'
                )}
              >
                {/* Gradient header */}
                <div
                  className={cn(
                    'relative bg-gradient-to-br p-3 flex flex-col gap-2',
                    getServiceGradient(service.value)
                  )}
                >
                  {/* Decorative circles */}
                  <div className='absolute top-1 right-1 size-12 bg-white/10 rounded-full blur-xl' />
                  <div className='absolute -bottom-2 -left-2 size-14 bg-white/10 rounded-full blur-xl' />

                  {/* Icon and Selection */}
                  <div className='relative z-10 flex items-center justify-between'>
                    <div
                      className={cn(
                        'p-2 rounded-lg bg-white/95 backdrop-blur-sm shadow-md',
                        'group-hover:scale-110 transition-transform duration-300'
                      )}
                    >
                      {getServiceIcon(service.value)}
                    </div>

                    {/* Selection indicator */}
                    {isSelected && (
                      <div className='bg-white rounded-full p-1 shadow-lg'>
                        <Check className='size-4 text-green-600' />
                      </div>
                    )}
                  </div>

                  {/* Service name and description */}
                  <div className='relative z-10'>
                    <h3 className='text-white font-bold text-sm leading-tight drop-shadow-sm'>
                      {service.label}
                    </h3>
                    <p className='text-white/90 text-[10px] mt-0.5 font-medium line-clamp-2'>
                      {getServiceDescription(service.value)}
                    </p>
                  </div>
                </div>

                {/* Bottom section with service info */}
                <div className='px-3 py-2 bg-card'>
                  <div className='flex flex-col gap-1.5'>
                    <div className='flex items-center gap-1.5'>
                      <Timer className='size-3 text-muted-foreground' />
                      <span className='text-[10px] text-muted-foreground font-medium'>
                        {service.testingTime || '7-10 Days'}
                      </span>
                    </div>
                    <div
                      className={cn(
                        'text-[10px] font-semibold transition-colors text-center py-0.5 rounded',
                        isSelected
                          ? 'text-primary bg-primary/10'
                          : 'text-muted-foreground'
                      )}
                    >
                      {isSelected ? '✓ Selected' : 'Click to select'}
                    </div>
                  </div>
                </div>

                {/* Selected highlight bar */}
                {isSelected && (
                  <div className='absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-green-400 to-primary animate-pulse' />
                )}
              </div>

              <RadioGroupItem value={service.value} className='sr-only' />
            </FieldLabel>
          );
        })}
      </RadioGroupController>
    </div>
  );
};

/**
 * SingleSelectSubPlans - Handles single-select sub-plans using RadioGroupController
 */
const SingleSelectSubPlans = ({
  service,
  onSubPlansChange,
}: {
  service: ServiceInfo;
  onSubPlansChange: (subPlanIds: string[]) => void;
}) => {
  const { watch } = useFormContext<CentralLabApplicationData>();
  const selectedSubPlans = watch('step1ServiceSelection.subPlans') || [];
  const selectedValue = selectedSubPlans[0] || '';

  const {
    field,
    fieldState: { error },
  } = useController({
    name: 'step1ServiceSelection.subPlans' as const,
  });

  const handleValueChange = (value: string) => {
    const newValue = [value];
    field.onChange(newValue);
    onSubPlansChange(newValue);
  };

  return (
    <FieldWrapper error={error?.message} invalid={!!error}>
      <RadioGroup
        name={field.name}
        value={selectedValue}
        onValueChange={handleValueChange}
        onBlur={field.onBlur}
        className='grid grid-cols-1 gap-1.5'
      >
        {service.subPlans.map((plan, index) => {
          const isSelected = selectedSubPlans.includes(plan.id);
          return (
            <FieldLabel
              key={plan.id}
              className={cn(
                'group relative flex items-center justify-between p-2.5 rounded-lg border-2 transition-all cursor-pointer',
                'hover:shadow-md hover:scale-[1.01]',
                isSelected
                  ? 'border-primary bg-gradient-to-r from-primary/5 to-green-50/50 dark:from-primary/10 dark:to-primary/5 shadow-sm'
                  : 'border-border bg-card hover:border-primary/40'
              )}
              style={{
                animationDelay: `${index * 50}ms`,
              }}
            >
              {/* Left side - Radio and name */}
              <div className='flex items-center gap-2.5 flex-1'>
                <RadioGroupItem
                  value={plan.id}
                  className={cn(
                    'size-4 border-2 transition-all',
                    isSelected && 'border-primary text-primary'
                  )}
                />
                <div className='flex flex-col gap-0'>
                  <span className='text-xs font-semibold text-foreground leading-tight'>
                    {plan.name}
                  </span>
                  {plan.sampleQuantity && (
                    <span className='text-[10px] text-muted-foreground leading-tight'>
                      {plan.sampleQuantity} {plan.unit || 'kg'}
                    </span>
                  )}
                </div>
              </div>

              {/* Right side - Price badge */}
              <div
                className={cn(
                  'px-2.5 py-1 rounded-md font-bold text-xs transition-all',
                  isSelected
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary'
                )}
              >
                ฿{formatNumber(plan.price)}
              </div>

              {/* Selected indicator */}
              {isSelected && (
                <div className='absolute -top-0.5 -right-0.5 bg-primary rounded-xl w-auto p-0.5 shadow-md'>
                  <Check className='size-2.5 text-primary-foreground' />
                </div>
              )}
            </FieldLabel>
          );
        })}
      </RadioGroup>
    </FieldWrapper>
  );
};

/**
 * SubPlanSelection - Displays sub-plans for the current service
 */
const SubPlanSelection = ({
  service,
  onSubPlansChange,
}: {
  service: ServiceInfo;
  onSubPlansChange: (subPlanIds: string[]) => void;
}) => {
  const { control } = useFormContext<CentralLabApplicationData>();

  return (
    <>
      <div className='flex items-center justify-between mb-2 pb-1.5 border-b border-border/50'>
        <div className='flex items-center gap-1.5'>
          <div className='size-1.5 rounded-full bg-primary animate-pulse' />
          <h4 className='text-[11px] font-bold text-foreground uppercase tracking-wider'>
            Available Plans
          </h4>
        </div>
        <span className='text-[9px] text-muted-foreground font-medium px-1.5 py-0.5 bg-muted rounded-full'>
          {service.selectionType === 'multi' ? '✓ Multi-select' : '• Single choice'}
        </span>
      </div>

      <div className='max-h-64 overflow-y-auto pr-1 space-y-1.5'>
        {service.selectionType === 'multi' ? (
          <CheckboxGroupController
            name='step1ServiceSelection.subPlans'
            control={control}
            className='grid grid-cols-1 gap-1.5'
            onAfterChange={onSubPlansChange}
          >
            {({ value, onChange }) =>
              service.subPlans.map((plan, index) => {
                const isSelected = value?.includes(plan.id);
                return (
                  <div
                    key={plan.id}
                    className={cn(
                      'group relative flex items-center justify-between p-2.5 rounded-lg border-2 transition-all cursor-pointer',
                      'hover:shadow-md hover:scale-[1.01]',
                      isSelected
                        ? 'border-primary bg-gradient-to-r from-primary/5 to-green-50/50 dark:from-primary/10 dark:to-primary/5 shadow-sm'
                        : 'border-border bg-card hover:border-primary/40'
                    )}
                    onClick={() => onChange(plan.id, !value?.includes(plan.id))}
                    style={{
                      animationDelay: `${index * 50}ms`,
                    }}
                  >
                    {/* Left side - Checkbox and name */}
                    <div className='flex items-center gap-2.5 flex-1'>
                      <Checkbox
                        value={plan.id}
                        checked={isSelected}
                        onCheckedChange={(checked) =>
                          onChange(plan.id, checked as boolean)
                        }
                        className={cn(
                          'size-4 border-2 transition-all',
                          isSelected &&
                            'data-[state=checked]:bg-primary data-[state=checked]:border-primary'
                        )}
                      />
                      <div className='flex flex-col gap-0'>
                        <span className='text-xs font-semibold text-foreground leading-tight'>
                          {plan.name}
                        </span>
                        {plan.sampleQuantity && (
                          <span className='text-[10px] text-muted-foreground leading-tight'>
                            {plan.sampleQuantity} {plan.unit || 'kg'}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Right side - Price badge */}
                    <div
                      className={cn(
                        'px-2.5 py-1 rounded-md font-bold text-xs transition-all',
                        isSelected
                          ? 'bg-primary text-primary-foreground shadow-sm'
                          : 'bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary'
                      )}
                    >
                      ฿{formatNumber(plan.price)}
                    </div>

                    {/* Selected indicator */}
                    {isSelected && (
                      <div className='absolute -top-0.5 -right-0.5 bg-primary rounded-full p-0.5 shadow-md'>
                        <Check className='size-2.5 text-primary-foreground' />
                      </div>
                    )}
                  </div>
                );
              })
            }
          </CheckboxGroupController>
        ) : (
          <SingleSelectSubPlans service={service} onSubPlansChange={onSubPlansChange} />
        )}
      </div>
    </>
  );
};

/**
 * FeaturedInfo - Compact highlight information for the selected service
 */
const FeaturedItem = ({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string | string[];
}) => {
  return (
    <div className='space-y-1'>
      <div className='flex items-center gap-2 text-xs font-bold text-foreground uppercase tracking-wide'>
        {icon}
        {title}
      </div>
      {Array.isArray(description) ? (
        <ul className='list-disc list-inside text-muted-foreground text-xs leading-relaxed space-y-0.5 ml-6'>
          {description.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className='text-muted-foreground text-xs leading-relaxed'>{description}</p>
      )}
    </div>
  );
};

const mapFeaturedItemIcon = (index: number) => {
  switch (index) {
    case 0:
    case 1:
      return <Microscope className='size-3.5' />;
    case 2:
      return <BadgeCheck className='size-3.5 text-primary' />;
    case 3:
      return <X className='size-3.5 text-destructive' />;
  }
};

const FeaturedInfo = ({ serviceId }: { serviceId: LabService }) => {
  const info = FEATURED_INFO[serviceId];
  if (!info) return null;

  return (
    <div className='relative rounded-lg p-4 mb-4 border border-primary/30 bg-primary/5'>
      {/* Badge */}
      <div className='absolute -top-2.5 right-4 bg-secondary text-white text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-sm border border-white whitespace-nowrap'>
        <Star className='size-3 fill-white' />
        {info.percentage}
      </div>

      <div className='flex gap-3 items-center mb-3'>
        <div className='bg-background p-2.5 rounded-lg shadow-sm border border-primary/20 shrink-0'>
          {getServiceIcon(serviceId)}
        </div>
        <div>
          <h3 className='text-base font-semibold text-foreground leading-tight'>
            {info.title}
          </h3>
          <p className='text-muted-foreground text-xs mt-1 leading-relaxed'>
            {info.description}
          </p>
        </div>
      </div>

      <div className='grid grid-cols-2 gap-3'>
        {info.featuredItems.map((item, index) => (
          <FeaturedItem
            key={item.title}
            icon={mapFeaturedItemIcon(index)}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
};

/**
 * ServiceSummary - Summary card showing inputs and total cost
 */
const ServiceSummary = ({
  serviceId,
  serviceLabel,
  totalPrice,
  selectedCount,
  unit = 'kg',
}: {
  serviceId: LabService;
  serviceLabel: string;
  totalPrice: number;
  selectedCount: number;
  unit?: string;
}) => {
  const { control } = useFormContext<CentralLabApplicationData>();
  return (
    <Card className='border-none shadow overflow-hidden p-0 gap-0'>
      <div className='bg-primary px-4 py-1.5'>
        <h4 className='text-primary-foreground text-sm font-semibold flex items-center gap-2'>
          <Check className='size-4' /> Service Summary
        </h4>
      </div>
      <CardContent className='p-4'>
        <FeaturedInfo serviceId={serviceId} />
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4'>
          <InputController
            name='step1ServiceSelection.sampleName'
            control={control}
            label='Sample Name'
            readOnly
            className='bg-muted pointer-events-none'
          />
          <InputController
            name='step1ServiceSelection.sampleQuantity'
            control={control}
            label={`Quantity (${unit})`}
            className='bg-muted pointer-events-none text-center'
            type='number'
            readOnly
          />
          <MaskedInputController
            name='step1ServiceSelection.gapNumber'
            control={control}
            component={MaskedGapNumberInput}
            label='GAP Number'
          />
        </div>

        <div className='pt-3 border-t border-primary/10 flex flex-wrap items-end justify-between gap-2'>
          <div className='text-muted-foreground text-xs'>
            <span className='font-medium'>{selectedCount}</span> sub-plans selected for
            <span className='font-semibold text-primary ml-1'>{serviceLabel}</span>
          </div>
          <div className='flex items-end gap-1.5'>
            <span className='text-muted-foreground text-xs font-medium'>
              Total Estimate Cost:
            </span>
            <span className='text-2xl font-medium tracking-wider text-primary'>
              ฿{formatNumber(totalPrice)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const ServiceDetails = ({
  service,
  onSubPlansChange,
}: {
  service: ServiceInfo;
  onSubPlansChange: (subPlanIds: string[]) => void;
}) => {
  return (
    <Card className='overflow-hidden border-2 border-primary/20 shadow-lg bg-gradient-to-br from-card to-card/50'>
      <CardHeader className='pb-3 pt-4 px-5 bg-gradient-to-r from-primary/5 to-transparent border-b border-primary/10'>
        <div className='flex justify-between items-start gap-3'>
          <div className='space-y-1'>
            <div className='flex items-center gap-2'>
              <div className='p-1.5 rounded-lg bg-primary/10'>
                <Microscope className='size-4 text-primary' />
              </div>
              <CardTitle className='text-base font-bold text-foreground'>
                {service.label}
              </CardTitle>
            </div>
            <CardDescription className='text-xs text-muted-foreground leading-relaxed ml-7'>
              {service.description}
            </CardDescription>
          </div>
          <div className='flex items-center gap-1.5 text-primary bg-primary/10 px-3 py-1.5 rounded-full border border-primary/30 shrink-0 shadow-sm'>
            <Timer className='size-3.5' />
            <span className='text-xs font-bold'>{service.testingTime}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className='pt-4 px-5 pb-5'>
        <SubPlanSelection service={service} onSubPlansChange={onSubPlansChange} />
      </CardContent>
    </Card>
  );
};

/**
 * ServiceSection - Main component assembling the selection flow
 */
export const ServiceSectionNew = () => {
  const { watch, setValue } = useFormContext<CentralLabApplicationData>();

  const selectedServiceId = watch('step1ServiceSelection.labService');
  const selectedSubPlans = watch('step1ServiceSelection.subPlans') || [];

  const currentService = labServiceOptions.find((s) => s.value === selectedServiceId);

  const populateSampleData = (selectedSubPlan: SubPlan, currentService: ServiceInfo) => {
    if (!selectedSubPlan) return;
    setValue('step1ServiceSelection.sampleQuantity', selectedSubPlan.sampleQuantity);
    setValue(
      'step1ServiceSelection.sampleName',
      currentService.value === LabService.EXPORT_TO_CHINA
        ? 'Durian check'
        : selectedSubPlan.name
    );
  };

  const handleSubPlansChange = (subPlanIds: string[]) => {
    if (!currentService) return;
    const newTotal = getTotalPriceForSubPlans(currentService, subPlanIds);
    setValue('step1ServiceSelection.serviceTotalPrice', newTotal, {
      shouldValidate: false,
    });

    const selectedSubPlan = currentService.subPlans.find((p) =>
      subPlanIds.includes(p.id)
    );
    if (selectedSubPlan) {
      populateSampleData(selectedSubPlan, currentService);
    }
  };

  const handleServiceChange = (serviceId: string) => {
    const service = labServiceOptions.find((s) => s.value === serviceId);
    if (!service) return;

    let newSubPlanIds: string[];
    if (service.value === LabService.EXPORT_TO_CHINA) {
      newSubPlanIds = service.subPlans.map((p) => p.id);
    } else if (service.subPlans.length > 0) {
      newSubPlanIds = [service.subPlans[0].id];
    } else {
      newSubPlanIds = [];
    }

    setValue('step1ServiceSelection.subPlans', newSubPlanIds, {
      shouldValidate: false,
    });

    const newTotal = getTotalPriceForSubPlans(service, newSubPlanIds);
    setValue('step1ServiceSelection.serviceTotalPrice', newTotal, {
      shouldValidate: false,
    });

    const selectedSubPlan = service.subPlans.find((p) => newSubPlanIds.includes(p.id));
    if (selectedSubPlan) {
      populateSampleData(selectedSubPlan, service);
    }
  };

  const totalPrice =
    currentService?.subPlans
      .filter((p) => selectedSubPlans.includes(p.id))
      .reduce((sum, p) => sum + p.price, 0) || 0;

  const selectedSubPlan = currentService?.subPlans.find((p) =>
    selectedSubPlans.includes(p.id)
  );
  const selectedUnit = selectedSubPlan?.unit || 'kg';

  return (
    <div className='space-y-4'>
      <SectionTitle title='Service Selection' />

      {/* 30/70 Layout: Service selector (30%) | Details + Summary (70%) */}
      <div className='flex flex-col lg:flex-row gap-4 lg:gap-6'>
        {/* Left Column - Service Selection (30%) */}
        <div className='w-full lg:w-[30%] shrink-0'>
          <ServiceList onServiceChange={handleServiceChange} />
        </div>

        {/* Right Column - Details + Summary (70%) */}
        {currentService && (
          <div className='flex-1 lg:w-[70%]'>
            <div className='animate-in fade-in duration-200 flex flex-col gap-4'>
              <ServiceDetails
                service={currentService}
                onSubPlansChange={handleSubPlansChange}
              />

              <ServiceSummary
                serviceId={currentService.value}
                serviceLabel={currentService.label}
                totalPrice={totalPrice}
                selectedCount={selectedSubPlans.length}
                unit={selectedUnit}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
