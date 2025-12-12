import { z } from 'zod';
import { StateCode } from '@/lib/types';

// All Malaysian state codes
const stateCodes: StateCode[] = [
  'JHR', 'KDH', 'KTN', 'MLK', 'NSN', 'PHG',
  'PRK', 'PLS', 'PNG', 'SBH', 'SGR', 'SWK',
  'TRG', 'WP'
];

// Zod schema for project import validation
export const ProjectImportSchema = z.object({
  name: z.string()
    .min(1, "Project name is required")
    .max(200, "Project name must be less than 200 characters"),

  type: z.enum(['machinery', 'construction'], {
    errorMap: () => ({ message: "Type must be 'machinery' or 'construction'" })
  }),

  state: z.enum(stateCodes as [StateCode, ...StateCode[]], {
    errorMap: () => ({
      message: `State must be one of: ${stateCodes.join(', ')}`
    })
  }),

  location: z.string()
    .min(1, "Location is required")
    .max(200, "Location must be less than 200 characters"),

  description: z.string()
    .min(1, "Description is required"),

  startDate: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Start date must be in YYYY-MM-DD format")
    .refine((date) => !isNaN(Date.parse(date)), "Start date is invalid"),

  endDate: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "End date must be in YYYY-MM-DD format")
    .refine((date) => !isNaN(Date.parse(date)), "End date is invalid")
    .optional()
    .or(z.literal('')),

  status: z.enum(['planning', 'ongoing', 'completed'], {
    errorMap: () => ({ message: "Status must be 'planning', 'ongoing', or 'completed'" })
  }),

  budget: z.number()
    .nonnegative("Budget must be a positive number")
    .optional(),

  financedAmount: z.number()
    .nonnegative("Financed amount must be a positive number")
    .optional(),

  contractor: z.string()
    .max(200, "Contractor name must be less than 200 characters")
    .optional(),
}).refine((data) => {
  // Cross-field validation: endDate must be after startDate
  if (data.endDate && data.endDate !== '') {
    const start = new Date(data.startDate);
    const end = new Date(data.endDate);
    return end >= start;
  }
  return true;
}, {
  message: "End date must be after or equal to start date",
  path: ['endDate']
});

export type ProjectImportData = z.infer<typeof ProjectImportSchema>;

// Validation error type for better error handling
export interface ValidationError {
  row: number;
  field: string;
  value: unknown;
  message: string;
}

// Validate a single project
export function validateProject(data: unknown, rowIndex: number): {
  success: boolean;
  data?: ProjectImportData;
  errors?: ValidationError[];
} {
  const result = ProjectImportSchema.safeParse(data);

  if (result.success) {
    return { success: true, data: result.data };
  }

  const errors: ValidationError[] = result.error.issues.map((issue) => ({
    row: rowIndex,
    field: issue.path[0]?.toString() || 'unknown',
    value: data && typeof data === 'object' ? (data as Record<string, unknown>)[issue.path[0] as string] : undefined,
    message: issue.message,
  }));

  return { success: false, errors };
}

// Validate an array of projects
export function validateProjects(data: unknown[]): {
  valid: ProjectImportData[];
  errors: ValidationError[];
} {
  const valid: ProjectImportData[] = [];
  const errors: ValidationError[] = [];

  data.forEach((item, index) => {
    const result = validateProject(item, index + 1); // 1-indexed for user display

    if (result.success && result.data) {
      valid.push(result.data);
    } else if (result.errors) {
      errors.push(...result.errors);
    }
  });

  return { valid, errors };
}
