export type TestCategory =
  | 'All'
  | 'Blood Tests'
  | 'Diabetes'
  | 'Thyroid'
  | 'Liver Function'
  | 'Kidney Function'
  | 'Full Body Checkup'
  | 'Vitamin Tests'
  | 'Heart Health';

export interface DiagnosticTest {
  id: string;
  name: string;
  shortCode: string;
  category: Exclude<TestCategory, 'All'>;
  secondaryCategories?: Exclude<TestCategory, 'All'>[];
  description: string;
  detailedOverview: string;
  sampleType: string;
  preparation: string;
  reportTime: string;
  parametersCount: number;
  parameters: string[];
  price: number;
  popular: boolean;
}

export interface HealthPackage {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: 'Full Body Checkup' | 'Diabetes' | 'Blood Tests';
  testCount: number;
  price: number;
  recommendedFor: string;
  preparation: string;
  reportTime: string;
  highlights: string[];
  includedProfiles: string[];
  featured?: boolean;
}

export interface LabLocation {
  id: string;
  name: string;
  area: string;
  city: string;
  pinCode: string;
  address: string;
  phone: string;
  hours: string;
  services: string[];
  type: 'Reference Lab' | 'Collection Centre';
  mapPosition: { x: number; y: number };
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BookingItem {
  id: string;
  name: string;
  type: 'test' | 'package';
  price: number;
  preparation: string;
}

export interface DemoReportResult {
  parameter: string;
  result: string;
  unit: string;
  referenceRange: string;
  status: 'Normal' | 'Borderline';
}

export interface DemoReport {
  patientId: string;
  patientName: string;
  ageGender: string;
  mobileMasked: string;
  reportDate: string;
  sampleId: string;
  referredBy: string;
  panelName: string;
  status: string;
  results: DemoReportResult[];
}
