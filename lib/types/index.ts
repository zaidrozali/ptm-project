// Malaysian State Codes
export type StateCode =
  | 'JHR' // Johor
  | 'KDH' // Kedah
  | 'KTN' // Kelantan
  | 'MLK' // Melaka
  | 'NSN' // Negeri Sembilan
  | 'PHG' // Pahang
  | 'PRK' // Perak
  | 'PLS' // Perlis
  | 'PNG' // Penang
  | 'SBH' // Sabah
  | 'SGR' // Selangor
  | 'SWK' // Sarawak
  | 'TRG' // Terengganu
  | 'WP';  // Federal Territories

// State information
export interface State {
  code: StateCode;
  name: string;
  nameMalay: string;
  region: 'Peninsular' | 'East';
  projectCount: number;
}

// Project types
export type ProjectType = 'machinery' | 'construction';

// Project status
export type ProjectStatus = 'planning' | 'ongoing' | 'completed';

// Project interface
export interface Project {
  id: string;
  name: string;
  type: ProjectType;
  state: StateCode;
  location: string;        // City/District within state
  description: string;
  startDate: string;
  endDate?: string;
  status: ProjectStatus;
  budget?: number;
  contractor?: string;
  imageUrl?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

// SVG Path data for map
export interface StatePath {
  code: StateCode;
  d: string;              // SVG path data
  center: {               // For label positioning
    x: number;
    y: number;
  };
}
