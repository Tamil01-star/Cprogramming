import React, { useState, useEffect } from 'react';
import { Question, SectionMeta } from '../types';
import { QuestionCard } from './QuestionCard';
import { Layers, ChevronDown } from 'lucide-react';

interface BrowseViewProps {
  questions: Question[];
  sections: SectionMeta[];
  masteredIds: Set<number>;
  onToggleMastered: (id: number) => void;
  bookmarkedIds: Set<number>;
  onToggleBookmarked: (id: number) => void;
  onSelectQuestion: (id: number) => void;
  practiceMode?: boolean;
  revealedIds?: Set<number>;
  onToggleReveal?: (id: number) => void;
}

const PAGE_SIZE = 25;

export const BrowseView: React.FC<BrowseViewProps> = ({
  questions,
  sections,
  masteredIds,
  onToggleMastered,
  bookmarkedIds,
  onToggleBookmarked,
  onSelectQuestion,
  practiceMode = false,
  revealedIds = new Set(),
  onToggleReveal
}) => {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Reset pagination when filtered question list changes
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [questions]);

  if (questions.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center text-slate-500 dark:text-slate-400 shadow-xs">
        <p className="text-lg font-semibold text-slate-700 dark:text-slate-200">No questions match your current search or filters.</p>
        <p className="text-sm mt-1 text-slate-400 dark:text-slate-500">Try clearing your search query or selecting "All".</p>
      </div>
    );
  }

  const getSectionMeta = (sectionId: number) => sections.find((s) => s.id === sectionId);
  const displayedQuestions = questions.slice(0, visibleCount);
  const hasMore = visibleCount < questions.length;

  return (
    <div className="space-y-6">
      {displayedQuestions.map((q, idx) => {
        const prevQuestion = idx > 0 ? displayedQuestions[idx - 1] : null;
        const showSectionHeader = !prevQuestion || prevQuestion.sectionId !== q.sectionId;
        const secMeta = getSectionMeta(q.sectionId);

        return (
          <React.Fragment key={q.id}>
            {showSectionHeader && secMeta && (
              <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 dark:from-slate-950 dark:via-blue-950 dark:to-slate-950 text-white p-5 sm:p-6 shadow-md border border-slate-800">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-blue-500 text-white uppercase">
                        Section {secMeta.id}
                      </span>
                      <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                        {secMeta.title}
                      </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300">
                      {secMeta.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 text-slate-200 text-xs font-mono font-semibold border border-slate-700">
                      <Layers className="w-3.5 h-3.5 text-cyan-400" />
                      {secMeta.count} Questions
                    </span>
                  </div>
                </div>
              </div>
            )}

            <QuestionCard
              question={q}
              currentIndex={idx}
              totalFiltered={questions.length}
              onPrevious={() => {
                if (idx > 0) onSelectQuestion(questions[idx - 1].id);
              }}
              onNext={() => {
                if (idx < questions.length - 1) onSelectQuestion(questions[idx + 1].id);
              }}
              isMastered={masteredIds.has(q.id)}
              onToggleMastered={() => onToggleMastered(q.id)}
              isBookmarked={bookmarkedIds.has(q.id)}
              onToggleBookmarked={() => onToggleBookmarked(q.id)}
              hasPrevious={idx > 0}
              hasNext={idx < questions.length - 1}
              practiceMode={practiceMode}
              isRevealed={revealedIds.has(q.id)}
              onToggleReveal={onToggleReveal ? () => onToggleReveal(q.id) : undefined}
              showFooterNav={false}
            />
          </React.Fragment>
        );
      })}

      {hasMore && (
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2 pb-4">
          <button
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-sm transition-colors"
          >
            <ChevronDown className="w-4 h-4" />
            <span>Load Next {Math.min(PAGE_SIZE, questions.length - visibleCount)} Questions ({displayedQuestions.length} of {questions.length} shown)</span>
          </button>
          <button
            onClick={() => setVisibleCount(questions.length)}
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 text-sm font-semibold transition-colors"
          >
            Show All {questions.length}
          </button>
        </div>
      )}
    </div>
  );
};
