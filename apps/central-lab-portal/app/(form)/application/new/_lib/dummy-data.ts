import { LabService } from '@/types/central-lab-form';

export const dummySubPlans = [
  { id: 'durian', name: 'Durian', price: 3745, unit: 'kg', sampleQuantity: 5 },
  { id: 'longan', name: 'Longan', price: 3745, unit: 'kg', sampleQuantity: 5 },
  { id: 'mangosteen', name: 'Mangosteen', price: 3745, unit: 'kg', sampleQuantity: 5 },
  { id: 'rambutan', name: 'Rambutan', price: 3745, unit: 'kg', sampleQuantity: 5 },
  { id: 'pomelo', name: 'Pomelo', price: 3745, unit: 'kg', sampleQuantity: 5 },
  { id: 'mango', name: 'Mango', price: 3745, unit: 'kg', sampleQuantity: 5 },
  { id: 'pineapple', name: 'Pineapple', price: 3745, unit: 'kg', sampleQuantity: 5 },
  { id: 'lychee', name: 'Lychee', price: 3745, unit: 'kg', sampleQuantity: 5 },
  { id: 'banana', name: 'Banana', price: 3745, unit: 'kg', sampleQuantity: 5 },
  { id: 'coconut', name: 'Coconut', price: 3745, unit: 'kg', sampleQuantity: 5 },
  { id: 'papaya', name: 'Papaya', price: 3745, unit: 'kg', sampleQuantity: 5 },
  { id: 'guava', name: 'Guava', price: 3745, unit: 'kg', sampleQuantity: 5 },
  { id: 'rose-apple', name: 'Rose Apple', price: 3745, unit: 'kg', sampleQuantity: 5 },
  { id: 'jackfruit', name: 'Jackfruit', price: 3745, unit: 'kg', sampleQuantity: 5 },
  {
    id: 'dragon-fruit',
    name: 'Dragon Fruit',
    price: 3745,
    unit: 'kg',
    sampleQuantity: 5,
  },
  {
    id: 'passion-fruit',
    name: 'Passion Fruit',
    price: 3745,
    unit: 'kg',
    sampleQuantity: 5,
  },
  { id: 'tamarind', name: 'Tamarind', price: 3745, unit: 'kg', sampleQuantity: 5 },
  {
    id: 'custard-apple',
    name: 'Custard Apple',
    price: 3745,
    unit: 'kg',
    sampleQuantity: 5,
  },
  { id: 'langsat', name: 'Langsat', price: 3745, unit: 'kg', sampleQuantity: 5 },
  { id: 'santol', name: 'Santol', price: 3745, unit: 'kg', sampleQuantity: 5 },
];

/** FeaturedInfo data for different services */
export const FEATURED_INFO: Record<
  LabService,
  {
    title: string;
    description: string;
    percentage: string;
    featuredItems: {
      title: string;
      description: string | string[];
    }[];
  }
> = {
  [LabService.DURIAN_CHECK]: {
    title: 'Unlock Global Markets',
    description:
      'Ensure your durians meet international standards for seamless export to China',
    percentage: '45% SELECTED',
    featuredItems: [
      {
        title: "WHY IT'S NEEDED",
        description: 'Required for exporting durian to China and other countries',
      },
      {
        title: 'WHAT YOU GET',
        description: 'Official lab result to show buyers and customs',
      },
      {
        title: 'PROS',
        description: [
          'Specifically designed for durian exports',
          'Covers key safety risks required by export markets',
          'Reduces rejection risk at destination countries',
          'Builds buyer confidence',
        ],
      },
      {
        title: 'CONS',
        description: [
          'Only applicable to durian',
          'Higher cost than general tests',
          'Limited value for domestic sales',
        ],
      },
    ],
  },
  [LabService.CADMIUM]: {
    title: 'Cadmium Testing',
    description:
      'Test the cadmium level in your durians to ensure they meet international standards',
    percentage: '30% SELECTED',
    featuredItems: [
      {
        title: "WHY IT'S NEEDED",
        description: 'Too much cadmium means the product cannot be sold or exported',
      },
      {
        title: 'WHAT YOU GET',
        description: 'Clear result: Pass or Fail',
      },
      {
        title: 'PROS',
        description: [
          'Detects cadmium contamination accurately',
          'Required by some importing countries',
          'Protects consumers from heavy metal exposure',
          'Useful for risk assessment of soil and crops',
        ],
      },
      {
        title: 'CONS',
        description: [
          'Tests only one parameter (Cd)',
          'May require additional tests for full compliance',
          'Extra cost if combined with other services',
        ],
      },
    ],
  },
  [LabService.GENERAL_FRUITS]: {
    title: 'General Fruits Testing',
    description: 'Test the general fruits to ensure they meet international standards',
    percentage: '25% SELECTED',
    featuredItems: [
      {
        title: "WHY IT'S NEEDED",
        description: 'Buyers and supermarkets require safe produce',
      },
      {
        title: 'WHAT YOU GET',
        description: 'Lab report showing if pesticide levels are safe',
      },
      {
        title: 'PROS',
        description: [
          'Suitable for many crop types',
          'Lower cost compared to specialized tests',
          'Good for basic safety and quality checks',
          'Flexible for domestic and some export uses',
        ],
      },
      {
        title: 'CONS',
        description: [
          'Not tailored to specific high-risk crops',
          'May not meet strict export requirements',
          'Limited coverage of advanced contaminants',
        ],
      },
    ],
  },
};
