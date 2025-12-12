import { Project, StateCode } from '@/lib/types';
import { StateChartData, StateAggregate } from '@/lib/types/chart';
import { malaysianStates } from '@/lib/data/states';

/**
 * Aggregates projects by state, including breakdowns by status and type
 * @param projects Array of projects to aggregate
 * @returns Array of state aggregates sorted alphabetically by state name
 */
export function aggregateProjectsByState(projects: Project[]): StateChartData[] {
  // Initialize a map for all 14 Malaysian states
  const stateCounts = new Map<StateCode, StateAggregate>();

  // Initialize all states with zero counts
  malaysianStates.forEach((state) => {
    stateCounts.set(state.code, {
      code: state.code,
      name: state.name,
      total: 0,
      byStatus: {
        planning: 0,
        ongoing: 0,
        completed: 0,
      },
      byType: {
        machinery: 0,
        construction: 0,
      },
    });
  });

  // Count projects for each state
  projects.forEach((project) => {
    const aggregate = stateCounts.get(project.state as StateCode);
    if (aggregate) {
      aggregate.total++;
      aggregate.byStatus[project.status]++;
      aggregate.byType[project.type]++;
    }
  });

  // Convert map to array and sort alphabetically by state name
  return Array.from(stateCounts.values()).sort((a, b) =>
    a.name.localeCompare(b.name)
  );
}

/**
 * Gets the appropriate bar color based on state
 * @param isSelected Whether the bar is currently selected
 * @param isHovered Whether the bar is currently hovered
 * @returns Hex color code
 */
export function getBarColor(isSelected: boolean, isHovered: boolean): string {
  if (isSelected) return '#1e40af'; // blue-800
  if (isHovered) return '#3b82f6'; // blue-500
  return '#2563eb'; // blue-600
}

/**
 * Formats the tooltip data for display
 * @param aggregate State aggregate data
 * @returns Formatted string for tooltip
 */
export function formatTooltipData(aggregate: StateAggregate): string {
  if (aggregate.total === 0) {
    return 'No projects';
  }

  const statusBreakdown = `Planning: ${aggregate.byStatus.planning}, Ongoing: ${aggregate.byStatus.ongoing}, Completed: ${aggregate.byStatus.completed}`;
  const typeBreakdown = `Machinery: ${aggregate.byType.machinery}, Construction: ${aggregate.byType.construction}`;

  return `${aggregate.total} projects\n${statusBreakdown}\n${typeBreakdown}`;
}
