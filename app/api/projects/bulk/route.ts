import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ProjectImportData, validateProjects } from '@/lib/validation/project.schema';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { projects } = body;

    // Validate request body
    if (!projects || !Array.isArray(projects)) {
      return NextResponse.json(
        { success: false, error: 'Invalid request: projects array is required' },
        { status: 400 }
      );
    }

    if (projects.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No projects to import' },
        { status: 400 }
      );
    }

    if (projects.length > 500) {
      return NextResponse.json(
        { success: false, error: 'Too many projects. Maximum 500 projects per import' },
        { status: 400 }
      );
    }

    // Validate all projects with Zod
    const validationResult = validateProjects(projects);

    if (validationResult.errors.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed',
          errors: validationResult.errors
        },
        { status: 400 }
      );
    }

    const validProjects = validationResult.valid;

    // Track what was created vs updated
    const creates: string[] = [];
    const updates: string[] = [];

    // Import projects in a single transaction (all-or-nothing)
    await prisma.$transaction(async (tx) => {
      for (const project of validProjects) {
        // Check if project already exists
        const existing = await tx.project.findUnique({
          where: { name: project.name }
        });

        // Upsert the project
        await tx.project.upsert({
          where: { name: project.name },
          update: {
            type: project.type,
            state: project.state,
            location: project.location,
            description: project.description,
            startDate: new Date(project.startDate),
            endDate: project.endDate ? new Date(project.endDate) : null,
            status: project.status,
            budget: project.budget ?? null,
            financedAmount: project.financedAmount ?? null,
            contractor: project.contractor ?? null,
            updatedAt: new Date()
          },
          create: {
            name: project.name,
            type: project.type,
            state: project.state,
            location: project.location,
            description: project.description,
            startDate: new Date(project.startDate),
            endDate: project.endDate ? new Date(project.endDate) : null,
            status: project.status,
            budget: project.budget ?? null,
            financedAmount: project.financedAmount ?? null,
            contractor: project.contractor ?? null,
          }
        });

        // Track if it was an update or create
        if (existing) {
          updates.push(project.name);
        } else {
          creates.push(project.name);
        }
      }
    });

    // Return success response
    return NextResponse.json({
      success: true,
      imported: validProjects.length,
      created: creates.length,
      updated: updates.length,
      summary: {
        total: validProjects.length,
        creates: creates,
        updates: updates
      }
    });

  } catch (error) {
    console.error('Bulk import error:', error);

    // Handle Prisma errors
    if (error && typeof error === 'object' && 'code' in error) {
      if (error.code === 'P2002') {
        return NextResponse.json(
          {
            success: false,
            error: 'Duplicate project name found. Each project must have a unique name.'
          },
          { status: 400 }
        );
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to import projects'
      },
      { status: 500 }
    );
  }
}
