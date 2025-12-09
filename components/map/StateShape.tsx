'use client'

import { StatePath, StateCode } from '@/lib/types';
import { cn } from '@/lib/utils';

interface StateShapeProps {
  path: StatePath;
  isHovered: boolean;
  isSelected: boolean;
  onHover: (code: StateCode | null) => void;
  onClick: (code: StateCode) => void;
}

export default function StateShape({
  path,
  isHovered,
  isSelected,
  onHover,
  onClick
}: StateShapeProps) {
  return (
    <path
      d={path.d}
      className={cn(
        'transition-all duration-300 cursor-pointer stroke-2',
        {
          'fill-blue-600 stroke-blue-700': isSelected,
          'fill-blue-300 stroke-blue-400': isHovered && !isSelected,
          'fill-slate-100 stroke-slate-300': !isHovered && !isSelected,
          'hover:fill-blue-200': !isSelected,
        }
      )}
      onMouseEnter={() => onHover(path.code)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onClick(path.code)}
      strokeWidth="2"
    />
  );
}
