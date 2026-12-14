import React from 'react';
import { SectionMeta } from '../types';
import { LayoutGrid, BookOpenCheck, Layers, EyeOff, Eye, CheckCircle2, Bookmark, Menu } from 'lucide-react';

interface TopicFilterProps {
  sections: SectionMeta[];
  selectedSectionId: number | null;
  onSelectSection: (id: number | null) => void;
  topics: string[];
  selectedTopic: string | null;
  onSelectTopic: (topic: string | null) => void;
  selectedDifficulty: string | null;
  onSelectDifficulty: (diff: 'Basic' | 'Medium' | 'Hard' | null) => void;
  viewMode: 'study' | 'browse';
  onViewModeChange: (mode: 'study' | 'browse') => void;
  filteredCount: number;
  filterStatus: 'all' | 'mastered' | 'bookmarked';
  onFilterStatusChange: (status: 'all' | 'mastered' | 'bookmarked') => void;
  totalQuestions: number;
  masteredCount: number;
  bookmarkedCount: number;
  practiceMode: boolean;
  onTogglePracticeMode: () => void;
  onToggleMobileMenu: () => void;
}

export const TopicFilter: React.FC<TopicFilterProps> = ({
  sections,
  selectedSectionId,
  onSelectSection,
  topics,
  selectedTopic,
  onSelectTopic,
  selectedDifficulty,
  onSelectDifficulty,
  viewMode,
  onViewModeChange,
  filteredCount,
  filterStatus,
  onFilterStatusChange,
  totalQuestions,
  masteredCount,
  bookmarkedCount,
  practiceMode,
  onTogglePracticeMode,
  onToggleMobileMenu
}) => {
  return (
    <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 px-3 sm:px-4 py-2.5 sticky top-0 z-20 shadow-xs transition-colors">
      <div className="w-full flex flex-col gap-2">
        {/* Row 1: PDF Sections Bar + Mode Switcher (never clipped!) */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Scrollable Section Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 max-w-full flex-1 min-w-0 scrollbar-none">
            <button
              onClick={onToggleMobileMenu}
              className="lg:hidden p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-blue-600 shrink-0"
              aria-label="Open questions list"
              title="Open questions list"
            >
              <Menu className="w-4 h-4" />
            </button>

            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 hidden sm:flex items-center gap-1 mr-1 shrink-0">
              <Layers className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              Sections:
            </span>

            <button
              onClick={() => onSelectSection(null)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all shrink-0 ${
                selectedSectionId === null
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              All ({totalQuestions})
            </button>

            {sections.map((sec) => {
              const isSelected = selectedSectionId === sec.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => onSelectSection(sec.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <span className="font-bold">Sec {sec.id}:</span>
                  <span>{sec.shortTitle}</span>
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${isSelected ? 'bg-blue-700 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'}`}>
                    {sec.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Controls: Practice Mode + View Mode Switcher */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onTogglePracticeMode}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                practiceMode
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
              title="Hide answers by default to test yourself"
            >
              {practiceMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{practiceMode ? 'Practice: ON' : 'Practice'}</span>
            </button>

            <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => onViewModeChange('study')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  viewMode === 'study'
                    ? 'bg-white dark:bg-slate-700 text-blue-700 dark:text-blue-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <BookOpenCheck className="w-3.5 h-3.5" />
                <span>Study Card</span>
              </button>
              <button
                onClick={() => onViewModeChange('browse')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  viewMode === 'browse'
                    ? 'bg-white dark:bg-slate-700 text-blue-700 dark:text-blue-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Browse All</span>
              </button>
            </div>
          </div>
        </div>

        {/* Row 2: Topic, Level, Progress Status & Count */}
        <div className="flex items-center justify-between gap-2 text-xs flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Topic Filter dropdown */}
            <div className="flex items-center gap-1">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Topic:</span>
              <select
                value={selectedTopic || ''}
                onChange={(e) => onSelectTopic(e.target.value ? e.target.value : null)}
                className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-800 dark:text-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-blue-400 max-w-[180px]"
              >
                <option value="">All Topics ({topics.length})</option>
                {topics.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty Pills */}
            <div className="flex items-center gap-1">
              <span className="text-slate-500 dark:text-slate-400 font-medium ml-1">Level:</span>
              {(['Basic', 'Medium', 'Hard'] as const).map((lvl) => {
                const isSelected = selectedDifficulty === lvl;
                return (
                  <button
                    key={lvl}
                    onClick={() => onSelectDifficulty(isSelected ? null : lvl)}
                    className={`px-2 py-0.5 rounded-md text-[11px] font-semibold transition-colors ${
                      isSelected
                        ? lvl === 'Basic'
                          ? 'bg-emerald-600 text-white'
                          : lvl === 'Medium'
                          ? 'bg-amber-600 text-white'
                          : 'bg-rose-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>

            {/* Mastered / Saved Filter Pills (Accessible on both mobile & desktop) */}
            <div className="flex items-center gap-1 ml-1">
              <button
                onClick={() => onFilterStatusChange('all')}
                className={`px-2 py-0.5 rounded-md text-[11px] font-semibold transition-colors ${
                  filterStatus === 'all'
                    ? 'bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-300 dark:border-blue-700'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                All
              </button>
              <button
                onClick={() => onFilterStatusChange(filterStatus === 'mastered' ? 'all' : 'mastered')}
                className={`px-2 py-0.5 rounded-md text-[11px] font-semibold transition-colors flex items-center gap-1 ${
                  filterStatus === 'mastered'
                    ? 'bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                <span>Mastered ({masteredCount})</span>
              </button>
              <button
                onClick={() => onFilterStatusChange(filterStatus === 'bookmarked' ? 'all' : 'bookmarked')}
                className={`px-2 py-0.5 rounded-md text-[11px] font-semibold transition-colors flex items-center gap-1 ${
                  filterStatus === 'bookmarked'
                    ? 'bg-amber-50 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <Bookmark className="w-3 h-3 text-amber-500" />
                <span>Saved ({bookmarkedCount})</span>
              </button>
            </div>
          </div>

          <div className="text-slate-500 dark:text-slate-400 text-xs font-mono">
            Showing <strong className="text-slate-900 dark:text-white font-bold">{filteredCount}</strong> questions
          </div>
        </div>
      </div>
    </div>
  );
};
