import {
  Apple,
  Box,
  Calendar,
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

import { PricingItem } from './type';

// Filter Categories
export const categories = ['All', 'Durian', 'Water', 'Soil', 'Leaves', 'Fertilizer'];

export const pricingItems: PricingItem[] = [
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
