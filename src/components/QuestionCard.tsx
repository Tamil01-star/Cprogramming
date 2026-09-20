import React from 'react';
import { Question } from '../types';
import { CodeBlock } from './CodeBlock';
import {
  ChevronLeft,
  ChevronRight,
  Bookmark,
  CheckCircle2,
  Sparkles,
  Lightbulb,
  Table as TableIcon,
  AlertTriangle,
  FileCode2,
  HelpCircle,
  Hash
} from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  currentIndex: number;
  totalFiltered: number;
  onPrevious: () => void;
  onNext: () => void;
  isMastered: boolean;
  onToggleMastered: () => void;
  isBookmarked: boolean;
  onToggleBookmarked: () => void;
  hasPrevious: boolean;
  hasNext: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  currentIndex,
  totalFiltered,
  onPrevious,
  onNext,
  isMastered,
  onToggleMastered,
  isBookmarked,
  onToggleBookmarked,
  hasPrevious,
  hasNext
}) => {
  const { answer } = question;

  const difficultyColors = {
    Basic: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    Medium: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    Hard: 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800'
  };

  const typeColors = {
    Theory: 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800',
    Pseudocode: 'bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800',
    'Dry Run': 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800',
    'Output Prediction': 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    Debugging: 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800'
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
      {/* Card Header Top Bar */}
      <div className="px-6 py-4 bg-gradient-to-r from-slate-50 via-blue-50/40 to-slate-50 dark:from-slate-900/90 dark:via-blue-950/40 dark:to-slate-900/90 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        {/* Number & Labels */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="flex items-center gap-1.5 bg-blue-600 text-white font-mono font-bold text-sm px-3 py-1 rounded-xl shadow-xs">
            <Hash className="w-4 h-4 opacity-80" />
            <span>QUESTION {String(question.id).padStart(2, '0')}</span>
          </div>

          <span className="text-xs font-mono font-semibold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-700">
            PDF {question.pdfId}
          </span>

          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${typeColors[question.type]}`}>
            {question.type}
          </span>

          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${difficultyColors[question.difficulty]}`}>
            {question.difficulty}
          </span>

          <span className="text-xs font-medium text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-0.5 rounded-full">
            {question.topic} • {question.subtopic}
          </span>
        </div>

        {/* Mastered & Bookmark Action Toggles */}
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleMastered}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold transition-all ${
              isMastered
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
            }`}
            title={isMastered ? 'Marked as Mastered' : 'Mark as Mastered'}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isMastered ? 'Mastered' : 'Mark Mastered'}</span>
          </button>

          <button
            onClick={onToggleBookmarked}
            className={`p-1.5 rounded-xl text-xs font-semibold transition-all ${
              isBookmarked
                ? 'bg-amber-500 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400'
            }`}
            title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Question'}
            aria-label="Bookmark question"
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Question Body */}
      <div className="p-6 sm:p-8 space-y-6">
        {/* Question Statement */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-blue-600 dark:text-blue-400 uppercase">
            <HelpCircle className="w-4 h-4" />
            <span>Interview Question</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
            {question.question.split('\n\n')[0]}
          </h2>
        </div>

        {/* Provided Question Code (for Dry Run, Prediction, and Debugging) */}
        {question.givenCode && (
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <FileCode2 className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span>
                {question.type === 'Debugging'
                  ? 'Buggy Code (From Question)'
                  : 'C Code to Analyze'}
              </span>
            </div>
            <CodeBlock
              code={question.givenCode}
              language="c"
              title={question.type === 'Debugging' ? 'buggy_code.c' : 'program.c'}
            />
          </div>
        )}

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent my-6"></div>

        {/* ============================================================ */}
        {/* ANSWER SECTION */}
        {/* ============================================================ */}
        <div className="space-y-6">
          {/* 1. DIRECT INTERVIEW ANSWER (Prominent Callout) */}
          <div className="rounded-2xl bg-gradient-to-br from-blue-50/90 via-indigo-50/50 to-blue-50/80 dark:from-blue-950/60 dark:via-indigo-950/40 dark:to-blue-950/50 border border-blue-200/80 dark:border-blue-800/80 p-5 sm:p-6 shadow-xs relative overflow-hidden">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-300 mb-2">
              <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400 animate-pulse" />
              <span>Direct Interview Answer (Viva Punchline)</span>
            </div>
            <p className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
              "{answer.directAnswer}"
            </p>
          </div>

          {/* 2. DEBUGGING BREAKDOWN (If Debugging Question) */}
          {question.type === 'Debugging' && (
            <div className="space-y-4">
              {answer.identifiedBug && (
                <div className="rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-1">
                    <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                    <span>Error Identified</span>
                  </div>
                  <p className="text-sm font-semibold text-rose-950 dark:text-rose-200">
                    {answer.identifiedBug}
                  </p>
                </div>
              )}

              {answer.whyItHappens && (
                <div className="text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
                  <strong className="block font-bold text-slate-900 dark:text-white mb-1">Why this error occurs in C:</strong>
                  <p className="leading-relaxed">{answer.whyItHappens}</p>
                </div>
              )}
            </div>
          )}

          {/* 3. EXPECTED OUTPUT BOX (For Dry Run & Output Prediction & Debugging) */}
          {answer.expectedOutput && (
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40 p-4">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Expected Output
                </span>
                <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/80 px-2 py-0.5 rounded-md">
                  Console stdout
                </span>
              </div>
              <pre className="font-mono text-sm bg-slate-900 dark:bg-slate-950 text-emerald-400 p-3.5 rounded-lg overflow-x-auto shadow-inner border border-slate-800">
                <code>{answer.expectedOutput}</code>
              </pre>
            </div>
          )}

          {/* 4. DRY RUN EXECUTION TABLE (If present) */}
          {answer.dryRunTable && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                <TableIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Step-by-Step Execution Trace</span>
              </div>
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold border-b border-slate-200 dark:border-slate-700">
                    <tr>
                      {answer.dryRunTable.headers.map((h, i) => (
                        <th key={i} className="px-4 py-3 whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {answer.dryRunTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-slate-50/50 dark:bg-slate-800/40'}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-2.5 text-slate-700 dark:text-slate-300 font-mono text-xs">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 5. COMPARISON TABLE (If present) */}
          {answer.comparisonTable && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                <TableIcon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Key Differences & Comparison</span>
              </div>
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold border-b border-slate-200 dark:border-slate-700">
                    <tr>
                      {answer.comparisonTable.headers.map((h, i) => (
                        <th key={i} className="px-4 py-3 whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {answer.comparisonTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-slate-50/50 dark:bg-slate-800/40'}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 6. ALGORITHM / PSEUDOCODE STEPS (If present) */}
          {answer.algorithmSteps && (
            <div className="rounded-xl border border-cyan-200 dark:border-cyan-800 bg-cyan-50/50 dark:bg-cyan-950/40 p-5 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-900 dark:text-cyan-300 block mb-1">
                Algorithm & Logic Steps
              </span>
              <ol className="space-y-1.5 text-sm text-cyan-950 dark:text-cyan-200 font-medium list-none">
                {answer.algorithmSteps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-cyan-600 dark:text-cyan-400 font-bold shrink-0">•</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* 7. DETAILED EXPLANATION BULLETS */}
          {answer.explanation && answer.explanation.length > 0 && (
            <div className="space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                Detailed Concept & Key Insights
              </span>
              <ul className="space-y-2 text-sm sm:text-base text-slate-700 dark:text-slate-300">
                {answer.explanation.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 mt-2.5 shrink-0"></span>
                    <span dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong class="text-slate-900 dark:text-white font-semibold">$1</strong>') }}></span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 8. CODE EXAMPLE / CORRECTED CODE */}
          {answer.codeExample && (
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <FileCode2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>
                  {question.type === 'Debugging'
                    ? 'Corrected & Verified C Code'
                    : 'Clean C Program Implementation'}
                </span>
              </div>
              <CodeBlock
                code={answer.codeExample}
                language="c"
                title={question.type === 'Debugging' ? 'corrected.c' : 'example.c'}
              />
            </div>
          )}

          {/* 9. PRO INTERVIEW TIP */}
          {answer.interviewTip && (
            <div className="rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/40 dark:to-orange-950/40 border border-amber-200/80 dark:border-amber-800/80 p-4 flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300 block mb-0.5">
                  Placement Interview Tip / Viva Trap
                </strong>
                <p className="text-xs sm:text-sm text-amber-900/90 dark:text-amber-200/90 leading-relaxed">
                  {answer.interviewTip}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Card Footer: Previous / Next Navigation */}
      <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900/90 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
        <button
          onClick={onPrevious}
          disabled={!hasPrevious}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            hasPrevious
              ? 'bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800/40 text-slate-300 dark:text-slate-600 border border-slate-200 dark:border-slate-800 cursor-not-allowed'
          }`}
          aria-label="Previous question"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <div className="text-xs sm:text-sm font-mono font-semibold text-slate-600 dark:text-slate-400 text-center">
          Question <span className="text-blue-600 dark:text-blue-400 font-bold text-base">{currentIndex + 1}</span> of <span className="font-bold text-slate-900 dark:text-white">{totalFiltered}</span>
        </div>

        <button
          onClick={onNext}
          disabled={!hasNext}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            hasNext
              ? 'bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white shadow-sm shadow-blue-500/20'
              : 'bg-slate-100 dark:bg-slate-800/40 text-slate-300 dark:text-slate-600 border border-slate-200 dark:border-slate-800 cursor-not-allowed'
          }`}
          aria-label="Next question"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
