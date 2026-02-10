
import React, { useState, useCallback, useMemo } from 'react';
import { Calendar } from './Calendar';
import { TimePicker } from './TimePicker';
import { TimezoneSelect } from './TimezoneSelect';
import { Presets } from './Presets';
import { DateTimeRange, PickerConstraints } from '../types';
import { formatInTz, isAfter, isBefore } from '../utils/dateUtils';

interface Props {
  initialRange?: DateTimeRange;
  onChange?: (range: DateTimeRange) => void;
  constraints?: PickerConstraints;
  timezone: string;
  onTimezoneChange: (tz: string) => void;
}

export const RangePicker: React.FC<Props> = ({
  initialRange = { start: null, end: null },
  onChange,
  constraints,
  timezone,
  onTimezoneChange
}) => {
  const [range, setRange] = useState<DateTimeRange>(initialRange);
  const [navStart, setNavStart] = useState({ month: new Date().getUTCMonth(), year: new Date().getUTCFullYear() });
  const [navEnd, setNavEnd] = useState({ 
    month: (new Date().getUTCMonth() + 1) % 12, 
    year: new Date().getUTCFullYear() + (new Date().getUTCMonth() === 11 ? 1 : 0) 
  });
  const [error, setError] = useState<string | null>(null);

  const validateRange = (newRange: DateTimeRange) => {
    if (newRange.start && newRange.end && isAfter(newRange.start, newRange.end)) {
      return "Start date must be before end date.";
    }
    if (constraints?.maxDurationDays && newRange.start && newRange.end) {
        const diff = (newRange.end.getTime() - newRange.start.getTime()) / (1000 * 60 * 60 * 24);
        if (diff > constraints.maxDurationDays) {
            return `Range cannot exceed ${constraints.maxDurationDays} days.`;
        }
    }
    return null;
  };

  const handleSelectDate = (date: Date, type: 'start' | 'end') => {
    const updatedRange = { ...range };
    const targetDate = updatedRange[type] || new Date(date);
    
    // Maintain time if already exists
    targetDate.setUTCFullYear(date.getUTCFullYear());
    targetDate.setUTCMonth(date.getUTCMonth());
    targetDate.setUTCDate(date.getUTCDate());

    updatedRange[type] = targetDate;
    
    const err = validateRange(updatedRange);
    setError(err);
    setRange(updatedRange);
    if (!err && onChange) onChange(updatedRange);
  };

  const handleTimeChange = (hours: number, minutes: number, type: 'start' | 'end') => {
    const updatedRange = { ...range };
    if (!updatedRange[type]) return;

    const newDate = new Date(updatedRange[type]!);
    newDate.setUTCHours(hours, minutes, 0, 0);
    updatedRange[type] = newDate;

    const err = validateRange(updatedRange);
    setError(err);
    setRange(updatedRange);
    if (!err && onChange) onChange(updatedRange);
  };

  const formatDisplay = (date: Date | null) => {
    if (!date) return 'Not set';
    return formatInTz(date, timezone, { 
      month: 'short', day: 'numeric', year: 'numeric', 
      hour: '2-digit', minute: '2-digit', hour12: false 
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto overflow-hidden">
      {/* Sidebar for Presets & Timezone */}
      <div className="flex flex-col gap-6 lg:w-48 flex-shrink-0 border-b lg:border-b-0 lg:border-r border-slate-100 pb-6 lg:pb-0 lg:pr-6">
        <TimezoneSelect value={timezone} onChange={onTimezoneChange} />
        <div className="h-px bg-slate-100 w-full" />
        <Presets onSelect={(r) => { setRange(r); setError(null); if (onChange) onChange(r); }} />
      </div>

      {/* Main Pickers Area */}
      <div className="flex-grow flex flex-col gap-6">
        <div className="flex flex-col md:flex-row gap-8 justify-center">
          {/* Start Date Picker */}
          <div className="flex flex-col gap-4">
            <Calendar
              label="Start Date"
              viewingMonth={navStart.month}
              viewingYear={navStart.year}
              onNavigate={(month, year) => setNavStart({ month, year })}
              timezone={timezone}
              range={range}
              onSelectDate={(d) => handleSelectDate(d, 'start')}
              constraints={constraints}
            />
            <TimePicker
              label="Start Time"
              value={range.start}
              onChange={(h, m) => handleTimeChange(h, m, 'start')}
            />
          </div>

          <div className="hidden md:block w-px bg-slate-100 self-stretch" />

          {/* End Date Picker */}
          <div className="flex flex-col gap-4">
            <Calendar
              label="End Date"
              viewingMonth={navEnd.month}
              viewingYear={navEnd.year}
              onNavigate={(month, year) => setNavEnd({ month, year })}
              timezone={timezone}
              range={range}
              onSelectDate={(d) => handleSelectDate(d, 'end')}
              constraints={constraints}
            />
            <TimePicker
              label="End Time"
              value={range.end}
              onChange={(h, m) => handleTimeChange(h, m, 'end')}
            />
          </div>
        </div>

        {/* Status Bar */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Selected Range</span>
            <div className="text-sm font-medium text-slate-700 flex flex-wrap gap-2 items-center">
              <span className={range.start ? 'text-blue-600' : 'text-slate-400'}>{formatDisplay(range.start)}</span>
              <span className="text-slate-300">→</span>
              <span className={range.end ? 'text-blue-600' : 'text-slate-400'}>{formatDisplay(range.end)}</span>
            </div>
          </div>
          {error && (
            <div className="px-3 py-1.5 bg-red-50 text-red-600 text-xs font-semibold rounded-lg border border-red-100 flex items-center gap-2 animate-pulse">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
              {error}
            </div>
          )}
          {!error && range.start && range.end && (
            <button 
                onClick={() => alert(`Saved range for ${timezone}!`)}
                className="px-6 py-2 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
            >
              Confirm Range
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
