import * as XLSX from 'xlsx';
import { ProjectImportData, validateProjects, ValidationError } from '../validation/project.schema';

// Expected column headers in Excel file
const EXPECTED_HEADERS = [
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

// Parsed row from Excel (before validation)
export interface ParsedRow {
  rowNumber: number;
  data: Partial<ProjectImportData>;
  raw: Record<string, unknown>;
}

// Parse result
export interface ParseResult {
  success: boolean;
  data?: ParsedRow[];
  error?: string;
}

// Duplicate information
export interface DuplicateInfo {
  rowNumber: number;
  projectName: string;
}

/**
 * Parse an Excel file and extract project data
 */
export async function parseExcelFile(file: File): Promise<ParseResult> {
  try {
    // Read file as array buffer
    const arrayBuffer = await file.arrayBuffer();

    // Parse workbook
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });

    // Get first worksheet
    const firstSheetName = workbook.SheetNames[0];
    if (!firstSheetName) {
      return { success: false, error: 'Excel file is empty (no worksheets found)' };
    }

    const worksheet = workbook.Sheets[firstSheetName];

    // Convert to JSON (first row as headers)
    const jsonData = XLSX.utils.sheet_to_json(worksheet, { defval: '' });

    if (jsonData.length === 0) {
      return { success: false, error: 'Excel file is empty (no data rows found)' };
    }

    // Validate headers
    const firstRow = jsonData[0] as Record<string, unknown>;
    const headers = Object.keys(firstRow);

    const headerValidation = validateHeaders(headers);
    if (!headerValidation.valid) {
      return { success: false, error: headerValidation.error };
    }

    // Parse each row
    const parsedRows: ParsedRow[] = jsonData.map((row, index) => {
      const rowData = row as Record<string, unknown>;

      return {
        rowNumber: index + 2, // +2 because: +1 for 1-indexing, +1 for header row
        data: mapRowToProject(rowData),
        raw: rowData
      };
    }).filter(row => !isEmptyRow(row.data)); // Filter out completely empty rows

    if (parsedRows.length === 0) {
      return { success: false, error: 'No valid data rows found in Excel file' };
    }

    return { success: true, data: parsedRows };

  } catch (error) {
    console.error('Excel parsing error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to parse Excel file. File may be corrupted.'
    };
  }
}

/**
 * Validate Excel headers
 */
function validateHeaders(headers: string[]): { valid: boolean; error?: string } {
  // Check if all required headers are present (allowing for different order)
  const requiredHeaders = EXPECTED_HEADERS.filter(h =>
    !['End Date', 'Budget', 'Contractor'].includes(h)
  );

  const missingHeaders = requiredHeaders.filter(required =>
    !headers.some(header => header.toLowerCase().trim() === required.toLowerCase())
  );

  if (missingHeaders.length > 0) {
    return {
      valid: false,
      error: `Missing required columns: ${missingHeaders.join(', ')}`
    };
  }

  return { valid: true };
}

/**
 * Map Excel row to ProjectImportData structure
 */
function mapRowToProject(row: Record<string, unknown>): Partial<ProjectImportData> {
  // Helper to get value by column name (case-insensitive)
  const getValue = (columnName: string): unknown => {
    const key = Object.keys(row).find(
      k => k.toLowerCase().trim() === columnName.toLowerCase()
    );
    return key ? row[key] : undefined;
  };

  // Helper to convert to string and trim
  const toString = (value: unknown): string => {
    if (value === null || value === undefined) return '';
    return String(value).trim();
  };

  // Helper to parse budget
  const parseBudget = (value: unknown): number | undefined => {
    if (!value || value === '') return undefined;
    const num = typeof value === 'number' ? value : parseFloat(String(value).replace(/[^0-9.-]/g, ''));
    return isNaN(num) ? undefined : num;
  };

  return {
    name: toString(getValue('Project Name')),
    type: toString(getValue('Type')).toLowerCase() as 'machinery' | 'construction',
    state: toString(getValue('State')).toUpperCase() as any,
    location: toString(getValue('Location')),
    description: toString(getValue('Description')),
    startDate: toString(getValue('Start Date')),
    endDate: toString(getValue('End Date')) || undefined,
    status: toString(getValue('Status')).toLowerCase() as 'planning' | 'ongoing' | 'completed',
    budget: parseBudget(getValue('Budget')),
    contractor: toString(getValue('Contractor')) || undefined,
  };
}

/**
 * Check if a row is completely empty
 */
function isEmptyRow(data: Partial<ProjectImportData>): boolean {
  return !data.name &&
         !data.type &&
         !data.state &&
         !data.location &&
         !data.description &&
         !data.startDate;
}

/**
 * Detect duplicate project names
 */
export function detectDuplicates(
  parsedData: ParsedRow[],
  existingProjectNames: string[]
): DuplicateInfo[] {
  const duplicates: DuplicateInfo[] = [];
  const existingNamesSet = new Set(existingProjectNames.map(name => name.toLowerCase()));

  parsedData.forEach((row) => {
    const projectName = row.data.name;
    if (projectName && existingNamesSet.has(projectName.toLowerCase())) {
      duplicates.push({
        rowNumber: row.rowNumber,
        projectName: projectName
      });
    }
  });

  return duplicates;
}

/**
 * Detect duplicate names within the Excel file itself
 */
export function detectInternalDuplicates(parsedData: ParsedRow[]): DuplicateInfo[] {
  const duplicates: DuplicateInfo[] = [];
  const nameMap = new Map<string, number>();

  parsedData.forEach((row) => {
    const projectName = row.data.name;
    if (projectName) {
      const normalizedName = projectName.toLowerCase();
      const firstOccurrence = nameMap.get(normalizedName);

      if (firstOccurrence !== undefined) {
        // This is a duplicate
        duplicates.push({
          rowNumber: row.rowNumber,
          projectName: projectName
        });
      } else {
        // First occurrence
        nameMap.set(normalizedName, row.rowNumber);
      }
    }
  });

  return duplicates;
}

/**
 * Validate parsed data
 */
export function validateParsedData(parsedRows: ParsedRow[]): {
  valid: ProjectImportData[];
  errors: ValidationError[];
  hasErrors: boolean;
} {
  // Extract data array for validation
  const dataToValidate = parsedRows.map(row => row.data);

  // Validate using Zod schema
  const result = validateProjects(dataToValidate);

  return {
    valid: result.valid,
    errors: result.errors,
    hasErrors: result.errors.length > 0
  };
}
