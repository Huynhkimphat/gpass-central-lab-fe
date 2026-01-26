import {
  Apple,
  Box,
  Calendar,
  Check,
  Clock,
  Droplets,
  FlaskConical,
  Flower2,
  Headset,
  Layers,
  Leaf,
  Scale,
  Timer,
  Zap,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';

interface PricingSubItem {
  text: string;
  type: 'dot' | 'box' | 'tag';
}

interface PricingItem {
  no: string;
  testItem: {
    title: string;
    description?: string;
    subItems?: PricingSubItem[];
    highlight?: string;
  };
  sampleRequired: {
    text: string;
    subText?: string;
    icon: any;
    iconColor: string;
  };
  testingTime: {
    text: string;
    subText?: string;
    icon: any;
    iconColor: string;
  };
  price: string;
}

const pricingItems: PricingItem[] = [
  {
    no: '01',
    testItem: {
      title: 'Durian testing for result confirmation',
      description: '(ทุเรียนตรวจเพื่อทราบผล)',
      subItems: [
        { text: 'Basic Yellow 2: Peel Analysis', type: 'box' },
        { text: 'Cadmium: Flesh Content', type: 'box' },
      ],
    },
    sampleRequired: {
      text: '2-3 Fruits',
      subText: 'REPRESENTATIVE',
      icon: Apple,
      iconColor: 'bg-amber-100 text-amber-600',
    },
    testingTime: {
      text: '3 Hours',
      subText: 'EXPRESS SERVICE',
      icon: Zap,
      iconColor: 'bg-orange-100 text-orange-600',
    },
    price: '3,500',
  },
  {
    no: '02',
    testItem: {
      title: 'Cadmium in Water',
      description: '(Cadmium ในน้ำ)',
    },
    sampleRequired: {
      text: '500 ml',
      icon: Droplets,
      iconColor: 'bg-blue-100 text-blue-600',
    },
    testingTime: {
      text: '—',
      icon: Timer,
      iconColor: 'bg-slate-100 text-slate-300',
    },
    price: '500',
  },
  {
    no: '03',
    testItem: {
      title: 'Cadmium in Soil',
      description: '(Cadmium ในดิน)',
    },
    sampleRequired: {
      text: '1 kg',
      icon: Layers,
      iconColor: 'bg-[#7a5c4d]/10 text-[#7a5c4d]',
    },
    testingTime: {
      text: '—',
      icon: Timer,
      iconColor: 'bg-slate-100 text-slate-300',
    },
    price: '500',
  },
  {
    no: '04',
    testItem: {
      title: 'Cadmium in Leaves',
      description: '(Cadmium ในใบ)',
    },
    sampleRequired: {
      text: '500 g',
      icon: Leaf,
      iconColor: 'bg-emerald-100 text-emerald-600',
    },
    testingTime: {
      text: '—',
      icon: Timer,
      iconColor: 'bg-slate-100 text-slate-300',
    },
    price: '500',
  },
  {
    no: '05',
    testItem: {
      title: 'Cadmium in Flowers',
      description: '(Cadmium ในดอก)',
    },
    sampleRequired: {
      text: '500 g',
      icon: Flower2,
      iconColor: 'bg-pink-100 text-pink-500',
    },
    testingTime: {
      text: '—',
      icon: Timer,
      iconColor: 'bg-slate-100 text-slate-300',
    },
    price: '500',
  },
  {
    no: '06',
    testItem: {
      title: 'Cadmium in Fertilizer',
      description: '(Cadmium ในปุ๋ย)',
    },
    sampleRequired: {
      text: '200-500 g',
      icon: FlaskConical,
      iconColor: 'bg-purple-100 text-purple-500',
    },
    testingTime: {
      text: '—',
      icon: Timer,
      iconColor: 'bg-slate-100 text-slate-300',
    },
    price: '500',
  },
  {
    no: '07',
    testItem: {
      title: 'GMP certification inspection (durian)',
      description: '(ตรวจทุเรียนรับรองระบบ GMP)',
      subItems: [
        { text: 'Pesticide Multiresidue (4 Groups)', type: 'box' },
        { text: 'Specific Analysis: Ethephon & Prochloraz', type: 'box' },
      ],
    },
    sampleRequired: {
      text: '5 Fruits',
      icon: Box,
      iconColor: 'bg-orange-100 text-orange-600',
    },
    testingTime: {
      text: 'Call Now',
      subText: 'DYNAMIC TIMELINE',
      icon: Headset,
      iconColor: 'bg-indigo-100 text-indigo-600',
    },
    price: '7,490',
  },
  {
    no: '08',
    testItem: {
      title: 'GMP certification inspection',
      description: '(ตรวจทุเรียนรับรองระบบ GMP)',
      subItems: [
        { text: 'PESTICIDES (4G)', type: 'box' },
        { text: 'PROCHLORAZ', type: 'box' },
      ],
    },
    sampleRequired: {
      text: '—',
      icon: Box,
      iconColor: 'bg-slate-100 text-slate-200',
    },
    testingTime: {
      text: '5-7 Days',
      subText: 'STANDARD PROCESSING',
      icon: Calendar,
      iconColor: 'bg-cyan-100 text-cyan-600',
    },
    price: '5,885',
  },
  {
    no: '09',
    testItem: {
      title: 'General Fruits & Vegetables',
      description: '(ผัก ผลไม้ ทั่วไป)',
      highlight: 'INCLUDES: PESTICIDES (4 GROUPS)',
    },
    sampleRequired: {
      text: '—',
      icon: Scale,
      iconColor: 'bg-slate-100 text-slate-300',
    },
    testingTime: {
      text: '—',
      icon: Timer,
      iconColor: 'bg-slate-100 text-slate-200',
    },
    price: '3,745',
  },
];

export default function PricingPage() {
  return (
    <div className='p-6 md:p-10 w-full mx-auto'>
      <div className='bg-white rounded-xl shadow-sm border overflow-hidden'>
        <Table>
          <TableHeader className='bg-primary hover:bg-primary'>
            <TableRow className='hover:bg-transparent border-none'>
              <TableHead className='text-white font-bold h-16 text-center w-24'>
                NO.
              </TableHead>
              <TableHead className='text-white font-bold h-16 px-6'>
                TEST ITEM / METHODOLOGY
              </TableHead>
              <TableHead className='text-white font-bold h-16 px-6'>
                SAMPLE REQUIRED
              </TableHead>
              <TableHead className='text-white font-bold h-16 px-6'>
                TESTING TIME
              </TableHead>
              <TableHead className='text-white font-bold h-16 px-6 text-right'>
                PRICE (THB)
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pricingItems.map((item) => (
              <TableRow
                key={item.no}
                className='group hover:bg-slate-50/50 border-slate-100'
              >
                <TableCell className='text-center font-bold text-slate-800 py-6 align-top'>
                  {item.no}
                </TableCell>
                <TableCell className='py-6 px-6 align-top min-w-[300px]'>
                  <div className='flex flex-col gap-1.5'>
                    <div className='flex items-baseline gap-2'>
                      <span className='font-bold text-slate-800 text-lg'>
                        {item.testItem.title}
                      </span>
                      {item.testItem.description && (
                        <span className='text-slate-400 text-base'>
                          {item.testItem.description}
                        </span>
                      )}
                    </div>

                    {item.testItem.subItems && (
                      <div className='mt-2 flex flex-col gap-2'>
                        {item.testItem.subItems.some((s) => s.type === 'tag') ? (
                          <div className='flex flex-wrap gap-2'>
                            {item.testItem.subItems.map((sub, idx) => (
                              <Badge
                                key={idx}
                                variant='secondary'
                                className='bg-slate-100 text-slate-500 font-bold px-3 py-1 text-xs'
                              >
                                {sub.text}
                              </Badge>
                            ))}
                          </div>
                        ) : (
                          item.testItem.subItems.map((sub, idx) => (
                            <div key={idx} className='flex items-start gap-2'>
                              {sub.type === 'dot' && (
                                <div className='w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0' />
                              )}
                              {sub.type === 'box' && (
                                <div className='flex items-center gap-3 p-2 px-4 rounded-lg border border-slate-100 bg-white shadow-sm w-[80%]'>
                                  <div className='w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center shrink-0'>
                                    <Check className='w-3 h-3 text-white' />
                                  </div>
                                  <span className='text-sm text-slate-500'>
                                    {sub.text}
                                  </span>
                                </div>
                              )}
                              {sub.type === 'dot' && (
                                <span className='text-slate-500 text-sm'>{sub.text}</span>
                              )}
                            </div>
                          ))
                        )}
                      </div>
                    )}

                    {item.testItem.highlight && (
                      <span className='text-sm font-bold text-emerald-600 mt-1 uppercase tracking-wider'>
                        {item.testItem.highlight}
                      </span>
                    )}
                  </div>
                </TableCell>

                <TableCell className='py-6 px-6 align-top'>
                  <div className='flex items-center gap-4'>
                    <div
                      className={cn(
                        'w-12 h-12 rounded-full flex items-center justify-center shrink-0',
                        item.sampleRequired.iconColor
                      )}
                    >
                      {item.sampleRequired.icon && (
                        <item.sampleRequired.icon className='w-6 h-6' />
                      )}
                    </div>
                    <div className='flex flex-col'>
                      <span className='font-bold text-slate-800 whitespace-nowrap'>
                        {item.sampleRequired.text}
                      </span>
                      {item.sampleRequired.subText && (
                        <span className='text-xs font-bold text-slate-400 uppercase tracking-tighter'>
                          {item.sampleRequired.subText}
                        </span>
                      )}
                    </div>
                  </div>
                </TableCell>

                <TableCell className='py-6 px-6 align-top'>
                  <div className='flex items-center gap-4'>
                    <div
                      className={cn(
                        'w-12 h-12 rounded-full flex items-center justify-center shrink-0',
                        item.testingTime.iconColor || 'bg-transparent'
                      )}
                    >
                      {item.testingTime.icon && (
                        <item.testingTime.icon className='w-6 h-6' />
                      )}
                    </div>
                    <div className='flex flex-col'>
                      <span
                        className={cn(
                          'font-bold whitespace-nowrap',
                          item.testingTime.text === '—' ||
                            item.testingTime.text === 'Not Specified'
                            ? 'text-slate-300'
                            : 'text-slate-800'
                        )}
                      >
                        {item.testingTime.text}
                      </span>
                      {item.testingTime.subText && (
                        <span className='text-xs font-bold text-slate-400 uppercase tracking-tighter'>
                          {item.testingTime.subText}
                        </span>
                      )}
                    </div>
                  </div>
                </TableCell>

                <TableCell className='py-6 px-6 align-top text-right'>
                  <span
                    className={cn('text-2xl font-bold tracking-tight text-slate-800')}
                  >
                    {item.price}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
