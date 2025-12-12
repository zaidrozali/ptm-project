import * as XLSX from 'xlsx';

/**
 * Generate an Excel template file for project imports
 * Returns a Blob that can be downloaded
 */
export function generateExcelTemplate(): Blob {
  // Define column headers
  const headers = [
    'Project Name',
    'Type',
    'State',
    'Location',
    'Description',
    'Start Date',
    'End Date',
    'Status',
    'Budget',
    'Contractor'
  ];

  // Define validation/help row
  const validationRow = [
    'Required',
    'machinery/construction',
    'JHR/KDH/KTN/MLK/NSN/PHG/PRK/PLS/PNG/SBH/SGR/SWK/TRG/WP',
    'Required',
    'Required',
    'YYYY-MM-DD',
    'YYYY-MM-DD (Optional)',
    'planning/ongoing/completed',
    'Number (Optional)',
    'Optional'
  ];

  // Example data rows
  const examples = [
    [
      'ECRL Tunnel Project',
      'construction',
      'PRK',
      'Ipoh',
      'East Coast Rail Link tunnel construction through limestone hills',
      '2024-01-15',
      '2025-12-31',
      'ongoing',
      5000000,
      'China Communications Construction'
    ],
    [
      'LRT3 Machinery',
      'machinery',
      'SGR',
      'Shah Alam',
      'LRT Line 3 tunnel boring machines and heavy machinery',
      '2023-06-01',
      '2024-08-30',
      'completed',
      3500000,
      'Gamuda Berhad'
    ],
    [
      'Smart City Initiative',
      'construction',
      'JHR',
      'Johor Bahru',
      'IoT infrastructure and smart city development project',
      '2025-01-01',
      '',
      'planning',
      2000000,
      ''
    ]
  ];

  // Combine all rows
  const data = [headers, validationRow, ...examples];

  // Create worksheet
  const worksheet = XLSX.utils.aoa_to_sheet(data);

  // Set column widths
  worksheet['!cols'] = [
    { wch: 25 }, // Project Name
    { wch: 15 }, // Type
    { wch: 8 },  // State
    { wch: 20 }, // Location
    { wch: 50 }, // Description
    { wch: 12 }, // Start Date
    { wch: 12 }, // End Date
    { wch: 12 }, // Status
    { wch: 12 }, // Budget
    { wch: 25 }  // Contractor
  ];

  // Apply styles to header row
  const headerStyle = {
    font: { bold: true, color: { rgb: 'FFFFFF' } },
    fill: { fgColor: { rgb: '4472C4' } },
    alignment: { horizontal: 'center', vertical: 'center' }
  };

  // Apply styles to validation row
  const validationStyle = {
    font: { italic: true, color: { rgb: '666666' } },
    fill: { fgColor: { rgb: 'F2F2F2' } },
    alignment: { horizontal: 'left', vertical: 'center' }
  };

  // Apply header styles (row 1)
  headers.forEach((_, colIndex) => {
    const cellRef = XLSX.utils.encode_cell({ r: 0, c: colIndex });
    if (!worksheet[cellRef]) worksheet[cellRef] = { t: 's', v: '' };
    worksheet[cellRef].s = headerStyle;
  });

  // Apply validation row styles (row 2)
  validationRow.forEach((_, colIndex) => {
    const cellRef = XLSX.utils.encode_cell({ r: 1, c: colIndex });
    if (!worksheet[cellRef]) worksheet[cellRef] = { t: 's', v: '' };
    worksheet[cellRef].s = validationStyle;
  });

  // Create workbook
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Projects');

  // Generate binary string
  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });

  // Create Blob
  const blob = new Blob([excelBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  });

  return blob;
}

/**
 * Trigger download of the Excel template
 */
export function downloadExcelTemplate(): void {
  const blob = generateExcelTemplate();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'malaysia-projects-template.xlsx';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
