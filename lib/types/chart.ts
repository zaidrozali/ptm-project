import { Project, StateCode, ProjectStatus, ProjectType } from './index';

// Aggregated data for a single state
export interface StateAggregate {
  code: StateCode;
  name: string;
  total: number;
  byStatus: {
    planning: number;
    ongoing: number;
    completed: number;
  };
  byType: {
    machinery: number;
    construction: number;
  };
}

// Chart data structure that extends StateAggregate
export type StateChartData = StateAggregate;

// Props for the main chart component
export interface StateProjectChartProps {
  projects: Project[];
  selectedState: StateCode | null;
  onStateSelect: (state: StateCode | null) => void;
  className?: string;
}

// Props for custom tooltip
export interface ChartTooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: StateChartData;
  }>;
}
