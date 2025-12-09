import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/projects/stats - Get project statistics
export async function GET() {
  try {
    // Get total count
    const total = await prisma.project.count();

    // Get counts by status
    const byStatus = await prisma.project.groupBy({
      by: ['status'],
      _count: true,
    });

    // Get counts by state
    const byState = await prisma.project.groupBy({
      by: ['state'],
      _count: true,
    });

    // Get counts by type
    const byType = await prisma.project.groupBy({
      by: ['type'],
      _count: true,
    });

    return NextResponse.json({
      total,
      byStatus: byStatus.reduce((acc, item) => {
        acc[item.status] = item._count;
        return acc;
      }, {} as Record<string, number>),
      byState: byState.reduce((acc, item) => {
        acc[item.state] = item._count;
        return acc;
      }, {} as Record<string, number>),
      byType: byType.reduce((acc, item) => {
        acc[item.type] = item._count;
        return acc;
      }, {} as Record<string, number>),
    });
  } catch (error) {
    console.error('Error fetching project stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch project statistics' },
      { status: 500 }
    );
  }
}
