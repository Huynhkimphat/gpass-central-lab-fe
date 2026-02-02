import { Apple, Check, FlaskConical, Info, Ship, Timer } from 'lucide-react';
import { useFormContext } from 'react-hook-form';

import type { CentralLabApplicationData } from '@/app/(form)/application/new/_lib/schema';
import { labServiceOptions } from '@/app/(form)/application/new/_lib/utils';
import {
  InputController,
  MaskedInputController,
  NumberFieldController,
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
import { LabService, type ServiceInfo } from '@/types/central-lab-form';
import { formatNumber } from '@/utils/number';

/** Sum of prices for selected sub-plan ids for a given service */
const getTotalPriceForSubPlans = (service: ServiceInfo, subPlanIds: string[]): number =>
  service.subPlans
    .filter((p) => subPlanIds.includes(p.id))
    .reduce((sum, p) => sum + p.price, 0);

/**
 * ServiceList - Left column component for selecting the main lab service
 */
const ServiceList = ({
  selectedServiceId,
  onServiceChange,
}: {
  selectedServiceId: string;
  onServiceChange: (value: string) => void;
}) => {
  const getServiceIcon = (service: LabService) => {
    switch (service) {
      case LabService.EXPORT_TO_CHINA:
        return <Ship className='size-5 text-blue-600' />;
      case LabService.CADMIUM:
        return <FlaskConical className='size-5 text-purple-600' />;
      case LabService.GENERAL_FRUITS:
        return <Apple className='size-5 text-red-600' />;
      default:
        return null;
    }
  };

  return (
    <>
      <p className='text-sm font-medium text-slate-500 mb-2 uppercase tracking-wider'>
        Choose Service
      </p>
      <RadioGroup
        value={selectedServiceId}
        onValueChange={onServiceChange}
        className='flex flex-col gap-3'
      >
        {labServiceOptions.map((service) => (
          <FieldLabel
            key={service.value}
            className={cn(
              'relative w-full flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 hover:shadow-md',
              selectedServiceId === service.value
                ? 'border-green-600 bg-green-50/50 shadow-sm'
                : 'border-slate-200 bg-white hover:border-slate-300'
            )}
          >
            <div
              className={cn(
                'p-2.5 rounded-lg',
                selectedServiceId === service.value ? 'bg-green-100' : 'bg-slate-100'
              )}
            >
              {getServiceIcon(service.value)}
            </div>
            <div className='flex-1'>
              <span
                className={cn(
                  'block font-bold',
                  selectedServiceId === service.value
                    ? 'text-green-900'
                    : 'text-slate-900'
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
      </RadioGroup>
    </>
  );
};

/**
 * SubPlanSelection - Displays sub-plans (checkboxes or radio buttons) for the current service
 */
const SubPlanSelection = ({ service }: { service: ServiceInfo }) => {
  const { watch, setValue } = useFormContext<CentralLabApplicationData>();
  const selectedSubPlans = watch('step1LabTestInformation.subPlans') || [];

  const handleToggleSubPlan = (planId: string) => {
    const newSubPlans = selectedSubPlans.includes(planId)
      ? selectedSubPlans.filter((id) => id !== planId)
      : [...selectedSubPlans, planId];
    setValue('step1LabTestInformation.subPlans', newSubPlans);
    const newTotal = getTotalPriceForSubPlans(service, newSubPlans);
    setValue('step1LabTestInformation.serviceTotalPrice', newTotal);
  };

  const handleSingleSubPlanChange = (planId: string) => {
    const newSubPlans = [planId];
    setValue('step1LabTestInformation.subPlans', newSubPlans);
    const newTotal = getTotalPriceForSubPlans(service, newSubPlans);
    setValue('step1LabTestInformation.serviceTotalPrice', newTotal);
  };

  return (
    <>
      <div className='flex items-center justify-between mb-2 mt-3'>
        <h4 className='text-sm font-bold text-slate-900 uppercase tracking-wide'>
          Available Plans
        </h4>
        <span className='text-xs text-slate-500 italic'>
          {service.selectionType === 'multi'
            ? 'You can select multiple'
            : 'Select only one'}
        </span>
      </div>

      <div className='max-h-64 overflow-y-auto'>
        {service.selectionType === 'multi' ? (
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
            {service.subPlans.map((plan) => (
              <div
                key={plan.id}
                className={cn(
                  'flex items-center justify-between p-3 rounded-lg border-2 transition-all cursor-pointer',
                  selectedSubPlans.includes(plan.id)
                    ? 'border-green-600 bg-green-50'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                )}
                onClick={() => handleToggleSubPlan(plan.id)}
              >
                <div className='flex items-center gap-3'>
                  <Checkbox checked={selectedSubPlans.includes(plan.id)} />
                  <span className='text-sm font-medium text-slate-700'>{plan.name}</span>
                </div>
                <span className='text-sm font-bold text-primary'>
                  ฿{formatNumber(plan.price)}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <RadioGroup
            value={selectedSubPlans[0] || ''}
            onValueChange={handleSingleSubPlanChange}
            className='flex items-center justify-between flex-wrap gap-y-4'
          >
            {service.subPlans.map((plan) => (
              <FieldLabel
                key={plan.id}
                className={cn(
                  'w-full md:w-[48%] flex items-center justify-between p-3 rounded-lg border-2 transition-all cursor-pointer',
                  selectedSubPlans.includes(plan.id)
                    ? 'border-green-600 bg-green-50'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                )}
              >
                <div className='flex items-center gap-3'>
                  <RadioGroupItem value={plan.id} className='size-4' />
                  <span className='text-sm font-medium text-slate-700'>{plan.name}</span>
                </div>
                <span className='text-sm font-bold text-primary'>
                  ฿{formatNumber(plan.price)}
                </span>
              </FieldLabel>
            ))}
          </RadioGroup>
        )}
      </div>
    </>
  );
};

/**
 * PlanSummary - The green summary card showing inputs and total cost
 */
const PlanSummary = ({
  serviceLabel,
  totalPrice,
  selectedCount,
}: {
  serviceLabel: string;
  totalPrice: number;
  selectedCount: number;
}) => {
  const { control } = useFormContext<CentralLabApplicationData>();

  return (
    <Card className='border-2 border-primary/20 bg-green-50/30 overflow-hidden p-0 gap-0'>
      <div className='bg-primary px-4 py-2'>
        <h4 className='text-white text-sm font-bold flex items-center gap-2'>
          <Check className='size-4' /> Plan Summary
        </h4>
      </div>
      <CardContent className='p-6'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-6'>
          <InputController
            name='step1LabTestInformation.sampleName'
            control={control}
            label='Sample Name'
            placeholder='e.g. Durian'
          />
          <NumberFieldController
            name='step1LabTestInformation.sampleQuantity'
            control={control}
            label='Quantity (KG)'
            className='bg-white'
            min={1}
          />
          <MaskedInputController
            name='step1LabTestInformation.gapNumber'
            control={control}
            component={MaskedGapNumberInput}
            label='GAP Number'
          />
        </div>

        <div className='mt-8 pt-6 border-t border-primary/10'>
          <div className='text-slate-800 text-sm'>
            <span className='font-medium'>{selectedCount}</span> sub-plans selected for
            <span className='font-bold text-slate-900 ml-1'>{serviceLabel}</span>
          </div>
          <div className='flex items-baseline gap-2'>
            <span className='text-slate-800 text-sm font-medium'>
              Total Estimate Cost:
            </span>
            <span className='text-3xl font-extrabold tracking-wider text-primary'>
              ฿{formatNumber(totalPrice)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const ServiceDetails = ({ service }: { service: ServiceInfo }) => {
  return (
    <>
      <Card className='overflow-hidden border-slate-200'>
        <CardHeader className='pb-4'>
          <div className='flex justify-between items-start'>
            <div className='space-y-1'>
              <CardTitle className='text-2xl font-bold text-slate-900'>
                {service.label}
              </CardTitle>
              <CardDescription className='text-slate-800 max-w-md'>
                {service.description}
              </CardDescription>
            </div>
            <div className='flex flex-col items-end'>
              <div className='flex items-center gap-2 text-primary bg-green-50 px-3 py-1.5 rounded-full border border-primary/50'>
                <Timer className='size-4' />
                <span className='text-sm font-bold'>{service.testingTime}</span>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className='pt-0'>
          <SubPlanSelection service={service} />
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

  const selectedServiceId = watch('step1LabTestInformation.labService');
  const selectedSubPlans = watch('step1LabTestInformation.subPlans') || [];

  const currentService = labServiceOptions.find((s) => s.value === selectedServiceId);

  const handleServiceChange = (value: string) => {
    const service = labServiceOptions.find((s) => s.value === value);
    if (!service) return;

    setValue('step1LabTestInformation.labService', value as LabService);

    // Set default sub-plans based on service type, then sync total from those
    let newSubPlanIds: string[];
    if (service.value === LabService.EXPORT_TO_CHINA) {
      newSubPlanIds = service.subPlans.map((p) => p.id);
    } else if (service.subPlans.length > 0) {
      newSubPlanIds = [service.subPlans[0].id];
    } else {
      newSubPlanIds = [];
    }
    setValue('step1LabTestInformation.subPlans', newSubPlanIds);
    const newTotal = getTotalPriceForSubPlans(service, newSubPlanIds);
    setValue('step1LabTestInformation.serviceTotalPrice', newTotal);
  };

  const totalPrice =
    currentService?.subPlans
      .filter((p) => selectedSubPlans.includes(p.id))
      .reduce((sum, p) => sum + p.price, 0) || 0;

  return (
    <div className='space-y-6'>
      <div className='flex items-center gap-3'>
        <div className='w-1 h-6 bg-primary rounded-full' />
        <h3 className='text-lg font-semibold text-slate-900'>
          Service Selection <span className='text-destructive'>*</span>
        </h3>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-12 gap-8'>
        {/* Left Column */}
        <div className='lg:col-span-4 space-y-4'>
          <ServiceList
            selectedServiceId={selectedServiceId}
            onServiceChange={handleServiceChange}
          />
        </div>

        {/* Right Column */}
        <div className='lg:col-span-8'>
          {currentService && (
            <div
              className={cn(
                'animate-in fade-in slide-in-from-right-4 duration-300',
                'flex flex-col md:flex-col-reverse gap-6'
              )}
            >
              <ServiceDetails service={currentService} />

              <PlanSummary
                serviceLabel={currentService.label}
                totalPrice={totalPrice}
                selectedCount={selectedSubPlans.length}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
