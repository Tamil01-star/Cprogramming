import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-8 px-4 text-center transition-colors">
      <div className="w-full space-y-2">
        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 tracking-tight">
          C Programming Interview Notes
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Simple notes for learning and interview preparation.
        </p>
        <p className="text-[11px] text-slate-400 dark:text-slate-500 font-mono pt-2">
          Curated from Campus Placement Mock Interview Bank • 201 Comprehensive Questions
        </p>
      </div>
    </footer>
  );
};
