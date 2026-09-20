import React from 'react';
import { Search, X, BookOpen, Layers, Award, Menu, Bookmark, CheckCircle2, Sun, Moon } from 'lucide-react';
import logoImg from '../assets/logo.png';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalQuestions: number;
  totalSections: number;
  totalTopics: number;
  masteredCount: number;
  bookmarkedCount: number;
  onToggleMobileMenu: () => void;
  filterStatus: 'all' | 'mastered' | 'bookmarked';
  onFilterStatusChange: (status: 'all' | 'mastered' | 'bookmarked') => void;
  themeMode: 'light' | 'dark';
  onToggleThemeMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  totalQuestions,
  totalSections,
  totalTopics,
  masteredCount,
  bookmarkedCount,
  onToggleMobileMenu,
  filterStatus,
  onFilterStatusChange,
  themeMode,
  onToggleThemeMode
}) => {
  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30 shadow-xs transition-colors">
      {/* Top Banner Gradient matching theme reference */}
      <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600"></div>

      <div className="w-full px-3 py-3">
        {/* Main Bar */}
        <div className="flex items-center justify-between gap-4">
          {/* Logo & Titles */}
          <div className="flex items-center gap-3">
            <button
              onClick={onToggleMobileMenu}
              className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <img
              src={logoImg}
              alt="C Programming Logo"
              className="w-11 h-11 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shadow-md shrink-0"
            />

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  C Programming Interview Questions
                </h1>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                  Campus Placement Bank
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
                <span>Learn.</span>
                <span className="text-slate-300 dark:text-slate-700">•</span>
                <span>Revise.</span>
                <span className="text-slate-300 dark:text-slate-700">•</span>
                <span>Prepare.</span>
              </p>
            </div>
          </div>

          {/* Quick Filter Toggles & Dark Theme Toggle */}
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={() => onFilterStatusChange('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                  filterStatus === 'all'
                    ? 'bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-300 dark:border-blue-700'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                All ({totalQuestions})
              </button>
              <button
                onClick={() => onFilterStatusChange('mastered')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                  filterStatus === 'mastered'
                    ? 'bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                Mastered ({masteredCount})
              </button>
              <button
                onClick={() => onFilterStatusChange('bookmarked')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                  filterStatus === 'bookmarked'
                    ? 'bg-amber-50 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5 text-amber-500" />
                Saved ({bookmarkedCount})
              </button>
            </div>

            {/* Dark Theme Switcher Button */}
            <button
              onClick={onToggleThemeMode}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors flex items-center gap-1.5 text-xs font-bold"
              title={themeMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle theme mode"
            >
              {themeMode === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-slate-700" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Subtitle description & Stats bar */}
        <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
          <p className="line-clamp-1 text-slate-600 dark:text-slate-400 max-w-2xl">
            Complete C programming interview questions and easy-to-understand answers for quick revision and campus placement preparation.
          </p>

          <div className="flex items-center flex-wrap gap-2 text-xs font-medium shrink-0">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              <Award className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <strong className="font-bold text-slate-900 dark:text-white">{totalQuestions}</strong> Questions
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              <Layers className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
              <strong className="font-bold text-slate-900 dark:text-white">{totalSections}</strong> Sections
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              <BookOpen className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <strong className="font-bold text-slate-900 dark:text-white">{totalTopics}</strong> Topics
            </span>
          </div>
        </div>

        {/* Search bar */}
        <div className="mt-3 relative">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search questions by keyword, topic, code, or question text (e.g. pointer, malloc, palindrome)..."
              className="w-full pl-10 pr-10 py-2.5 text-sm bg-slate-50 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-800 focus:bg-white dark:focus:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:border-blue-500 dark:focus:border-blue-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900/50 transition-all text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
