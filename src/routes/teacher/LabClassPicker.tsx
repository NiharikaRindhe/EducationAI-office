import React from 'react';
import { LAB_CLASS_NUMS } from '../../lib/labAccess';

/** Class buttons above the Teacher portal's Science Labs; see useTeacherLabClass. */
export const LabClassPicker: React.FC<{
  value: number;
  onChange: (n: number) => void;
  taught: number[];
}> = ({ value, onChange, taught }) => (
  <div className="flex shrink-0 items-center gap-2 overflow-x-auto border-b border-slate-200 bg-white px-4 py-2.5">
    <span className="whitespace-nowrap text-[12px] font-semibold text-slate-500">Viewing labs as</span>
    <div className="flex items-center gap-1.5" role="group" aria-label="Class">
      {LAB_CLASS_NUMS.map((n) => {
        const selected = n === value;
        return (
          <button
            key={n}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(n)}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
              selected
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            Class {n}
            {taught.includes(n) && (
              <span className={`rounded px-1 py-px text-[11px] font-bold ${selected ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-600'}`}>
                You teach
              </span>
            )}
          </button>
        );
      })}
    </div>
    <span className="ml-auto hidden whitespace-nowrap text-[11px] text-slate-500 md:inline">
      Students only ever see their own class.
    </span>
  </div>
);
