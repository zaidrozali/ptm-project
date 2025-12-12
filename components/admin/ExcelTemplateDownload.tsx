'use client'

import { Download } from 'lucide-react';
import { downloadExcelTemplate } from '@/lib/utils/excel-template';

export default function ExcelTemplateDownload() {
  const handleDownload = () => {
    try {
      downloadExcelTemplate();
    } catch (error) {
      console.error('Failed to download template:', error);
      alert('Failed to download template. Please try again.');
    }
  };

  return (
    <button
      onClick={handleDownload}
      className="flex items-center gap-2 px-4 py-2 text-sm text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-200"
    >
      <Download className="w-4 h-4" />
      Download Excel Template
    </button>
  );
}
