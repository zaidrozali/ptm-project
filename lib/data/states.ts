import { State } from '@/lib/types';

export const malaysianStates: State[] = [
  {
    code: 'JHR',
    name: 'Johor',
    nameMalay: 'Johor',
    region: 'Peninsular',
    projectCount: 0, // Will be calculated dynamically
  },
  {
    code: 'KDH',
    name: 'Kedah',
    nameMalay: 'Kedah',
    region: 'Peninsular',
    projectCount: 0,
  },
  {
    code: 'KTN',
    name: 'Kelantan',
    nameMalay: 'Kelantan',
    region: 'Peninsular',
    projectCount: 0,
  },
  {
    code: 'MLK',
    name: 'Melaka',
    nameMalay: 'Melaka',
    region: 'Peninsular',
    projectCount: 0,
  },
  {
    code: 'NSN',
    name: 'Negeri Sembilan',
    nameMalay: 'Negeri Sembilan',
    region: 'Peninsular',
    projectCount: 0,
  },
  {
    code: 'PHG',
    name: 'Pahang',
    nameMalay: 'Pahang',
    region: 'Peninsular',
    projectCount: 0,
  },
  {
    code: 'PRK',
    name: 'Perak',
    nameMalay: 'Perak',
    region: 'Peninsular',
    projectCount: 0,
  },
  {
    code: 'PLS',
    name: 'Perlis',
    nameMalay: 'Perlis',
    region: 'Peninsular',
    projectCount: 0,
  },
  {
    code: 'PNG',
    name: 'Penang',
    nameMalay: 'Pulau Pinang',
    region: 'Peninsular',
    projectCount: 0,
  },
  {
    code: 'SBH',
    name: 'Sabah',
    nameMalay: 'Sabah',
    region: 'East',
    projectCount: 0,
  },
  {
    code: 'SGR',
    name: 'Selangor',
    nameMalay: 'Selangor',
    region: 'Peninsular',
    projectCount: 0,
  },
  {
    code: 'SWK',
    name: 'Sarawak',
    nameMalay: 'Sarawak',
    region: 'East',
    projectCount: 0,
  },
  {
    code: 'TRG',
    name: 'Terengganu',
    nameMalay: 'Terengganu',
    region: 'Peninsular',
    projectCount: 0,
  },
  {
    code: 'WP',
    name: 'Federal Territories',
    nameMalay: 'Wilayah Persekutuan',
    region: 'Peninsular',
    projectCount: 0,
  },
];

// Helper function to get state name by code
export function getStateName(code: string): string {
  const state = malaysianStates.find(s => s.code === code);
  return state ? state.name : code;
}

// Helper function to get state by code
export function getStateByCode(code: string): State | undefined {
  return malaysianStates.find(s => s.code === code);
}
