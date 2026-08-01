export type ServiceCategory = 'repair' | 'detailing';

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  estimatedTime?: string;
  iconName: string;
  popular?: boolean;
}

export interface MembershipTier {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  bestFor: string;
  popular?: boolean;
  features: string[];
}

export interface ServiceArea {
  name: string;
  county: string;
  zipCodes: string[];
  isPrimary?: boolean;
}

export interface AppointmentFormData {
  serviceCategory: 'repair' | 'detailing' | 'membership' | 'both';
  specificServices: string[];
  membershipTier?: string;
  vehicleYear: string;
  vehicleMake: string;
  vehicleModel: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  serviceAddress: string;
  preferredDate: string;
  preferredTimeWindow: string;
  notes: string;
}
