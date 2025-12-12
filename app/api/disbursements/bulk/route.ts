import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Type for disbursement import data from Excel
interface DisbursementImportData {
  projectName: string;
  amount: number;
  disbursementDate: string;
  description?: string;
}

// Validation error structure
interface ValidationError {
  row: number;
  field: string;
  message: string;
}

// Validate a single disbursement record
function validateDisbursement(data: any, rowIndex: number): { valid: boolean; errors: ValidationError[] } {
  const errors: ValidationError[] = [];

  // Validate project name
  if (!data.projectName || typeof data.projectName !== 'string' || data.projectName.trim() === '') {
    errors.push({
      row: rowIndex,
      field: 'projectName',
      message: 'Project name is required'
    });
  }

  // Validate amount
  if (data.amount === undefined || data.amount === null) {
    errors.push({
      row: rowIndex,
      field: 'amount',
      message: 'Amount is required'
    });
  } else if (typeof data.amount !== 'number' || data.amount <= 0) {
    errors.push({
      row: rowIndex,
      field: 'amount',
      message: 'Amount must be a positive number'
    });
  }

  // Validate disbursement date
  if (!data.disbursementDate || typeof data.disbursementDate !== 'string') {
    errors.push({
      row: rowIndex,
      field: 'disbursementDate',
      message: 'Disbursement date is required'
    });
  } else {
    const date = new Date(data.disbursementDate);
    if (isNaN(date.getTime())) {
      errors.push({
        row: rowIndex,
        field: 'disbursementDate',
        message: 'Invalid date format. Use YYYY-MM-DD'
      });
    }
  }

  // Validate description (optional, but if provided must be string)
  if (data.description !== undefined && data.description !== null && typeof data.description !== 'string') {
    errors.push({
      row: rowIndex,
      field: 'description',
      message: 'Description must be a string'
    });
  }

  return { valid: errors.length === 0, errors };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { disbursements } = body;

    // Validate request body
    if (!disbursements || !Array.isArray(disbursements)) {
      return NextResponse.json(
        { success: false, error: 'Invalid request: disbursements array is required' },
        { status: 400 }
      );
    }

    if (disbursements.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No disbursements to import' },
        { status: 400 }
      );
    }

    if (disbursements.length > 500) {
      return NextResponse.json(
        { success: false, error: 'Too many disbursements. Maximum 500 disbursements per import' },
        { status: 400 }
      );
    }

    // Validate all disbursements
    const validationErrors: ValidationError[] = [];
    const validDisbursements: DisbursementImportData[] = [];

    disbursements.forEach((disbursement, index) => {
      const validation = validateDisbursement(disbursement, index + 1);
      if (!validation.valid) {
        validationErrors.push(...validation.errors);
      } else {
        validDisbursements.push(disbursement as DisbursementImportData);
      }
    });

    // If any validation errors, reject the entire import
    if (validationErrors.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed',
          errors: validationErrors
        },
        { status: 400 }
      );
    }

    // Extract unique project names from validated disbursements
    const projectNames = [...new Set(validDisbursements.map(d => d.projectName))];

    // Fetch all referenced projects in one query
    const projects = await prisma.project.findMany({
      where: {
        name: {
          in: projectNames
        }
      },
      select: {
        id: true,
        name: true,
        financedAmount: true
      }
    });

    // Create a map of project name to project data
    const projectMap = new Map(projects.map(p => [p.name, p]));

    // Verify all projects exist
    const missingProjects = projectNames.filter(name => !projectMap.has(name));
    if (missingProjects.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Some projects not found',
          missingProjects
        },
        { status: 404 }
      );
    }

    // Group disbursements by project for validation
    const disbursementsByProject = new Map<string, DisbursementImportData[]>();
    validDisbursements.forEach(d => {
      if (!disbursementsByProject.has(d.projectName)) {
        disbursementsByProject.set(d.projectName, []);
      }
      disbursementsByProject.get(d.projectName)!.push(d);
    });

    // Validate that total disbursements don't exceed financed amount
    const financingErrors: string[] = [];

    for (const [projectName, projectDisbursements] of disbursementsByProject) {
      const project = projectMap.get(projectName)!;

      if (project.financedAmount) {
        // Get existing disbursements for this project
        const existingDisbursements = await prisma.disbursement.aggregate({
          where: { projectId: project.id },
          _sum: { amount: true }
        });

        const existingTotal = existingDisbursements._sum.amount || 0;
        const newTotal = projectDisbursements.reduce((sum, d) => sum + d.amount, 0);
        const grandTotal = existingTotal + newTotal;

        if (grandTotal > project.financedAmount) {
          financingErrors.push(
            `Project "${projectName}": Total disbursements (RM ${grandTotal.toLocaleString()}) would exceed financed amount (RM ${project.financedAmount.toLocaleString()})`
          );
        }
      }
    }

    // If financing errors, reject the import
    if (financingErrors.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Financing validation failed',
          financingErrors
        },
        { status: 400 }
      );
    }

    // Import disbursements in a single transaction (all-or-nothing)
    const createdDisbursements = await prisma.$transaction(async (tx) => {
      const created = [];

      for (const disbursement of validDisbursements) {
        const project = projectMap.get(disbursement.projectName)!;

        const newDisbursement = await tx.disbursement.create({
          data: {
            projectId: project.id,
            amount: disbursement.amount,
            disbursementDate: new Date(disbursement.disbursementDate),
            description: disbursement.description || null
          },
          include: {
            project: {
              select: {
                id: true,
                name: true,
                state: true,
                type: true
              }
            }
          }
        });

        created.push(newDisbursement);
      }

      return created;
    });

    // Return success response
    return NextResponse.json({
      success: true,
      imported: createdDisbursements.length,
      disbursements: createdDisbursements,
      summary: {
        total: createdDisbursements.length,
        byProject: Array.from(disbursementsByProject.entries()).map(([projectName, disbs]) => ({
          project: projectName,
          count: disbs.length,
          total: disbs.reduce((sum, d) => sum + d.amount, 0)
        }))
      }
    });

  } catch (error) {
    console.error('Bulk disbursement import error:', error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to import disbursements'
      },
      { status: 500 }
    );
  }
}
