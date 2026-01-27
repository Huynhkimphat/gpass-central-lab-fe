export type StakeholderBenefit = {
  id: string;
  title: string;
  fullTitle: string;
  iconSrc: string;
  descriptions: string[];
  image: string;
  alt: string;
  extra?: { title: string; benefits: { title: string; description: string }[] };
};

export type StakeholderBenefitSectionItem = {
  marker: string;
  title: string;
  description: string;
  stakeholders: StakeholderBenefit[];
};
