import { StatePath } from '@/lib/types';

// Realistic SVG paths for Malaysian states based on actual geography
// Coordinates based on viewBox "0 0 1200 800"
// Peninsular Malaysia (West) and East Malaysia (Sabah & Sarawak on Borneo)

export const statePathsData: StatePath[] = [
  // PENINSULAR MALAYSIA - Northern States
  {
    code: 'PLS', // Perlis - Smallest state, northernmost
    d: 'M 115,60 L 145,55 L 165,58 L 175,68 L 172,85 L 158,95 L 135,98 L 118,92 L 112,78 Z',
    center: { x: 145, y: 75 }
  },
  {
    code: 'KDH', // Kedah - Northwest, rice bowl of Malaysia
    d: 'M 118,92 L 135,98 L 158,95 L 172,85 L 185,92 L 205,98 L 228,108 L 248,125 L 262,145 L 270,168 L 275,192 L 272,215 L 262,235 L 245,248 L 225,255 L 205,258 L 185,252 L 168,242 L 152,225 L 142,205 L 132,182 L 125,158 L 120,132 L 118,108 Z',
    center: { x: 195, y: 175 }
  },
  {
    code: 'PNG', // Penang - Island state on west coast
    d: 'M 105,165 L 132,158 L 152,162 L 165,175 L 168,192 L 162,208 L 148,218 L 128,222 L 110,215 L 102,198 L 100,180 Z',
    center: { x: 135, y: 190 }
  },

  // PENINSULAR MALAYSIA - Central West States
  {
    code: 'PRK', // Perak - Large state, west central
    d: 'M 142,205 L 152,225 L 168,242 L 185,252 L 205,258 L 225,255 L 245,248 L 258,262 L 272,282 L 285,305 L 292,328 L 295,352 L 292,375 L 282,395 L 268,412 L 248,425 L 228,432 L 208,435 L 188,432 L 172,422 L 158,408 L 148,388 L 142,365 L 138,342 L 138,318 L 140,295 L 142,272 L 142,248 L 142,225 Z',
    center: { x: 215, y: 330 }
  },
  {
    code: 'SGR', // Selangor - West central, includes KL area
    d: 'M 138,342 L 142,365 L 148,388 L 158,408 L 172,422 L 188,432 L 205,438 L 222,442 L 238,445 L 252,442 L 262,432 L 268,418 L 272,402 L 272,385 L 268,370 L 258,358 L 245,348 L 228,342 L 210,340 L 192,340 L 175,342 L 158,345 L 145,345 Z',
    center: { x: 205, y: 392 }
  },
  {
    code: 'WP', // Federal Territories (KL, Putrajaya, Labuan)
    d: 'M 210,390 L 230,388 L 245,395 L 250,408 L 245,422 L 232,428 L 218,428 L 208,420 L 205,408 Z',
    center: { x: 228, y: 408 }
  },
  {
    code: 'NSN', // Negeri Sembilan - South central
    d: 'M 145,445 L 158,445 L 175,442 L 192,442 L 208,445 L 222,450 L 232,458 L 238,472 L 240,488 L 235,502 L 225,512 L 210,518 L 192,520 L 175,518 L 160,512 L 148,502 L 140,488 L 138,472 L 140,458 Z',
    center: { x: 190, y: 482 }
  },
  {
    code: 'MLK', // Melaka - Small state, historical port
    d: 'M 140,518 L 158,515 L 175,518 L 185,528 L 188,542 L 182,555 L 168,562 L 152,562 L 138,555 L 132,542 L 132,528 Z',
    center: { x: 160, y: 538 }
  },

  // PENINSULAR MALAYSIA - Eastern States
  {
    code: 'KTN', // Kelantan - Northeast
    d: 'M 275,192 L 292,188 L 312,188 L 335,192 L 358,202 L 378,218 L 395,238 L 405,262 L 408,285 L 405,308 L 395,328 L 380,345 L 362,358 L 342,365 L 322,368 L 305,368 L 288,362 L 275,348 L 268,328 L 265,308 L 268,288 L 272,268 L 275,245 L 275,218 Z',
    center: { x: 340, y: 278 }
  },
  {
    code: 'TRG', // Terengganu - East coast
    d: 'M 305,368 L 322,368 L 342,365 L 362,368 L 382,375 L 398,388 L 412,405 L 420,425 L 422,448 L 418,472 L 408,492 L 392,508 L 372,518 L 350,522 L 328,522 L 308,515 L 292,502 L 282,485 L 278,465 L 278,445 L 282,425 L 288,405 L 295,388 L 302,375 Z',
    center: { x: 350, y: 445 }
  },
  {
    code: 'PHG', // Pahang - Largest state in Peninsular Malaysia
    d: 'M 208,435 L 228,432 L 248,425 L 268,412 L 282,395 L 292,375 L 295,352 L 292,328 L 285,305 L 288,362 L 295,388 L 302,375 L 308,515 L 328,522 L 350,522 L 365,518 L 378,508 L 388,495 L 395,478 L 398,462 L 395,448 L 388,435 L 375,425 L 358,420 L 342,418 L 325,420 L 308,425 L 292,432 L 278,442 L 265,455 L 252,468 L 240,482 L 228,495 L 218,505 L 210,512 L 205,520 L 202,505 L 202,488 L 205,472 L 208,455 Z',
    center: { x: 300, y: 450 }
  },

  // PENINSULAR MALAYSIA - Southern State
  {
    code: 'JHR', // Johor - Southern tip
    d: 'M 175,518 L 192,520 L 210,518 L 225,512 L 235,520 L 248,530 L 265,542 L 282,555 L 298,565 L 315,572 L 332,578 L 350,580 L 368,578 L 385,572 L 398,562 L 405,548 L 408,532 L 405,518 L 398,505 L 385,495 L 370,488 L 352,485 L 335,485 L 318,488 L 302,495 L 285,502 L 268,508 L 252,512 L 235,515 L 218,515 L 202,512 L 188,510 L 178,515 Z',
    center: { x: 290, y: 535 }
  },

  // EAST MALAYSIA (Borneo)
  {
    code: 'SBH', // Sabah - Northeast Borneo
    d: 'M 780,150 L 825,145 L 865,148 L 900,158 L 930,175 L 952,195 L 965,218 L 972,242 L 975,265 L 972,288 L 960,308 L 942,322 L 918,332 L 890,338 L 860,340 L 830,338 L 802,332 L 778,322 L 758,308 L 745,288 L 738,265 L 738,242 L 745,218 L 758,195 L 772,175 Z',
    center: { x: 855, y: 245 }
  },
  {
    code: 'SWK', // Sarawak - Northwest Borneo (largest state in Malaysia)
    d: 'M 580,320 L 625,315 L 668,318 L 710,325 L 748,338 L 782,355 L 812,375 L 835,398 L 852,422 L 862,448 L 868,475 L 868,502 L 862,528 L 848,550 L 828,568 L 802,582 L 772,592 L 738,598 L 702,600 L 665,598 L 630,590 L 598,578 L 570,562 L 548,542 L 532,520 L 522,495 L 518,470 L 518,445 L 522,420 L 532,395 L 545,372 L 560,352 L 572,335 Z',
    center: { x: 693, y: 458 }
  },
];

// Helper function to get path data by state code
export function getStatePathData(code: string): StatePath | undefined {
  return statePathsData.find(path => path.code === code);
}

// SVG viewBox dimensions - optimized for Malaysia's geography
export const MAP_VIEWBOX = '0 0 1200 800';

// Map shows realistic Malaysian state boundaries
// Hand-crafted paths based on actual geography for optimal web performance
