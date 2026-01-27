/**
 * Customer (Farmer) Management Types
 * Based on the architecture pattern from users and applications
 */

// Customer status enum
export enum CustomerStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  PENDING = 'pending',
  SUSPENDED = 'suspended',
}

// Customer type enum (business classification)
export enum CustomerType {
  INDIVIDUAL = 'individual',
  COOPERATIVE = 'cooperative',
  ENTERPRISE = 'enterprise',
}

// Province/Region classification
export enum Province {
  BANGKOK = 'bangkok',
  CHIANG_MAI = 'chiang_mai',
  CHONBURI = 'chonburi',
  RAYONG = 'rayong',
  TRAT = 'trat',
  CHANTHABURI = 'chanthaburi',
  // Add more as needed
}

// Core customer interface
export interface Customer {
  id: string;
  customerId: string; // Business ID like "FM-2026-0001"
  name: string;
  email?: string;
  phoneNumber: string;
  avatar?: string;
}

// Extended customer data with all details
export interface CustomerData extends Customer {
  status: CustomerStatus;
  type: CustomerType;
  province?: Province;
  district?: string;
  subDistrict?: string;
  address?: string;
  postalCode?: string;
  farmSize?: number; // in rai
  farmLocation?: {
    lat: number;
    lng: number;
  };
  certifications?: string[]; // GAP, Organic, etc.
  lineId?: string; // For Line OA contact
  nationalId?: string; // For verification
  taxId?: string; // For enterprise customers

  // Statistics
  totalApplications?: number;
  pendingApplications?: number;
  completedApplications?: number;
  failedApplications?: number;

  // Metadata
  createdAt?: string;
  updatedAt?: string;
  lastApplicationDate?: string;
  assignedScientist?: {
    id: string;
    name: string;
    email: string;
  };

  // Notes and tags
  notes?: string;
  tags?: string[];
}

// Sample data for an application
export interface ApplicationSample {
  sampleCode: string; // e.g., "001", "002", "003"
  normal: number; // Count of normal items
  defect: number; // Count of defect items
  price: number; // Price in Baht
}

// Linked application summary (for customer detail page)
export interface CustomerApplication {
  id: string;
  applicationId: string; // e.g., "CLT-2026-0098"
  submittedDate: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed' | 'cancelled';
  type: 'soil' | 'water' | 'fertilizer' | 'pesticide' | 'product';
  sampleId?: string; // Deprecated: Use samples array instead
  samples?: ApplicationSample[]; // Multiple samples per application
  completionPercentage?: number;
  assignedScientist?: {
    id: string;
    name: string;
  };
  result?: 'pass' | 'fail' | 'pending';
  resultDate?: string;
}

// API request parameters
export interface CustomerListParams {
  page?: number;
  size?: number;
  q?: string; // Search query (name, email, phone, customerId)
  status?: CustomerStatus | string;
  type?: CustomerType | string;
  province?: Province | string;
  certifications?: string; // Comma-separated
  assignedScientist?: string;
  hasApplications?: boolean; // Filter by customers with/without applications
  sortBy?: 'name' | 'customerId' | 'totalApplications' | 'createdAt' | 'lastApplicationDate';
  sortOrder?: 'asc' | 'desc';
}

// Pagination metadata
export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

// API response for customer list
export interface CustomerListResponse {
  message: string;
  data: CustomerData[];
  pagination: PaginationMeta;
}

// API response for customer detail
export interface CustomerDetailResponse {
  message: string;
  data: CustomerData;
}

// Customer statistics response
export interface CustomerStatsResponse {
  message: string;
  data: {
    total: number;
    active: number;
    inactive: number;
    pending: number;
    suspended: number;
    byProvince: Record<string, number>;
    byType: Record<string, number>;
    totalApplications: number;
    avgApplicationsPerCustomer: number;
  };
}

// Page props for server components
export interface CustomerPageProps {
  searchParams: Promise<{
    page?: string;
    size?: string;
    q?: string;
    status?: string;
    type?: string;
    province?: string;
    certifications?: string;
    assignedScientist?: string;
    sortBy?: string;
    sortOrder?: string;
  }>;
}

// Customer detail page props
export interface CustomerDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

// Filter state for client components
export interface CustomerFilters {
  q?: string;
  status?: CustomerStatus | string;
  type?: CustomerType | string;
  province?: Province | string;
  certifications?: string;
  assignedScientist?: string;
}

// Empty response constants
export const EMPTY_CUSTOMER_LIST_RESPONSE: CustomerListResponse = {
  message: 'No customers found',
  data: [],
  pagination: {
    page: 1,
    pageSize: 20,
    total: 0,
    totalPages: 0,
  },
};

export const EMPTY_CUSTOMER_STATS_RESPONSE: CustomerStatsResponse = {
  message: 'No statistics available',
  data: {
    total: 0,
    active: 0,
    inactive: 0,
    pending: 0,
    suspended: 0,
    byProvince: {},
    byType: {},
    totalApplications: 0,
    avgApplicationsPerCustomer: 0,
  },
};
