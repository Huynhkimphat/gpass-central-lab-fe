import { LabService } from '@/types/central-lab-form';

export const dummySubPlans = [
  { id: 'durian', name: 'Durian', price: 1200, unit: 'kg' },
  { id: 'longan', name: 'Longan', price: 1000, unit: 'kg' },
  { id: 'mangosteen', name: 'Mangosteen', price: 1100, unit: 'kg' },
  { id: 'rambutan', name: 'Rambutan', price: 900, unit: 'kg' },
  { id: 'pomelo', name: 'Pomelo', price: 1300, unit: 'kg' },
  { id: 'mango', name: 'Mango', price: 1050, unit: 'kg' },
  { id: 'pineapple', name: 'Pineapple', price: 950, unit: 'kg' },
  { id: 'lychee', name: 'Lychee', price: 1150, unit: 'kg' },
  { id: 'banana', name: 'Banana', price: 800, unit: 'kg' },
  { id: 'coconut', name: 'Coconut', price: 1250, unit: 'kg' },
  { id: 'papaya', name: 'Papaya', price: 850, unit: 'kg' },
  { id: 'guava', name: 'Guava', price: 900, unit: 'kg' },
  { id: 'rose-apple', name: 'Rose Apple', price: 1100, unit: 'kg' },
  { id: 'jackfruit', name: 'Jackfruit', price: 1400, unit: 'kg' },
  { id: 'dragon-fruit', name: 'Dragon Fruit', price: 1000, unit: 'kg' },
  { id: 'passion-fruit', name: 'Passion Fruit', price: 1200, unit: 'kg' },
  { id: 'tamarind', name: 'Tamarind', price: 950, unit: 'kg' },
  { id: 'custard-apple', name: 'Custard Apple', price: 1050, unit: 'kg' },
  { id: 'langsat', name: 'Langsat', price: 1150, unit: 'kg' },
  { id: 'santol', name: 'Santol', price: 1000, unit: 'kg' },
];

/** FeaturedInfo data for different services */
export const FEATURED_INFO: Record<
  LabService,
  {
    title: string;
    description: string;
    whyNeeded: string;
    whatYouGet: string;
    benefit: string;
    percentage: string;
  }
> = {
  [LabService.EXPORT_TO_CHINA]: {
    title: 'Unlock Global Markets',
    description:
      'Ensure your durians meet international standards for seamless export to China',
    whyNeeded: 'Required for exporting durian to China and other countries',
    whatYouGet: 'Official lab result to show buyers and customs',
    benefit: 'Helps your durian pass customs, avoid being rejected, and sell for export',
    percentage: '45% SELECTED',
  },
  [LabService.CADMIUM]: {
    title: 'Cadmium Testing',
    description:
      'Test the cadmium level in your durians to ensure they meet international standards',
    whyNeeded: 'Too much cadmium means the product cannot be sold or exported',
    whatYouGet: 'Clear result: Pass or Fail',
    benefit:
      'Keeps your produce safe, protects consumers, and avoids sales or export bans',
    percentage: '30% SELECTED',
  },
  [LabService.GENERAL_FRUITS]: {
    title: 'General Fruits Testing',
    description: 'Test the general fruits to ensure they meet international standards',
    whyNeeded: 'Buyers and supermarkets require safe produce',
    whatYouGet: 'Lab report showing if pesticide levels are safe',
    benefit: 'Helps your produce enter markets, supermarkets, and sell more easily',
    percentage: '25% SELECTED',
  },
};
