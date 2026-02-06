import {
  Apple,
  BadgeCheck,
  Check,
  CheckCircle2,
  FileText,
  FlaskConical,
  Globe,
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
  NumberFieldController,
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
 * ServiceList - Left column component for selecting the main lab service
 */
const ServiceList = ({
  onServiceChange,
}: {
  onServiceChange: (serviceId: string) => void;
}) => {
  const { control, watch } = useFormContext<CentralLabApplicationData>();
  const selectedServiceId = watch('step1ServiceSelection.labService');

  return (
    <RadioGroupController
      name='step1ServiceSelection.labService'
      control={control}
      required
      className='flex flex-col gap-3'
      onAfterChange={onServiceChange}
    >
      {labServiceOptions.map((service) => (
        <FieldLabel
          key={service.value}
          className={cn(
            'relative w-full flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 hover:shadow-md',
            selectedServiceId === service.value
              ? 'border-primary bg-primary/20 shadow-sm'
              : 'bg-background hover:border-primary'
          )}
        >
          <div
            className={cn(
              'p-2.5 rounded-lg',
              selectedServiceId === service.value
                ? 'bg-primary/20 dark:bg-primary'
                : 'bg-accent dark:bg-accent'
            )}
          >
            {getServiceIcon(service.value)}
          </div>
          <div className='flex-1'>
            <span
              className={cn(
                'block font-bold',
                selectedServiceId === service.value
                  ? 'text-primary'
                  : 'text-accent-foreground'
              )}
            >
              {service.label}
            </span>
          </div>
          <RadioGroupItem value={service.value} className='sr-only' />
          {selectedServiceId === service.value && (
            <div className='absolute right-4 top-1/2 -translate-y-1/2'>
              <Check className='size-5 text-green-600' />
            </div>
          )}
        </FieldLabel>
      ))}
    </RadioGroupController>
  );
};

/**
 * SingleSelectSubPlans - Handles single-select sub-plans using RadioGroupController
 * Converts single string value to array format required by schema
 */
const SingleSelectSubPlans = ({
  service,
  onSubPlansChange,
}: {
  service: ServiceInfo;
  onSubPlansChange: (subPlanIds: string[]) => void;
}) => {
  const { control, watch } = useFormContext<CentralLabApplicationData>();
  const selectedSubPlans = watch('step1ServiceSelection.subPlans') || [];
  const selectedValue = selectedSubPlans[0] || '';

  const {
    field,
    fieldState: { error },
  } = useController({
    name: 'step1ServiceSelection.subPlans' as const,
    control,
  });

  const handleValueChange = (value: string) => {
    // Convert single value to array format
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
        className='flex items-center justify-between flex-wrap gap-y-4'
      >
        {service.subPlans.map((plan) => (
          <FieldLabel
            key={plan.id}
            className={cn(
              'w-full md:w-[48%] flex items-center justify-between p-3 rounded-lg border-2 transition-all cursor-pointer',
              selectedSubPlans.includes(plan.id)
                ? 'border-green-600 bg-green-50'
                : 'border-border bg-background hover:border-slate-300'
            )}
          >
            <div className='flex items-center gap-3'>
              <RadioGroupItem value={plan.id} className='size-4' />
              <span className='text-sm font-medium text-foreground'>{plan.name}</span>
            </div>
            <span className='text-sm font-bold text-primary'>
              ฿{formatNumber(plan.price)}
            </span>
          </FieldLabel>
        ))}
      </RadioGroup>
    </FieldWrapper>
  );
};

/**
 * SubPlanSelection - Displays sub-plans (checkboxes or radio buttons) for the current service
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
      <div className='flex items-center justify-between mb-2 mt-3'>
        <h4 className='text-sm font-bold text-foreground uppercase tracking-wide'>
          Available Plans
        </h4>
        <span className='text-xs text-muted-foreground italic'>
          {service.selectionType === 'multi'
            ? 'You can select multiple'
            : 'Select only one'}
        </span>
      </div>

      <div className='max-h-64 overflow-y-auto'>
        {service.selectionType === 'multi' ? (
          <CheckboxGroupController
            name='step1ServiceSelection.subPlans'
            control={control}
            className='grid grid-cols-1 sm:grid-cols-2 gap-3'
            onAfterChange={onSubPlansChange}
          >
            {({ value, onChange }) =>
              service.subPlans.map((plan) => (
                <div
                  key={plan.id}
                  className={cn(
                    'flex items-center justify-between p-3 rounded-lg border-2 transition-all cursor-pointer',
                    value?.includes(plan.id)
                      ? 'border-primary bg-green-50 dark:bg-background'
                      : 'border-border bg-background hover:border-primary'
                  )}
                  onClick={() => onChange(plan.id, !value?.includes(plan.id))}
                >
                  <div className='flex items-center gap-3'>
                    <Checkbox
                      value={plan.id}
                      checked={value?.includes(plan.id)}
                      onCheckedChange={(checked) => onChange(plan.id, checked as boolean)}
                      className='data-checked:bg-primary data-checked:text-primary-foreground'
                    />
                    <span className='text-sm font-medium text-foreground'>
                      {plan.name}
                    </span>
                  </div>
                  <span className='text-sm font-bold text-primary'>
                    ฿{formatNumber(plan.price)}
                  </span>
                </div>
              ))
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
 * FeaturedInfo - Displays highlight information for the selected service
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
    <div className='space-y-2 md:space-y-3'>
      <div className='flex items-center gap-2 md:gap-2.5 text-xs font-black text-foreground uppercase tracking-widest'>
        {icon}
        {title}
      </div>
      {Array.isArray(description) ? (
        <div className='ml-7'>
          <ul className='list-disc list-outside text-muted-foreground text-sm leading-relaxed space-y-1'>
            {description.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : (
        <p className='text-muted-foreground text-sm leading-relaxed'>{description}</p>
      )}
    </div>
  );
};

const mapFeaturedItemIcon = (index: number) => {
  switch (index) {
    case 0:
    case 1:
      return <Microscope className='size-4' />;
    case 2:
      return <BadgeCheck className='size-4 text-primary' />;
    case 3:
      return <X className='size-4 text-destructive' />;
  }
};
const FeaturedInfo = ({ serviceId }: { serviceId: LabService }) => {
  const info = FEATURED_INFO[serviceId];
  if (!info) return null;

  return (
    <div className='relative rounded-xl p-6 mb-8 border-2 border-primary/50'>
      {/* Badge */}
      <div className='absolute -top-3 right-4 md:right-8 bg-secondary text-white text-xs font-bold px-3 py-1 md:px-4 md:py-1.5 rounded-full flex items-center gap-1.5 shadow-lg border-2 border-white whitespace-nowrap'>
        <Star className='size-3.5 fill-white' />
        {info.percentage}
      </div>

      <div className='flex gap-4 md:gap-5 items-center mb-6 md:mb-8'>
        <div className='bg-background p-3 md:p-4 rounded-xl md:rounded-2xl shadow-sm border border-primary/20 shrink-0'>
          {getServiceIcon(serviceId)}
        </div>
        <div className=''>
          <h3 className='text-xl md:text-2xl font-bold text-foreground leading-tight'>
            {info.title}
          </h3>
          <p className='text-muted-foreground text-base mt-2 leading-relaxed'>
            {info.description}
          </p>
        </div>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8'>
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
 * ServiceSummary - The green summary card showing inputs and total cost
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
      <div className='bg-primary px-4 py-2'>
        <h4 className='text-primary-foreground text-lg font-bold flex items-center gap-2'>
          <Check className='size-6' /> Service Summary
        </h4>
      </div>
      <CardContent className='p-6'>
        <FeaturedInfo serviceId={serviceId} />
        <div className='grid grid-cols-1 md:grid-cols-5 gap-6 mb-6'>
          <div className='col-span-1 md:col-span-2'>
            <InputController
              name='step1ServiceSelection.sampleName'
              control={control}
              label='Sample Name'
              readOnly
              className='bg-muted pointer-events-none'
            />
          </div>
          <InputController
            name='step1ServiceSelection.sampleQuantity'
            control={control}
            label={`Quantity (${unit})`}
            className='bg-muted pointer-events-none text-center'
            type='number'
            readOnly
          />
          <div className='col-span-1 md:col-span-2'>
            <MaskedInputController
              name='step1ServiceSelection.gapNumber'
              control={control}
              component={MaskedGapNumberInput}
              label='GAP Number'
            />
          </div>
        </div>

        <div className='mt-8 pt-6 border-t border-primary/10 flex items-end justify-between'>
          <div className='text-muted-foreground text-sm'>
            <span className='font-medium'>{selectedCount}</span> sub-plans selected for
            <span className='font-bold text-primary ml-1'>{serviceLabel}</span>
          </div>
          <div className='flex items-end gap-2'>
            <span className='text-muted-foreground text-sm font-medium'>
              Total Estimate Cost:
            </span>
            <span className='text-3xl font-medium tracking-wider text-primary'>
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
    <>
      <Card className='overflow-hidden border-none shadow'>
        <CardHeader className='pb-4'>
          <div className='flex justify-between items-start'>
            <div className='space-y-1'>
              <CardTitle className='text-2xl font-bold text-foreground'>
                {service.label}
              </CardTitle>
              <CardDescription className='text-accent-foreground max-w-md'>
                {service.description}
              </CardDescription>
            </div>
            <div className='flex flex-col items-end'>
              <div className='flex items-center gap-2 text-primary bg-green-50 dark:bg-primary/20 px-3 py-1.5 rounded-full border border-primary/50'>
                <Timer className='size-4' />
                <span className='text-sm font-bold'>{service.testingTime}</span>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className='pt-0'>
          <SubPlanSelection service={service} onSubPlansChange={onSubPlansChange} />
        </CardContent>
      </Card>
    </>
  );
};

/**
 * ServiceSection - Main component assembling the selection flow
 */
export const ServiceSection = () => {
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
    <div className='space-y-6'>
      <SectionTitle title='Service Selection' />

      <div className='grid grid-cols-1 lg:grid-cols-12 gap-6 bg-neutral-100 dark:bg-neutral-900 rounded-xl p-4'>
        {/* Left Column */}
        <div
          className={cn(
            'lg:col-span-4 space-y-4 bg-background p-6 rounded-xl shadow',
            'animate-in fade-in slide-in-from-left-4 duration-300'
          )}
        >
          <ServiceList onServiceChange={handleServiceChange} />
        </div>

        {/* Right Column */}
        <div className='lg:col-span-8'>
          {currentService && (
            <div
              className={cn(
                'animate-in fade-in slide-in-from-right-4 duration-300',
                'flex flex-col md:flex-col-reverse gap-4'
              )}
            >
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
          )}
        </div>
      </div>
    </div>
  );
};
