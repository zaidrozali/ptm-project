'use client'

import Link from 'next/link';
import { Project } from '@/lib/types';
import { getStatusColor, getTypeColor, formatBudget, getYear } from '@/lib/utils';
import { MapPin, Calendar, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link
        href={`/projects/${project.id}`}
        className="group block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100"
      >
        {/* Content */}
        <div className="p-5">
          {/* Badges */}
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className={`text-xs px-2.5 py-1 rounded-full font-medium border ${getTypeColor(project.type)}`}>
              {project.type === 'machinery' ? 'Machinery' : 'Construction'}
            </span>
            <span className={`text-xs px-2.5 py-1 rounded-full font-medium border ${getStatusColor(project.status)}`}>
              {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-semibold mb-2 group-hover:text-blue-600 transition-colors line-clamp-2 min-h-[3.5rem]">
            {project.name}
          </h3>

          {/* Description */}
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 min-h-[2.5rem]">
            {project.description}
          </p>

          {/* Meta Info */}
          <div className="space-y-2 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">{project.location}, {project.state}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 flex-shrink-0" />
              <span>{getYear(project.startDate)}</span>
            </div>
            {project.budget && (
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{formatBudget(project.budget)}</span>
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
