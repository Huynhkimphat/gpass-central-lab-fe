export interface PricingItem {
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

export interface PricingSubItem {
  text: string;
  type: 'dot' | 'box' | 'tag';
}
