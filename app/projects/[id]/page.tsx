import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getStateName } from '@/lib/data/states';
import { formatBudget, formatDate, getStatusColor, getTypeColor, capitalize } from '@/lib/utils';
import { ArrowLeft, MapPin, Calendar, DollarSign, Building2, Clock, User, CheckCircle2, TrendingUp, Wallet } from 'lucide-react';

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

async function getProject(id: string) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
  const res = await fetch(`${baseUrl}/api/projects/${id}`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    return null;
  }

  return res.json();
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const project = await getProject(id);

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
  const project = await getProject(id);

  if (!project) {
    notFound();
  }

  const { financialSummary, disbursements = [] } = project;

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

        {/* Financial Summary */}
        {(financialSummary?.budget || financialSummary?.financedAmount) && (
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <Wallet className="w-5 h-5" />
              Financial Summary
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Total Budget */}
              {financialSummary.budget && (
                <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                  <p className="text-sm font-medium text-blue-600 mb-1">Total Budget</p>
                  <p className="text-2xl font-bold text-blue-900">
                    {formatBudget(financialSummary.budget)}
                  </p>
                </div>
              )}

              {/* Financed Amount */}
              {financialSummary.financedAmount && (
                <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                  <p className="text-sm font-medium text-green-600 mb-1">Bank Financed</p>
                  <p className="text-2xl font-bold text-green-900">
                    {formatBudget(financialSummary.financedAmount)}
                  </p>
                  {financialSummary.budget && (
                    <p className="text-xs text-green-600 mt-1">
                      {Math.round((financialSummary.financedAmount / financialSummary.budget) * 100)}% of total
                    </p>
                  )}
                </div>
              )}

              {/* Total Disbursed */}
              {financialSummary.financedAmount && (
                <div className="p-4 rounded-lg bg-purple-50 border border-purple-200">
                  <p className="text-sm font-medium text-purple-600 mb-1">Total Disbursed</p>
                  <p className="text-2xl font-bold text-purple-900">
                    {formatBudget(financialSummary.totalDisbursed || 0)}
                  </p>
                  <p className="text-xs text-purple-600 mt-1">
                    {financialSummary.disbursementCount} disbursement{financialSummary.disbursementCount !== 1 ? 's' : ''}
                  </p>
                </div>
              )}

              {/* Remaining */}
              {financialSummary.remaining !== null && (
                <div className={`p-4 rounded-lg border ${
                  (financialSummary.remaining || 0) > 0
                    ? 'bg-orange-50 border-orange-200'
                    : 'bg-gray-50 border-gray-200'
                }`}>
                  <p className={`text-sm font-medium mb-1 ${
                    (financialSummary.remaining || 0) > 0 ? 'text-orange-600' : 'text-gray-600'
                  }`}>
                    Remaining
                  </p>
                  <p className={`text-2xl font-bold ${
                    (financialSummary.remaining || 0) > 0 ? 'text-orange-900' : 'text-gray-900'
                  }`}>
                    {formatBudget(financialSummary.remaining || 0)}
                  </p>
                  {financialSummary.financedAmount && (
                    <p className={`text-xs mt-1 ${
                      (financialSummary.remaining || 0) > 0 ? 'text-orange-600' : 'text-gray-600'
                    }`}>
                      {Math.round(((financialSummary.remaining || 0) / financialSummary.financedAmount) * 100)}% remaining
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Disbursement Timeline */}
        {disbursements.length > 0 && (
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Disbursement History
            </h2>

            <div className="space-y-4">
              {disbursements.map((disbursement: any, index: number) => (
                <div
                  key={disbursement.id}
                  className="flex items-start gap-4 p-4 rounded-lg bg-gray-50 border border-gray-200 hover:border-blue-300 transition-colors"
                >
                  {/* Amount Badge */}
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-blue-100 text-blue-600 flex-shrink-0">
                    <DollarSign className="w-6 h-6" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-lg font-bold text-gray-900">
                          {formatBudget(disbursement.amount)}
                        </p>
                        <p className="text-sm text-gray-600">
                          {formatDate(disbursement.disbursementDate)}
                        </p>
                      </div>
                      <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                        #{disbursements.length - index}
                      </span>
                    </div>
                    {disbursement.description && (
                      <p className="text-sm text-gray-700 mt-2">
                        {disbursement.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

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
      </div>
    </div>
  );
}
