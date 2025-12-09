import Link from 'next/link';
import { Building2 } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Title */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 text-white group-hover:from-blue-700 group-hover:to-blue-800 transition-all duration-300">
              <Building2 className="w-6 h-6" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-gray-900">
                Malaysian Projects
              </h1>
              <p className="text-xs text-gray-500">
                Infrastructure Dashboard
              </p>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/#projects"
              className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
            >
              Projects
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
