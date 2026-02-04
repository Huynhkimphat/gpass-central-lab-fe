import { LabService } from '@/types/central-lab-form';

export const dummySubPlans = [
  { id: 'durian', name: 'Durian', price: 1200, unit: 'kg', sampleQuantity: 5 },
  { id: 'longan', name: 'Longan', price: 1000, unit: 'kg', sampleQuantity: 5 },
  { id: 'mangosteen', name: 'Mangosteen', price: 1100, unit: 'kg', sampleQuantity: 5 },
  { id: 'rambutan', name: 'Rambutan', price: 900, unit: 'kg', sampleQuantity: 5 },
  { id: 'pomelo', name: 'Pomelo', price: 1300, unit: 'kg', sampleQuantity: 5 },
  { id: 'mango', name: 'Mango', price: 1050, unit: 'kg', sampleQuantity: 5 },
  { id: 'pineapple', name: 'Pineapple', price: 950, unit: 'kg', sampleQuantity: 5 },
  { id: 'lychee', name: 'Lychee', price: 1150, unit: 'kg', sampleQuantity: 5 },
  { id: 'banana', name: 'Banana', price: 800, unit: 'kg', sampleQuantity: 5 },
  { id: 'coconut', name: 'Coconut', price: 1250, unit: 'kg', sampleQuantity: 5 },
  { id: 'papaya', name: 'Papaya', price: 850, unit: 'kg', sampleQuantity: 5 },
  { id: 'guava', name: 'Guava', price: 900, unit: 'kg', sampleQuantity: 5 },
  { id: 'rose-apple', name: 'Rose Apple', price: 1100, unit: 'kg', sampleQuantity: 5 },
  { id: 'jackfruit', name: 'Jackfruit', price: 1400, unit: 'kg', sampleQuantity: 5 },
  {
    id: 'dragon-fruit',
    name: 'Dragon Fruit',
    price: 1000,
    unit: 'kg',
    sampleQuantity: 5,
  },
  {
    id: 'passion-fruit',
    name: 'Passion Fruit',
    price: 1200,
    unit: 'kg',
    sampleQuantity: 5,
  },
  { id: 'tamarind', name: 'Tamarind', price: 950, unit: 'kg', sampleQuantity: 5 },
  {
    id: 'custard-apple',
    name: 'Custard Apple',
    price: 1050,
    unit: 'kg',
    sampleQuantity: 5,
  },
  { id: 'langsat', name: 'Langsat', price: 1150, unit: 'kg', sampleQuantity: 5 },
  { id: 'santol', name: 'Santol', price: 1000, unit: 'kg', sampleQuantity: 5 },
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
