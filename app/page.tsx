'use client'

import { useState, useMemo, useEffect } from 'react';
import { StateCode, Project } from '@/lib/types';
import MalaysiaMap from '@/components/map/MalaysiaMap';
import ProjectList from '@/components/projects/ProjectList';
import ProjectSearch from '@/components/projects/ProjectSearch';
import ProjectFilters, { FilterOptions } from '@/components/projects/ProjectFilters';
import { getStateName } from '@/lib/data/states';
import { exportToCSV, exportToJSON } from '@/lib/utils/export';
import { MapPin, Download, Loader2 } from 'lucide-react';

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedState, setSelectedState] = useState<StateCode | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({
    type: 'all',
    status: 'all',
    state: 'all',
    budgetMin: 0,
    budgetMax: 500000000,
    dateFrom: '',
    dateTo: '',
  });
  const [showExportMenu, setShowExportMenu] = useState(false);

  // Fetch projects from API
  useEffect(() => {
    async function fetchProjects() {
      try {
        setLoading(true);
        const response = await fetch('/api/projects');
        if (!response.ok) throw new Error('Failed to fetch projects');
        const data = await response.json();
        setProjects(data);
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  // Apply all filters
  const filteredProjects = useMemo(() => {
    let filtered = projects;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.location.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.contractor?.toLowerCase().includes(query)
      );
    }

    // State filter (from map selection)
    if (selectedState) {
      filtered = filtered.filter((p) => p.state === selectedState);
    }

    // Advanced filters
    if (filters.type !== 'all') {
      filtered = filtered.filter((p) => p.type === filters.type);
    }

    if (filters.status !== 'all') {
      filtered = filtered.filter((p) => p.status === filters.status);
    }

    if (filters.state !== 'all') {
      filtered = filtered.filter((p) => p.state === filters.state);
    }

    // Budget filter
    if (filters.budgetMin > 0 || filters.budgetMax < 500000000) {
      filtered = filtered.filter(
        (p) =>
          p.budget &&
          p.budget >= filters.budgetMin &&
          p.budget <= filters.budgetMax
      );
    }

    // Date filter
    if (filters.dateFrom) {
      filtered = filtered.filter(
        (p) => new Date(p.startDate) >= new Date(filters.dateFrom)
      );
    }

    if (filters.dateTo) {
      filtered = filtered.filter(
        (p) => new Date(p.startDate) <= new Date(filters.dateTo)
      );
    }

    return filtered;
  }, [searchQuery, selectedState, filters, projects]);

  const handleExport = (format: 'csv' | 'json') => {
    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `malaysian-projects-${timestamp}`;

    if (format === 'csv') {
      exportToCSV(filteredProjects, `${filename}.csv`);
    } else {
      exportToJSON(filteredProjects, `${filename}.json`);
    }

    setShowExportMenu(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Loading projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 text-white mb-4 shadow-lg">
            <MapPin className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Malaysian Projects Dashboard
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore machinery and construction projects across Malaysia's states and territories
          </p>
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
            <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
            {projects.length} Active Projects Across Malaysia
          </div>
        </header>

        {/* Search and Filter Bar */}
        <div className="max-w-7xl mx-auto mb-8">
          <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <ProjectSearch onSearch={setSearchQuery} />
              </div>
              <div className="flex gap-2">
                <ProjectFilters onFilterChange={setFilters} />

                {/* Export Button */}
                <div className="relative">
                  <button
                    onClick={() => setShowExportMenu(!showExportMenu)}
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                  >
                    <Download className="w-4 h-4" />
                    Export
                  </button>

                  {showExportMenu && (
                    <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                      <button
                        onClick={() => handleExport('csv')}
                        className="w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors"
                      >
                        Export as CSV
                      </button>
                      <button
                        onClick={() => handleExport('json')}
                        className="w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors"
                      >
                        Export as JSON
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Results count */}
            <div className="mt-3 text-sm text-gray-600">
              Showing <span className="font-semibold">{filteredProjects.length}</span> of{' '}
              <span className="font-semibold">{projects.length}</span> projects
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* Map Section */}
          <section className="bg-white rounded-2xl shadow-lg p-6 lg:p-8 border border-gray-100">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                Select a State
              </h2>
              <p className="text-gray-600 text-sm">
                Click on any state to view its projects
              </p>
            </div>
            <MalaysiaMap
              onStateSelect={setSelectedState}
              selectedState={selectedState}
            />
          </section>

          {/* Projects Section */}
          <section className="bg-white rounded-2xl shadow-lg p-6 lg:p-8 border border-gray-100">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                  {selectedState ? `Projects in ${getStateName(selectedState)}` : 'All Projects'}
                </h2>
                <p className="text-gray-600 text-sm">
                  {selectedState
                    ? `${filteredProjects.length} project(s) in this state`
                    : `${filteredProjects.length} project(s) total`
                  }
                </p>
              </div>
              {selectedState && (
                <button
                  onClick={() => setSelectedState(null)}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
                >
                  Clear Filter
                </button>
              )}
            </div>

            {/* Scrollable Project List */}
            <div className="max-h-[600px] overflow-y-auto pr-2 -mr-2 space-y-4">
              <ProjectList
                selectedState={null}
                projects={filteredProjects}
              />
            </div>
          </section>
        </div>

        {/* Stats Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-md p-6 text-center border border-gray-100">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {projects.length}
            </div>
            <div className="text-gray-600 text-sm font-medium">Total Projects</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 text-center border border-gray-100">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {projects.filter(p => p.status === 'ongoing').length}
            </div>
            <div className="text-gray-600 text-sm font-medium">Ongoing Projects</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 text-center border border-gray-100">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {new Set(projects.map(p => p.state)).size}
            </div>
            <div className="text-gray-600 text-sm font-medium">States Covered</div>
          </div>
        </div>
      </div>
    </div>
  );
}
