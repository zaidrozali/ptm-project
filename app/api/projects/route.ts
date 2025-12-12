import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ProjectType, ProjectStatus, Prisma } from '@prisma/client';

// GET /api/projects - Get all projects with optional filtering
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    // Extract query parameters
    const search = searchParams.get('search');
    const type = searchParams.get('type');
    const status = searchParams.get('status');
    const state = searchParams.get('state');
    const budgetMin = searchParams.get('budgetMin');
    const budgetMax = searchParams.get('budgetMax');
    const dateFrom = searchParams.get('dateFrom');
    const dateTo = searchParams.get('dateTo');

    // Build the where clause
    const where: Prisma.ProjectWhereInput = {};

    // Search filter
    if (search) {
      const searchLower = search.toLowerCase();
      where.OR = [
        { name: { contains: searchLower } },
        { location: { contains: searchLower } },
        { description: { contains: searchLower } },
        { contractor: { contains: searchLower } },
      ];
    }

    // Type filter
    if (type && type !== 'all') {
      where.type = type as ProjectType;
    }

    // Status filter
    if (status && status !== 'all') {
      where.status = status as ProjectStatus;
    }

    // State filter
    if (state && state !== 'all') {
      where.state = state;
    }

    // Budget filter
    if (budgetMin || budgetMax) {
      where.budget = {};
      if (budgetMin) {
        where.budget.gte = parseFloat(budgetMin);
      }
      if (budgetMax) {
        where.budget.lte = parseFloat(budgetMax);
      }
    }

    // Date range filter
    if (dateFrom || dateTo) {
      where.startDate = {};
      if (dateFrom) {
        where.startDate.gte = new Date(dateFrom);
      }
      if (dateTo) {
        where.startDate.lte = new Date(dateTo);
      }
    }

    // Fetch projects from database
    const projects = await prisma.project.findMany({
      where,
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}

// POST /api/projects - Create a new project
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const project = await prisma.project.create({
      data: {
        name: body.name,
        type: body.type,
        state: body.state,
        location: body.location,
        description: body.description,
        startDate: new Date(body.startDate),
        endDate: body.endDate ? new Date(body.endDate) : null,
        status: body.status,
        budget: body.budget ? parseFloat(body.budget) : null,
        financedAmount: body.financedAmount ? parseFloat(body.financedAmount) : null,
        contractor: body.contractor || null,
        imageUrl: body.imageUrl || null,
      },
    });

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    console.error('Error creating project:', error);
    return NextResponse.json(
      { error: 'Failed to create project' },
      { status: 500 }
    );
  }
}
