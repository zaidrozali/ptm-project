import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/disbursements - Fetch disbursements with optional filters
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    // Optional filters
    const projectId = searchParams.get('projectId');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    const state = searchParams.get('state');
    const type = searchParams.get('type');

    // Build where clause
    const where: any = {};

    if (projectId) {
      where.projectId = projectId;
    }

    if (startDate || endDate) {
      where.disbursementDate = {};
      if (startDate) {
        where.disbursementDate.gte = new Date(startDate);
      }
      if (endDate) {
        where.disbursementDate.lte = new Date(endDate);
      }
    }

    // If filtering by state or type, we need to join with projects
    if (state || type) {
      where.project = {};
      if (state) {
        where.project.state = state;
      }
      if (type) {
        where.project.type = type;
      }
    }

    // Fetch disbursements with project info
    const disbursements = await prisma.disbursement.findMany({
      where,
      include: {
        project: {
          select: {
            id: true,
            name: true,
            state: true,
            type: true,
          },
        },
      },
      orderBy: {
        disbursementDate: 'desc',
      },
    });

    return NextResponse.json(disbursements);
  } catch (error) {
    console.error('Error fetching disbursements:', error);
    return NextResponse.json(
      { error: 'Failed to fetch disbursements' },
      { status: 500 }
    );
  }
}

// POST /api/disbursements - Create new disbursement
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { projectId, amount, disbursementDate, description } = body;

    // Validation
    if (!projectId || !amount || !disbursementDate) {
      return NextResponse.json(
        { error: 'Missing required fields: projectId, amount, disbursementDate' },
        { status: 400 }
      );
    }

    if (amount <= 0) {
      return NextResponse.json(
        { error: 'Amount must be greater than 0' },
        { status: 400 }
      );
    }

    // Check if project exists
    const project = await prisma.project.findUnique({
      where: { id: projectId },
      select: { id: true, name: true, financedAmount: true },
    });

    if (!project) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      );
    }

    // Optional: Check if total disbursements would exceed financed amount
    if (project.financedAmount) {
      const existingDisbursements = await prisma.disbursement.aggregate({
        where: { projectId },
        _sum: { amount: true },
      });

      const totalDisbursed = (existingDisbursements._sum.amount || 0) + amount;

      if (totalDisbursed > project.financedAmount) {
        return NextResponse.json(
          {
            error: 'Total disbursements would exceed financed amount',
            warning: true,
            totalDisbursed,
            financedAmount: project.financedAmount,
          },
          { status: 400 }
        );
      }
    }

    // Create disbursement
    const disbursement = await prisma.disbursement.create({
      data: {
        projectId,
        amount,
        disbursementDate: new Date(disbursementDate),
        description: description || null,
      },
      include: {
        project: {
          select: {
            id: true,
            name: true,
            state: true,
            type: true,
          },
        },
      },
    });

    return NextResponse.json(disbursement, { status: 201 });
  } catch (error) {
    console.error('Error creating disbursement:', error);
    return NextResponse.json(
      { error: 'Failed to create disbursement' },
      { status: 500 }
    );
  }
}

// DELETE /api/disbursements?id=xxx - Delete disbursement
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Disbursement ID is required' },
        { status: 400 }
      );
    }

    await prisma.disbursement.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: 'Disbursement deleted' });
  } catch (error) {
    console.error('Error deleting disbursement:', error);
    return NextResponse.json(
      { error: 'Failed to delete disbursement' },
      { status: 500 }
    );
  }
}
