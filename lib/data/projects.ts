import { Project } from '@/lib/types';

export const projects: Project[] = [
  // Perak Projects
  {
    id: 'prk-001',
    name: 'Ipoh Industrial Machinery Hub',
    type: 'machinery',
    state: 'PRK',
    location: 'Ipoh',
    description: 'Development of a modern industrial machinery hub featuring state-of-the-art equipment for manufacturing and processing. This facility will house advanced CNC machines, robotics systems, and automated production lines.',
    startDate: '2024-01-15',
    endDate: '2025-06-30',
    status: 'ongoing',
    budget: 15000000,
    contractor: 'Perak Industrial Solutions Sdn Bhd',
  },
  {
    id: 'prk-002',
    name: 'Taiping Logistics Centre Construction',
    type: 'construction',
    state: 'PRK',
    location: 'Taiping',
    description: 'Construction of a multi-level logistics and distribution center with cold storage facilities, automated sorting systems, and modern warehouse management infrastructure.',
    startDate: '2023-08-01',
    endDate: '2025-12-31',
    status: 'ongoing',
    budget: 45000000,
    contractor: 'Taiping Construction Group',
  },

  // Pahang Projects
  {
    id: 'phg-001',
    name: 'Kuantan Port Expansion',
    type: 'construction',
    state: 'PHG',
    location: 'Kuantan',
    description: 'Major port infrastructure development including new container terminals, deep-water berths, and modernized cargo handling facilities to increase capacity and efficiency.',
    startDate: '2023-03-01',
    endDate: '2026-12-31',
    status: 'ongoing',
    budget: 350000000,
    contractor: 'Kuantan Port Consortium',
  },
  {
    id: 'phg-002',
    name: 'Genting Highlands Heavy Machinery Installation',
    type: 'machinery',
    state: 'PHG',
    location: 'Genting Highlands',
    description: 'Installation of advanced cable car systems, ski lift machinery, and resort infrastructure equipment for tourism development in the highlands region.',
    startDate: '2024-05-01',
    status: 'ongoing',
    budget: 28000000,
    contractor: 'Highland Engineering Services',
  },
  {
    id: 'phg-003',
    name: 'Temerloh Agricultural Processing Plant',
    type: 'construction',
    state: 'PHG',
    location: 'Temerloh',
    description: 'Construction of a modern agricultural processing facility with automated sorting, packaging, and quality control systems for local produce.',
    startDate: '2024-02-15',
    endDate: '2025-08-30',
    status: 'ongoing',
    budget: 12000000,
    contractor: 'Temerloh AgriTech Builders',
  },

  // Selangor Projects
  {
    id: 'sgr-001',
    name: 'Shah Alam Smart Factory Complex',
    type: 'construction',
    state: 'SGR',
    location: 'Shah Alam',
    description: 'Development of an intelligent manufacturing complex featuring IoT-enabled production lines, AI-driven quality control, and sustainable energy systems.',
    startDate: '2024-01-10',
    endDate: '2026-06-30',
    status: 'ongoing',
    budget: 120000000,
    contractor: 'Shah Alam Industrial Developers',
  },
  {
    id: 'sgr-002',
    name: 'Klang Valley Automated Warehouse Systems',
    type: 'machinery',
    state: 'SGR',
    location: 'Klang',
    description: 'Installation of fully automated storage and retrieval systems (AS/RS), robotic picking solutions, and integrated warehouse management systems for e-commerce operations.',
    startDate: '2023-11-01',
    endDate: '2025-03-31',
    status: 'ongoing',
    budget: 38000000,
    contractor: 'Klang Automation Systems',
  },
  {
    id: 'sgr-003',
    name: 'Cyberjaya Tech Park Construction',
    type: 'construction',
    state: 'SGR',
    location: 'Cyberjaya',
    description: 'Construction of a modern technology park with data centers, R&D facilities, and innovation hubs designed for tech startups and multinational corporations.',
    startDate: '2023-06-01',
    endDate: '2025-12-31',
    status: 'ongoing',
    budget: 95000000,
    contractor: 'Cyberjaya Development Corporation',
  },
  {
    id: 'sgr-004',
    name: 'Petaling Jaya Manufacturing Equipment Upgrade',
    type: 'machinery',
    state: 'SGR',
    location: 'Petaling Jaya',
    description: 'Comprehensive upgrade of manufacturing equipment including precision machinery, quality testing instruments, and production automation systems for electronics manufacturing.',
    startDate: '2024-03-01',
    status: 'ongoing',
    budget: 22000000,
    contractor: 'PJ Industrial Technologies',
  },

  // Johor Projects
  {
    id: 'jhr-001',
    name: 'Johor Bahru International Trade Center',
    type: 'construction',
    state: 'JHR',
    location: 'Johor Bahru',
    description: 'Construction of a world-class trade center with exhibition halls, conference facilities, and smart building technologies to promote international business.',
    startDate: '2023-09-01',
    endDate: '2026-03-31',
    status: 'ongoing',
    budget: 180000000,
    contractor: 'Johor Bahru Mega Projects Sdn Bhd',
  },
  {
    id: 'jhr-002',
    name: 'Pasir Gudang Heavy Industries Machinery',
    type: 'machinery',
    state: 'JHR',
    location: 'Pasir Gudang',
    description: 'Installation of heavy industrial machinery for petrochemical processing, including reactors, distillation columns, and advanced safety systems.',
    startDate: '2024-04-01',
    endDate: '2025-10-31',
    status: 'ongoing',
    budget: 65000000,
    contractor: 'Pasir Gudang Industrial Equipment',
  },

  // Penang Projects
  {
    id: 'png-001',
    name: 'Bayan Lepas Semiconductor Fab Expansion',
    type: 'construction',
    state: 'PNG',
    location: 'Bayan Lepas',
    description: 'Expansion of semiconductor fabrication facility with cleanroom construction, advanced HVAC systems, and precision environment controls.',
    startDate: '2024-01-01',
    endDate: '2026-12-31',
    status: 'ongoing',
    budget: 250000000,
    contractor: 'Penang Electronics Construction',
  },
  {
    id: 'png-002',
    name: 'George Town Heritage Building Restoration',
    type: 'construction',
    state: 'PNG',
    location: 'George Town',
    description: 'Restoration and modernization of heritage buildings with careful preservation of historical facades while upgrading internal infrastructure.',
    startDate: '2023-10-01',
    endDate: '2025-06-30',
    status: 'ongoing',
    budget: 18000000,
    contractor: 'Penang Heritage Builders',
  },

  // Sabah Projects
  {
    id: 'sbh-001',
    name: 'Kota Kinabalu Offshore Platform Construction',
    type: 'construction',
    state: 'SBH',
    location: 'Kota Kinabalu',
    description: 'Construction of offshore oil and gas platforms with advanced drilling equipment and safety systems for operations in the South China Sea.',
    startDate: '2023-05-01',
    endDate: '2026-09-30',
    status: 'ongoing',
    budget: 420000000,
    contractor: 'Sabah Offshore Engineering',
  },

  // Sarawak Projects
  {
    id: 'swk-001',
    name: 'Kuching Renewable Energy Plant',
    type: 'construction',
    state: 'SWK',
    location: 'Kuching',
    description: 'Development of a hydroelectric power plant with modern turbines and grid integration systems to support clean energy initiatives.',
    startDate: '2024-02-01',
    endDate: '2027-12-31',
    status: 'ongoing',
    budget: 280000000,
    contractor: 'Sarawak Energy Development',
  },

  // Kedah Projects
  {
    id: 'kdh-001',
    name: 'Alor Setar Agricultural Machinery Center',
    type: 'machinery',
    state: 'KDH',
    location: 'Alor Setar',
    description: 'Establishment of a regional center for agricultural machinery including tractors, harvesters, and irrigation equipment with maintenance facilities.',
    startDate: '2023-12-01',
    endDate: '2025-05-31',
    status: 'ongoing',
    budget: 16000000,
    contractor: 'Kedah AgriMech Solutions',
  },

  // Melaka Projects
  {
    id: 'mlk-001',
    name: 'Melaka Gateway Port Development',
    type: 'construction',
    state: 'MLK',
    location: 'Melaka',
    description: 'Development of a deep-sea port with modern container handling facilities, cruise terminals, and maritime industrial park.',
    startDate: '2023-07-01',
    endDate: '2027-06-30',
    status: 'ongoing',
    budget: 320000000,
    contractor: 'Melaka Gateway Corporation',
  },

  // Completed Projects
  {
    id: 'sgr-005',
    name: 'Subang Jaya Mixed-Use Development',
    type: 'construction',
    state: 'SGR',
    location: 'Subang Jaya',
    description: 'Completed mixed-use development featuring retail spaces, office towers, and residential units with smart building management systems.',
    startDate: '2021-03-01',
    endDate: '2023-12-31',
    status: 'completed',
    budget: 85000000,
    contractor: 'Subang Development Group',
  },
  {
    id: 'prk-003',
    name: 'Kampar University Laboratory Equipment',
    type: 'machinery',
    state: 'PRK',
    location: 'Kampar',
    description: 'Installation of advanced research laboratory equipment including electron microscopes, spectrometers, and automated testing systems for university research facilities.',
    startDate: '2022-06-01',
    endDate: '2023-08-31',
    status: 'completed',
    budget: 8500000,
    contractor: 'Academic Equipment Specialists',
  },
];

// Helper function to get projects by state
export function getProjectsByState(stateCode: string): Project[] {
  return projects.filter(project => project.state === stateCode);
}

// Helper function to get project by ID
export function getProjectById(id: string): Project | undefined {
  return projects.find(project => project.id === id);
}

// Helper function to count projects by state
export function getProjectCountByState(stateCode: string): number {
  return getProjectsByState(stateCode).length;
}
