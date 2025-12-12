'use client'

import { CheckCircle, AlertCircle, AlertTriangle } from 'lucide-react';
import { ProjectImportData } from '@/lib/validation/project.schema';
import { ParsedRow } from '@/lib/utils/excel-parser';

interface ExcelPreviewTableProps {
  parsedData: ParsedRow[];
  validData: ProjectImportData[];
  duplicates: Set<number>;
  errors: Map<number, string[]>;
}

export default function ExcelPreviewTable({
  parsedData,
  validData,
  duplicates,
  errors
}: ExcelPreviewTableProps) {
  const getRowStatus = (rowNumber: number) => {
    if (errors.has(rowNumber)) {
      return { type: 'error', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' };
    }
    if (duplicates.has(rowNumber)) {
      return { type: 'duplicate', icon: AlertTriangle, color: 'text-yellow-600', bg: 'bg-yellow-50' };
    }
    return { type: 'valid', icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' };
  };

  const formatCellValue = (value: unknown): string => {
    if (value === null || value === undefined || value === '') {
      return '-';
    }
    if (typeof value === 'number') {
      return value.toLocaleString();
    }
    return String(value);
  };

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      {/* Summary Header */}
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Preview: {parsedData.length} rows</h3>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-gray-700">Valid: {validData.length}</span>
            </div>
            <div className="flex items-center gap-1">
              <AlertTriangle className="w-4 h-4 text-yellow-600" />
              <span className="text-gray-700">Duplicates: {duplicates.size}</span>
            </div>
            <div className="flex items-center gap-1">
              <AlertCircle className="w-4 h-4 text-red-600" />
              <span className="text-gray-700">Errors: {errors.size}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto max-h-96">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 sticky top-0">
            <tr>
              <th className="px-3 py-2 text-left font-medium text-gray-700 border-b">Status</th>
              <th className="px-3 py-2 text-left font-medium text-gray-700 border-b">Row</th>
              <th className="px-3 py-2 text-left font-medium text-gray-700 border-b">Name</th>
              <th className="px-3 py-2 text-left font-medium text-gray-700 border-b">Type</th>
              <th className="px-3 py-2 text-left font-medium text-gray-700 border-b">State</th>
              <th className="px-3 py-2 text-left font-medium text-gray-700 border-b">Location</th>
              <th className="px-3 py-2 text-left font-medium text-gray-700 border-b">Status</th>
              <th className="px-3 py-2 text-left font-medium text-gray-700 border-b">Start Date</th>
              <th className="px-3 py-2 text-left font-medium text-gray-700 border-b">Budget</th>
            </tr>
          </thead>
          <tbody>
            {parsedData.map((row) => {
              const status = getRowStatus(row.rowNumber);
              const StatusIcon = status.icon;
              const rowErrors = errors.get(row.rowNumber);

              return (
                <tr
                  key={row.rowNumber}
                  className={`border-b hover:bg-gray-50 ${status.bg}`}
                  title={rowErrors ? rowErrors.join(', ') : undefined}
                >
                  <td className="px-3 py-2">
                    <StatusIcon className={`w-5 h-5 ${status.color}`} />
                  </td>
                  <td className="px-3 py-2 text-gray-600">{row.rowNumber}</td>
                  <td className="px-3 py-2 font-medium text-gray-900">
                    {formatCellValue(row.data.name)}
                    {duplicates.has(row.rowNumber) && (
                      <span className="ml-2 text-xs text-yellow-600">(will update)</span>
                    )}
                  </td>
                  <td className="px-3 py-2 text-gray-700">{formatCellValue(row.data.type)}</td>
                  <td className="px-3 py-2 text-gray-700">{formatCellValue(row.data.state)}</td>
                  <td className="px-3 py-2 text-gray-700">{formatCellValue(row.data.location)}</td>
                  <td className="px-3 py-2">
                    <span className={`
                      px-2 py-0.5 text-xs font-medium rounded-full
                      ${row.data.status === 'completed' ? 'bg-green-100 text-green-800' : ''}
                      ${row.data.status === 'ongoing' ? 'bg-yellow-100 text-yellow-800' : ''}
                      ${row.data.status === 'planning' ? 'bg-gray-100 text-gray-800' : ''}
                    `}>
                      {formatCellValue(row.data.status)}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-gray-700">{formatCellValue(row.data.startDate)}</td>
                  <td className="px-3 py-2 text-gray-700">
                    {row.data.budget ? `RM ${row.data.budget.toLocaleString()}` : '-'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer with legend */}
      <div className="bg-gray-50 px-4 py-3 border-t border-gray-200">
        <div className="flex items-center gap-4 text-xs text-gray-600">
          <div className="flex items-center gap-1">
            <CheckCircle className="w-3 h-3 text-green-600" />
            <span>Valid - will be imported</span>
          </div>
          <div className="flex items-center gap-1">
            <AlertTriangle className="w-3 h-3 text-yellow-600" />
            <span>Duplicate - will update existing project</span>
          </div>
          <div className="flex items-center gap-1">
            <AlertCircle className="w-3 h-3 text-red-600" />
            <span>Error - cannot be imported (hover for details)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
