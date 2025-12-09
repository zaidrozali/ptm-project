import { notFound } from 'next/navigation';
import Link from 'next/link';
import { projects } from '@/lib/data/projects';
import { getStateName } from '@/lib/data/states';
import { formatBudget, formatDate, getStatusColor, getTypeColor, capitalize } from '@/lib/utils';
import { ArrowLeft, MapPin, Calendar, DollarSign, Building2, Clock, User, CheckCircle2 } from 'lucide-react';

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const project = projects.find(p => p.id === id);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.name} | Malaysian Projects`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const project = projects.find(p => p.id === id);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-8 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Dashboard
        </Link>

        {/* Project Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border border-gray-100">
          {/* Badges */}
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <span className={`text-sm px-3 py-1.5 rounded-full font-medium border ${getTypeColor(project.type)}`}>
              {capitalize(project.type)}
            </span>
            <span className={`text-sm px-3 py-1.5 rounded-full font-medium border ${getStatusColor(project.status)}`}>
              {capitalize(project.status)}
            </span>
            <span className="text-sm px-3 py-1.5 rounded-full font-medium bg-gray-100 text-gray-800 border border-gray-300">
              {getStateName(project.state)}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {project.name}
          </h1>

          {/* Description */}
          <p className="text-lg text-gray-600 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Project Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Location */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-blue-100 text-blue-600">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  Location
                </h3>
                <p className="text-xl font-bold text-gray-900">
                  {project.location}
                </p>
                <p className="text-sm text-gray-600">
                  {getStateName(project.state)}, Malaysia
                </p>
              </div>
            </div>
          </div>

          {/* Project Type */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-purple-100 text-purple-600">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  Project Type
                </h3>
                <p className="text-xl font-bold text-gray-900">
                  {capitalize(project.type)}
                </p>
                <p className="text-sm text-gray-600">
                  {project.type === 'machinery' ? 'Equipment & Machinery' : 'Infrastructure Development'}
                </p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-green-100 text-green-600">
                <Calendar className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  Timeline
                </h3>
                <p className="text-sm font-medium text-gray-900">
                  <span className="text-gray-600">Start:</span> {formatDate(project.startDate)}
                </p>
                {project.endDate && (
                  <p className="text-sm font-medium text-gray-900">
                    <span className="text-gray-600">End:</span> {formatDate(project.endDate)}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Budget */}
          {project.budget && (
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-yellow-100 text-yellow-600">
                  <DollarSign className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    Budget
                  </h3>
                  <p className="text-xl font-bold text-gray-900">
                    {formatBudget(project.budget)}
                  </p>
                  <p className="text-sm text-gray-600">
                    Total Project Budget
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Contractor */}
          {project.contractor && (
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 md:col-span-2">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-indigo-100 text-indigo-600">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    Contractor
                  </h3>
                  <p className="text-xl font-bold text-gray-900">
                    {project.contractor}
                  </p>
                  <p className="text-sm text-gray-600">
                    Primary Contractor
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Status Timeline */}
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Project Status
          </h2>

          <div className="flex items-center justify-between relative">
            {/* Progress Line */}
            <div className="absolute top-5 left-0 right-0 h-1 bg-gray-200">
              <div
                className={`h-full transition-all ${
                  project.status === 'completed' ? 'w-full bg-green-500' :
                  project.status === 'ongoing' ? 'w-1/2 bg-yellow-500' :
                  'w-0 bg-gray-300'
                }`}
              ></div>
            </div>

            {/* Planning */}
            <div className="flex flex-col items-center z-10 relative">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                project.status === 'planning' || project.status === 'ongoing' || project.status === 'completed'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-300 text-gray-600'
              }`}>
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <p className="text-sm font-medium text-gray-900">Planning</p>
            </div>

            {/* Ongoing */}
            <div className="flex flex-col items-center z-10 relative">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                project.status === 'ongoing' || project.status === 'completed'
                  ? 'bg-yellow-500 text-white'
                  : project.status === 'planning'
                  ? 'bg-gray-300 text-gray-600'
                  : 'bg-gray-300 text-gray-600'
              }`}>
                <Clock className="w-5 h-5" />
              </div>
              <p className="text-sm font-medium text-gray-900">Ongoing</p>
            </div>

            {/* Completed */}
            <div className="flex flex-col items-center z-10 relative">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                project.status === 'completed'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-300 text-gray-600'
              }`}>
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <p className="text-sm font-medium text-gray-900">Completed</p>
            </div>
          </div>
        </div>

        {/* Related Projects */}
        <div className="mt-8 bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Other Projects in {getStateName(project.state)}
          </h2>
          <div className="space-y-2">
            {projects
              .filter(p => p.state === project.state && p.id !== project.id)
              .slice(0, 3)
              .map(relatedProject => (
                <Link
                  key={relatedProject.id}
                  href={`/projects/${relatedProject.id}`}
                  className="block p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all"
                >
                  <p className="font-medium text-gray-900">{relatedProject.name}</p>
                  <p className="text-sm text-gray-600">{relatedProject.location}</p>
                </Link>
              ))}
            {projects.filter(p => p.state === project.state && p.id !== project.id).length === 0 && (
              <p className="text-gray-500 text-sm">No other projects in this state</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
