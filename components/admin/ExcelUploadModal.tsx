'use client'

import { useState, useEffect } from 'react';
import { X, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import ExcelDropzone from './ExcelDropzone';
import ExcelPreviewTable from './ExcelPreviewTable';
import ExcelTemplateDownload from './ExcelTemplateDownload';
import { parseExcelFile, validateParsedData, detectDuplicates, ParsedRow, detectInternalDuplicates } from '@/lib/utils/excel-parser';
import { ProjectImportData, ValidationError } from '@/lib/validation/project.schema';

interface ExcelUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

type Step = 'upload' | 'preview' | 'importing' | 'complete' | 'error';

export default function ExcelUploadModal({ isOpen, onClose, onSuccess }: ExcelUploadModalProps) {
  const [step, setStep] = useState<Step>('upload');
  const [file, setFile] = useState<File | null>(null);
  const [isParsing, setIsParsing] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);

  // Parsed data
  const [parsedData, setParsedData] = useState<ParsedRow[]>([]);
  const [validData, setValidData] = useState<ProjectImportData[]>([]);
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);
  const [duplicates, setDuplicates] = useState<Set<number>>(new Set());

  // Import state
  const [isImporting, setIsImporting] = useState(false);
  const [importResult, setImportResult] = useState<{
    imported: number;
    created: number;
    updated: number;
  } | null>(null);
  const [importError, setImportError] = useState<string | null>(null);

  // Reset state when modal opens/closes
  useEffect(() => {
    if (!isOpen) {
      // Reset after a short delay to avoid flicker
      setTimeout(() => {
        setStep('upload');
        setFile(null);
        setParsedData([]);
        setValidData([]);
        setValidationErrors([]);
        setDuplicates(new Set());
        setParseError(null);
        setImportResult(null);
        setImportError(null);
      }, 300);
    }
  }, [isOpen]);

  // Handle file selection and parsing
  const handleFileSelect = async (selectedFile: File) => {
    setFile(selectedFile);
    setParseError(null);
    setIsParsing(true);

    try {
      // Parse Excel file
      const parseResult = await parseExcelFile(selectedFile);

      if (!parseResult.success || !parseResult.data) {
        setParseError(parseResult.error || 'Failed to parse Excel file');
        setIsParsing(false);
        return;
      }

      const parsed = parseResult.data;
      setParsedData(parsed);

      // Validate all rows
      const validation = validateParsedData(parsed);

      // Check for internal duplicates (within the Excel file)
      const internalDuplicates = detectInternalDuplicates(parsed);
      if (internalDuplicates.length > 0) {
        const errorMessages = internalDuplicates.map(dup =>
          `Row ${dup.rowNumber}: Duplicate project name "${dup.projectName}" found in Excel file`
        );
        setParseError(`Duplicate project names found within Excel file:\n${errorMessages.join('\n')}`);
        setIsParsing(false);
        return;
      }

      if (validation.hasErrors) {
        // Show errors
        setValidationErrors(validation.errors);
        setParseError(
          `Found ${validation.errors.length} validation error(s). Please fix the errors in your Excel file.`
        );
        setIsParsing(false);
        return;
      }

      // Fetch existing project names from API
      const response = await fetch('/api/projects');
      const existingProjects = await response.json();
      const existingNames = existingProjects.map((p: { name: string }) => p.name);

      // Detect duplicates with existing projects
      const duplicateInfo = detectDuplicates(parsed, existingNames);
      const duplicateSet = new Set(duplicateInfo.map(d => d.rowNumber));

      setValidData(validation.valid);
      setDuplicates(duplicateSet);
      setIsParsing(false);
      setStep('preview');

    } catch (error) {
      console.error('Error processing file:', error);
      setParseError(error instanceof Error ? error.message : 'Failed to process file');
      setIsParsing(false);
    }
  };

  // Handle import
  const handleImport = async () => {
    setIsImporting(true);
    setImportError(null);
    setStep('importing');

    try {
      const response = await fetch('/api/projects/bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projects: validData })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to import projects');
      }

      setImportResult(result);
      setStep('complete');
      setIsImporting(false);

      // Notify parent to refresh data
      setTimeout(() => {
        onSuccess();
      }, 500);

    } catch (error) {
      console.error('Import error:', error);
      setImportError(error instanceof Error ? error.message : 'Failed to import projects');
      setStep('error');
      setIsImporting(false);
    }
  };

  const handleClose = () => {
    if (isImporting) return; // Prevent closing during import
    onClose();
  };

  if (!isOpen) return null;

  // Convert validation errors to Map for easy lookup
  const errorsByRow = new Map<number, string[]>();
  validationErrors.forEach(error => {
    const existing = errorsByRow.get(error.row) || [];
    errorsByRow.set(error.row, [...existing, `${error.field}: ${error.message}`]);
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-6xl w-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Import Projects from Excel</h2>
          <button
            onClick={handleClose}
            disabled={isImporting}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {/* Step 1: Upload */}
          {step === 'upload' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Step 1: Upload Excel File</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Upload an Excel file with your project data. Make sure it follows the template format.
                </p>
              </div>

              <ExcelDropzone onFileSelect={handleFileSelect} isLoading={isParsing} />

              {isParsing && (
                <div className="flex items-center justify-center gap-3 p-4 bg-blue-50 rounded-lg">
                  <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
                  <span className="text-sm text-blue-700">Parsing and validating Excel file...</span>
                </div>
              )}

              {parseError && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-red-900 mb-1">Cannot Import</h4>
                      <p className="text-sm text-red-700 whitespace-pre-wrap">{parseError}</p>

                      {validationErrors.length > 0 && (
                        <div className="mt-4">
                          <h5 className="font-medium text-red-900 mb-2">Validation Errors:</h5>
                          <div className="space-y-2">
                            {validationErrors.slice(0, 10).map((error, idx) => (
                              <div key={idx} className="text-xs text-red-700 bg-red-100 p-2 rounded">
                                <strong>Row {error.row}:</strong> {error.field} - {error.message}
                              </div>
                            ))}
                            {validationErrors.length > 10 && (
                              <p className="text-xs text-red-600">
                                ... and {validationErrors.length - 10} more errors
                              </p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-gray-200">
                <ExcelTemplateDownload />
                <p className="text-xs text-gray-500 mt-2">
                  Don't have a template? Download it to see the required format with examples.
                </p>
              </div>
            </div>
          )}

          {/* Step 2: Preview */}
          {step === 'preview' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Step 2: Review Projects</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Review the projects below. {duplicates.size > 0 && (
                    <span className="text-yellow-700 font-medium">
                      {duplicates.size} project{duplicates.size !== 1 ? 's' : ''} will update existing records.
                    </span>
                  )}
                </p>
              </div>

              <ExcelPreviewTable
                parsedData={parsedData}
                validData={validData}
                duplicates={duplicates}
                errors={errorsByRow}
              />

              {duplicates.size > 0 && (
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-yellow-900 mb-1">Duplicate Projects Detected</h4>
                      <p className="text-sm text-yellow-700">
                        {duplicates.size} project{duplicates.size !== 1 ? 's' : ''} with existing names will be updated with new data.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Importing */}
          {step === 'importing' && (
            <div className="flex flex-col items-center justify-center py-12">
              <Loader2 className="w-16 h-16 text-blue-600 animate-spin mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Importing Projects...</h3>
              <p className="text-sm text-gray-600">
                Importing {validData.length} project{validData.length !== 1 ? 's' : ''}. Please wait...
              </p>
            </div>
          )}

          {/* Step 4: Complete */}
          {step === 'complete' && importResult && (
            <div className="flex flex-col items-center justify-center py-12">
              <CheckCircle2 className="w-16 h-16 text-green-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Import Complete!</h3>
              <p className="text-sm text-gray-600 mb-6 text-center">
                Successfully imported {importResult.imported} project{importResult.imported !== 1 ? 's' : ''}
              </p>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4 w-full max-w-md">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Total imported:</span>
                    <span className="font-semibold text-gray-900">{importResult.imported}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">New projects created:</span>
                    <span className="font-semibold text-green-700">{importResult.created}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Existing projects updated:</span>
                    <span className="font-semibold text-blue-700">{importResult.updated}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Error */}
          {step === 'error' && importError && (
            <div className="flex flex-col items-center justify-center py-12">
              <AlertCircle className="w-16 h-16 text-red-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Import Failed</h3>
              <p className="text-sm text-red-600 mb-6 text-center max-w-md">
                {importError}
              </p>
              <button
                onClick={() => setStep('preview')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Back to Preview
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50">
          <div>
            {step === 'preview' && (
              <p className="text-sm text-gray-600">
                Ready to import {validData.length} project{validData.length !== 1 ? 's' : ''}
              </p>
            )}
          </div>
          <div className="flex gap-3">
            {step === 'upload' && (
              <button
                onClick={handleClose}
                className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
              >
                Cancel
              </button>
            )}
            {step === 'preview' && (
              <>
                <button
                  onClick={() => setStep('upload')}
                  className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handleImport}
                  disabled={validData.length === 0}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                >
                  Import All Projects
                </button>
              </>
            )}
            {(step === 'complete' || step === 'error') && (
              <button
                onClick={handleClose}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                {step === 'complete' ? 'Done' : 'Close'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
