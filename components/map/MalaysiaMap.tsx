'use client'

import { useState } from 'react';
import { StateCode } from '@/lib/types';
import { statePathsData, MAP_VIEWBOX } from '@/lib/data/mapPaths';
import StateShape from './StateShape';
import { getStateName } from '@/lib/data/states';
import { getProjectCount } from '@/lib/utils';

interface MalaysiaMapProps {
  onStateSelect: (state: StateCode) => void;
  selectedState: StateCode | null;
}

export default function MalaysiaMap({ onStateSelect, selectedState }: MalaysiaMapProps) {
  const [hoveredState, setHoveredState] = useState<StateCode | null>(null);

  const handleStateClick = (code: StateCode) => {
    if (selectedState === code) {
      onStateSelect(null as any); // Deselect if clicking same state
    } else {
      onStateSelect(code);
    }
  };

  return (
    <div className="relative">
      {/* Tooltip */}
      {hoveredState && (
        <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-lg shadow-lg border border-gray-200 z-10 pointer-events-none">
          <p className="font-semibold text-gray-900">{getStateName(hoveredState)}</p>
          <p className="text-sm text-gray-600">
            {getProjectCount(hoveredState)} project{getProjectCount(hoveredState) !== 1 ? 's' : ''}
          </p>
        </div>
      )}

      {/* SVG Map */}
      <svg
        viewBox={MAP_VIEWBOX}
        className="w-full h-auto"
        style={{ maxHeight: '500px' }}
      >
        {statePathsData.map(statePath => (
          <StateShape
            key={statePath.code}
            path={statePath}
            isHovered={hoveredState === statePath.code}
            isSelected={selectedState === statePath.code}
            onHover={setHoveredState}
            onClick={handleStateClick}
          />
        ))}
      </svg>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-slate-100 border-2 border-slate-300 rounded"></div>
          <span>Default</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-300 border-2 border-blue-400 rounded"></div>
          <span>Hover</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-600 border-2 border-blue-700 rounded"></div>
          <span>Selected</span>
        </div>
      </div>

      {/* Instructions */}
      <p className="mt-4 text-sm text-gray-500 text-center">
        Click on a state to view its projects
      </p>
    </div>
  );
}
