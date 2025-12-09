import { Project } from '@/lib/types';
import { getStateName } from '@/lib/data/states';
import { formatDate, formatBudget } from '@/lib/utils';

export function exportToCSV(projects: Project[], filename: string = 'projects.csv') {
  // Define CSV headers
  const headers = [
    'ID',
    'Name',
    'Type',
    'State',
    'Location',
    'Description',
    'Start Date',
    'End Date',
    'Status',
    'Budget (MYR)',
    'Contractor',
  ];

  // Convert projects to CSV rows
  const rows = projects.map(project => [
    project.id,
    `"${project.name}"`,
    project.type,
    getStateName(project.state),
    `"${project.location}"`,
    `"${project.description}"`,
    formatDate(project.startDate),
    project.endDate ? formatDate(project.endDate) : 'N/A',
    project.status,
    project.budget ? project.budget.toString() : 'N/A',
    project.contractor ? `"${project.contractor}"` : 'N/A',
  ]);

  // Combine headers and rows
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');

  // Create blob and download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportToJSON(projects: Project[], filename: string = 'projects.json') {
  const jsonContent = JSON.stringify(projects, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
