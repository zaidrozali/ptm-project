'use client'

import { ChartTooltipProps } from '@/lib/types/chart';

export default function ChartTooltip({ active, payload }: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const data = payload[0].payload;

  return (
    <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-4 min-w-[200px]">
      <h3 className="font-semibold text-gray-900 mb-3 text-sm">
        {data.name}
      </h3>

      <div className="space-y-2">
        {/* Total Projects */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Total Projects:</span>
          <span className="font-semibold text-gray-900">{data.total}</span>
        </div>

        {/* Status Breakdown */}
        {data.total > 0 && (
          <>
            <div className="border-t border-gray-100 pt-2 mt-2">
              <p className="text-xs text-gray-500 mb-1.5 font-medium">By Status</p>
              <div className="space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">
                    <span className="inline-block w-2 h-2 rounded-full bg-gray-400 mr-1.5"></span>
                    Planning
                  </span>
                  <span className="font-medium text-gray-700">{data.byStatus.planning}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">
                    <span className="inline-block w-2 h-2 rounded-full bg-yellow-400 mr-1.5"></span>
                    Ongoing
                  </span>
                  <span className="font-medium text-gray-700">{data.byStatus.ongoing}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">
                    <span className="inline-block w-2 h-2 rounded-full bg-green-400 mr-1.5"></span>
                    Completed
                  </span>
                  <span className="font-medium text-gray-700">{data.byStatus.completed}</span>
                </div>
              </div>
            </div>

            {/* Type Breakdown */}
            <div className="border-t border-gray-100 pt-2">
              <p className="text-xs text-gray-500 mb-1.5 font-medium">By Type</p>
              <div className="space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">
                    <span className="inline-block w-2 h-2 rounded-full bg-blue-400 mr-1.5"></span>
                    Machinery
                  </span>
                  <span className="font-medium text-gray-700">{data.byType.machinery}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">
                    <span className="inline-block w-2 h-2 rounded-full bg-purple-400 mr-1.5"></span>
                    Construction
                  </span>
                  <span className="font-medium text-gray-700">{data.byType.construction}</span>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Empty State Message */}
        {data.total === 0 && (
          <p className="text-xs text-gray-500 italic mt-1">
            No projects in this state
          </p>
        )}
      </div>
    </div>
  );
}
