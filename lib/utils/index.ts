import { Project, StateCode } from '@/lib/types';
import { projects } from '@/lib/data/projects';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility function to merge Tailwind classes
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Get projects filtered by state
export function getProjectsByState(stateCode: StateCode): Project[] {
  return projects.filter(p => p.state === stateCode);
}

// Get project count for a specific state
export function getProjectCount(stateCode: StateCode): number {
  return getProjectsByState(stateCode).length;
}

// Format currency in Malaysian Ringgit
export function formatBudget(amount: number): string {
  return new Intl.NumberFormat('ms-MY', {
    style: 'currency',
    currency: 'MYR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Get status color classes
export function getStatusColor(status: Project['status']): string {
  const colors = {
    planning: 'bg-gray-100 text-gray-800 border-gray-300',
    ongoing: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    completed: 'bg-green-100 text-green-800 border-green-300',
  };
  return colors[status];
}

// Get project type color classes
export function getTypeColor(type: Project['type']): string {
  const colors = {
    machinery: 'bg-blue-100 text-blue-800 border-blue-300',
    construction: 'bg-purple-100 text-purple-800 border-purple-300',
  };
  return colors[type];
}

// Format date to readable string
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-MY', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

// Get year from date string
export function getYear(dateString: string): number {
  return new Date(dateString).getFullYear();
}

// Capitalize first letter
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
