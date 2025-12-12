// GeoJSON data for Malaysian state boundaries
// Simplified boundaries for interactive map
// Note: These are approximate boundaries. For production, use official government GeoJSON data

import { StateCode } from '../types';

export interface StateFeature {
  type: 'Feature';
  properties: {
    code: StateCode;
    name: string;
    nameMalay: string;
  };
  geometry: {
    type: 'Polygon';
    coordinates: number[][][];
  };
}

export interface MalaysiaGeoJSON {
  type: 'FeatureCollection';
  features: StateFeature[];
}

// Approximate center coordinates for each state (for map centering and markers)
export const stateCenters: Record<StateCode, { lat: number; lng: number }> = {
  JHR: { lat: 1.4854, lng: 103.7618 },     // Johor
  KDH: { lat: 6.1184, lng: 100.3681 },     // Kedah
  KTN: { lat: 6.1256, lng: 102.2381 },     // Kelantan
  MLK: { lat: 2.1896, lng: 102.2501 },     // Melaka
  NSN: { lat: 2.7258, lng: 101.9424 },     // Negeri Sembilan
  PHG: { lat: 3.8126, lng: 103.3256 },     // Pahang
  PRK: { lat: 4.5921, lng: 101.0901 },     // Perak
  PLS: { lat: 5.4164, lng: 100.3327 },     // Pulau Pinang (Penang)
  PNG: { lat: 3.1390, lng: 101.6869 },     // Selangor (using Putrajaya coords)
  SBH: { lat: 5.9788, lng: 116.0753 },     // Sabah
  SGR: { lat: 3.1390, lng: 101.6869 },     // Selangor
  SWK: { lat: 1.5533, lng: 110.3593 },     // Sarawak
  TRG: { lat: 5.3117, lng: 103.1324 },     // Terengganu
  WP: { lat: 3.1390, lng: 101.6869 },      // Wilayah Persekutuan (KL)
};

// Simplified GeoJSON for Malaysian states
// These are approximate polygons - for production use official data from government sources
export const malaysiaStatesGeoJSON: MalaysiaGeoJSON = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        code: 'JHR',
        name: 'Johor',
        nameMalay: 'Johor',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [103.3, 1.2], [104.2, 1.3], [104.3, 1.8], [103.9, 2.5],
          [103.0, 2.3], [102.5, 1.6], [103.3, 1.2]
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        code: 'KDH',
        name: 'Kedah',
        nameMalay: 'Kedah',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [99.6, 5.6], [100.8, 5.5], [100.9, 6.7], [100.5, 6.7],
          [99.9, 6.4], [99.6, 5.6]
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        code: 'KTN',
        name: 'Kelantan',
        nameMalay: 'Kelantan',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [101.5, 4.5], [102.7, 4.7], [102.7, 6.3], [102.0, 6.2],
          [101.5, 5.8], [101.5, 4.5]
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        code: 'MLK',
        name: 'Melaka',
        nameMalay: 'Melaka',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [102.0, 2.0], [102.6, 2.0], [102.6, 2.5], [102.0, 2.4],
          [102.0, 2.0]
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        code: 'NSN',
        name: 'Negeri Sembilan',
        nameMalay: 'Negeri Sembilan',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [101.5, 2.4], [102.5, 2.5], [102.5, 3.2], [101.8, 3.2],
          [101.5, 2.8], [101.5, 2.4]
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        code: 'PHG',
        name: 'Pahang',
        nameMalay: 'Pahang',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [101.8, 2.5], [103.5, 2.6], [103.5, 4.7], [102.8, 4.8],
          [102.0, 4.2], [101.8, 3.2], [101.8, 2.5]
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        code: 'PRK',
        name: 'Perak',
        nameMalay: 'Perak',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [100.2, 3.6], [101.5, 3.7], [101.6, 5.4], [101.2, 5.8],
          [100.5, 5.5], [100.2, 4.5], [100.2, 3.6]
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        code: 'PLS',
        name: 'Pulau Pinang',
        nameMalay: 'Pulau Pinang',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [100.1, 5.2], [100.5, 5.2], [100.5, 5.6], [100.1, 5.5],
          [100.1, 5.2]
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        code: 'SGR',
        name: 'Selangor',
        nameMalay: 'Selangor',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [101.0, 2.8], [101.9, 2.9], [101.9, 3.8], [101.3, 3.8],
          [101.0, 3.5], [101.0, 2.8]
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        code: 'WP',
        name: 'Wilayah Persekutuan',
        nameMalay: 'Wilayah Persekutuan',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [101.6, 3.0], [101.8, 3.0], [101.8, 3.3], [101.6, 3.3],
          [101.6, 3.0]
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        code: 'TRG',
        name: 'Terengganu',
        nameMalay: 'Terengganu',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [102.5, 4.0], [103.5, 4.1], [103.5, 5.8], [102.8, 5.9],
          [102.5, 5.2], [102.5, 4.0]
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        code: 'SBH',
        name: 'Sabah',
        nameMalay: 'Sabah',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [115.5, 4.0], [119.3, 4.5], [119.3, 7.4], [116.8, 7.4],
          [115.5, 6.5], [115.5, 4.0]
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        code: 'SWK',
        name: 'Sarawak',
        nameMalay: 'Sarawak',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [109.5, 0.8], [115.5, 0.9], [115.6, 5.0], [113.0, 5.1],
          [110.5, 3.5], [109.5, 2.0], [109.5, 0.8]
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        code: 'PNG',
        name: 'Putrajaya',
        nameMalay: 'Putrajaya',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [101.6, 2.9], [101.75, 2.9], [101.75, 3.0], [101.6, 3.0],
          [101.6, 2.9]
        ]],
      },
    },
  ],
};
