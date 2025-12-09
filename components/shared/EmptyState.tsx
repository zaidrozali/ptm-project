import { FolderOpen } from 'lucide-react';

interface EmptyStateProps {
  message?: string;
}

export default function EmptyState({ message = 'No projects found' }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <FolderOpen className="w-16 h-16 text-gray-300 mb-4" />
      <p className="text-gray-500 text-lg font-medium">{message}</p>
      <p className="text-gray-400 text-sm mt-2">Select a state on the map to view projects</p>
    </div>
  );
}
