
import React from 'react';
import { DateTimeRange } from '../types';
import { addDays, getTodayUTC } from '../utils/dateUtils';

export const PRESETS = [
  {
    label: 'Today',
    getRange: (): DateTimeRange => {
      const today = getTodayUTC();
      const end = new Date(today);
      end.setUTCHours(23, 59, 59);
      return { start: today, end };
    }
  },
  {
    label: 'Last 7 Days',
    getRange: (): DateTimeRange => {
      const today = getTodayUTC();
      const start = addDays(today, -7);
      const end = new Date(today);
      end.setUTCHours(23, 59, 59);
      return { start, end };
    }
  },
  {
    label: 'Last 30 Days',
    getRange: (): DateTimeRange => {
      const today = getTodayUTC();
      const start = addDays(today, -30);
      const end = new Date(today);
      end.setUTCHours(23, 59, 59);
      return { start, end };
    }
  },
  {
      label: 'This Month',
      getRange: (): DateTimeRange => {
          const now = new Date();
          const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
          const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 0, 23, 59, 59));
          return { start, end };
      }
  }
];

interface Props {
  onSelect: (range: DateTimeRange) => void;
}

export const Presets: React.FC<Props> = ({ onSelect }) => {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-xs font-bold text-slate-400 uppercase px-2 mb-1">Quick Presets</h3>
      {PRESETS.map((preset) => (
        <button
          key={preset.label}
          onClick={() => onSelect(preset.getRange())}
          className="text-left px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
        >
          {preset.label}
        </button>
      ))}
    </div>
  );
};
