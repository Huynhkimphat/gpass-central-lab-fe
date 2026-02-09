import { CentralLabBranch } from '@/types/central-lab-form';

export const positionOptions = [
  { value: 'lab_technician', label: 'Lab Technician' },
  { value: 'lab_scientist', label: 'Lab Scientist' },
  { value: 'senior_scientist', label: 'Senior Scientist' },
  { value: 'lab_manager', label: 'Lab Manager' },
  { value: 'quality_control', label: 'Quality Control Specialist' },
  { value: 'research_assistant', label: 'Research Assistant' },
  { value: 'data_analyst', label: 'Data Analyst' },
  { value: 'administrative', label: 'Administrative Staff' },
  { value: 'other', label: 'Other' },
];

export const departmentOptions = [
  { value: 'chemistry', label: 'Chemistry' },
  { value: 'microbiology', label: 'Microbiology' },
  { value: 'biochemistry', label: 'Biochemistry' },
  { value: 'food_science', label: 'Food Science' },
  { value: 'quality_assurance', label: 'Quality Assurance' },
  { value: 'research_development', label: 'Research & Development' },
  { value: 'sample_management', label: 'Sample Management' },
  { value: 'administration', label: 'Administration' },
  { value: 'other', label: 'Other' },
];

export const labBranchOptions = [
  { value: CentralLabBranch.BANGKOK, label: 'Bangkok Branch' },
  { value: CentralLabBranch.CHIANG_MAI, label: 'Chiang Mai Branch' },
  { value: CentralLabBranch.KHON_KAEN, label: 'Khon Kaen Branch' },
  { value: CentralLabBranch.SONGKHLA, label: 'Songkhla Branch' },
  { value: CentralLabBranch.CHACHOENGSAO, label: 'Chachoengsao Branch' },
  { value: CentralLabBranch.SAMUT_SAKHON, label: 'Samut Sakhon Branch' },
];
