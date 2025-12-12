'use client'

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { StateProjectChartProps } from '@/lib/types/chart';
import { aggregateProjectsByState, getBarColor } from '@/lib/utils/chartData';
import ChartTooltip from './ChartTooltip';
import { StateCode } from '@/lib/types';

export default function StateProjectChart({
  projects,
  selectedState,
  onStateSelect,
  className = '',
}: StateProjectChartProps) {
  const [hoveredState, setHoveredState] = useState<StateCode | null>(null);

  // Aggregate projects by state - memoized for performance
  const chartData = useMemo(
    () => aggregateProjectsByState(projects),
    [projects]
  );

  // Handle bar click - toggle selection
  const handleBarClick = (data: any) => {
    const stateCode = data.code as StateCode;
    // Toggle: if already selected, deselect; otherwise select
    if (selectedState === stateCode) {
      onStateSelect(null);
    } else {
      onStateSelect(stateCode);
    }
  };

  return (
    <motion.div
      className={`w-full ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
          onClick={(data) => {
            if (data && data.activePayload) {
              handleBarClick(data.activePayload[0].payload);
            }
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />

          <XAxis
            dataKey="name"
            angle={-45}
            textAnchor="end"
            height={100}
            tick={{ fontSize: 12, fill: '#4b5563' }}
            stroke="#9ca3af"
          />

          <YAxis
            tick={{ fontSize: 12, fill: '#4b5563' }}
            stroke="#9ca3af"
            label={{
              value: 'Project Count',
              angle: -90,
              position: 'insideLeft',
              style: { fontSize: 12, fill: '#4b5563' },
            }}
          />

          <Tooltip
            content={<ChartTooltip />}
            cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }}
          />

          <Bar
            dataKey="total"
            radius={[8, 8, 0, 0]}
            cursor="pointer"
            onMouseEnter={(data) => setHoveredState(data.code)}
            onMouseLeave={() => setHoveredState(null)}
          >
            {chartData.map((entry, index) => {
              const isSelected = entry.code === selectedState;
              const isHovered = entry.code === hoveredState;
              const isEmpty = entry.total === 0;

              let fillColor = getBarColor(isSelected, isHovered);

              // Empty states get gray color
              if (isEmpty) {
                fillColor = '#e5e7eb'; // gray-200
              }

              return (
                <Cell
                  key={`cell-${index}`}
                  fill={fillColor}
                  stroke={isSelected ? '#1e40af' : 'transparent'}
                  strokeWidth={isSelected ? 2 : 0}
                  style={{
                    transition: 'all 0.3s ease',
                  }}
                />
              );
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-gray-600">
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 bg-blue-600 rounded"></div>
          <span>Normal</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 bg-blue-800 rounded border-2 border-blue-800"></div>
          <span>Selected</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 bg-gray-200 rounded"></div>
          <span>No Projects</span>
        </div>
        <div className="text-gray-500 italic">
          Click any bar to filter
        </div>
      </div>
    </motion.div>
  );
}
