import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/projects/[id] - Get a single project with disbursements
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Fetch project with all disbursements
    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        disbursements: {
          orderBy: {
            disbursementDate: 'desc'
          }
        }
      }
    });

    if (!project) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      );
    }

    // Calculate financial summary
    const totalDisbursed = project.disbursements.reduce(
      (sum, disbursement) => sum + disbursement.amount,
      0
    );

    const remaining = project.financedAmount
      ? project.financedAmount - totalDisbursed
      : null;

    // Return project with financial summary
    return NextResponse.json({
      ...project,
      financialSummary: {
        budget: project.budget,
        financedAmount: project.financedAmount,
        totalDisbursed,
        remaining,
        disbursementCount: project.disbursements.length
      }
    });

  } catch (error) {
    console.error('Error fetching project:', error);
    return NextResponse.json(
      { error: 'Failed to fetch project' },
      { status: 500 }
    );
  }
}

// PUT /api/projects/[id] - Update a project
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    // Check if project exists
    const existingProject = await prisma.project.findUnique({
      where: { id }
    });

    if (!existingProject) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      );
    }

    // Update project
    const updatedProject = await prisma.project.update({
      where: { id },
      data: {
        name: body.name,
        type: body.type,
        state: body.state,
        location: body.location,
        description: body.description,
        startDate: body.startDate ? new Date(body.startDate) : undefined,
        endDate: body.endDate ? new Date(body.endDate) : null,
        status: body.status,
        budget: body.budget !== undefined ? parseFloat(body.budget) : undefined,
        financedAmount: body.financedAmount !== undefined ? parseFloat(body.financedAmount) : undefined,
        contractor: body.contractor !== undefined ? body.contractor : undefined,
        imageUrl: body.imageUrl !== undefined ? body.imageUrl : undefined,
        updatedAt: new Date()
      }
    });

    return NextResponse.json(updatedProject);

  } catch (error) {
    console.error('Error updating project:', error);
    return NextResponse.json(
      { error: 'Failed to update project' },
      { status: 500 }
    );
  }
}

// DELETE /api/projects/[id] - Delete a project
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Check if project exists
    const existingProject = await prisma.project.findUnique({
      where: { id }
    });

    if (!existingProject) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      );
    }

    // Delete project (disbursements will be cascade deleted)
    await prisma.project.delete({
      where: { id }
    });

    return NextResponse.json({
      success: true,
      message: 'Project and all associated disbursements deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting project:', error);
    return NextResponse.json(
      { error: 'Failed to delete project' },
      { status: 500 }
    );
  }
}
