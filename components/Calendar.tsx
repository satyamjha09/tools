
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { getCalendarDays, isSameDay, isBefore, isAfter, formatInTz } from '../utils/dateUtils';
import { DateTimeRange, PickerConstraints } from '../types';

interface Props {
  viewingMonth: number;
  viewingYear: number;
  onNavigate: (month: number, year: number) => void;
  timezone: string;
  range: DateTimeRange;
  onSelectDate: (date: Date) => void;
  constraints?: PickerConstraints;
  label: string;
}

export const Calendar: React.FC<Props> = ({
  viewingMonth,
  viewingYear,
  onNavigate,
  timezone,
  range,
  onSelectDate,
  constraints,
  label
}) => {
  const days = useMemo(() => getCalendarDays(viewingYear, viewingMonth, timezone), [viewingYear, viewingMonth, timezone]);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const monthName = useMemo(() => {
    const d = new Date(Date.UTC(viewingYear, viewingMonth, 1));
    return new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(d);
  }, [viewingMonth, viewingYear]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (focusedIndex === null) {
      setFocusedIndex(0);
      return;
    }

    let nextIndex = focusedIndex;
    switch (e.key) {
      case 'ArrowRight': nextIndex = Math.min(days.length - 1, focusedIndex + 1); break;
      case 'ArrowLeft': nextIndex = Math.max(0, focusedIndex - 1); break;
      case 'ArrowDown': nextIndex = Math.min(days.length - 1, focusedIndex + 7); break;
      case 'ArrowUp': nextIndex = Math.max(0, focusedIndex - 7); break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        onSelectDate(days[focusedIndex].date);
        return;
      default: return;
    }

    if (nextIndex !== focusedIndex) {
      e.preventDefault();
      setFocusedIndex(nextIndex);
    }
  };

  const isSelected = (d: Date) => (range.start && isSameDay(d, range.start)) || (range.end && isSameDay(d, range.end));
  const isInRange = (d: Date) => range.start && range.end && isAfter(d, range.start) && isBefore(d, range.end);
  
  const isDisabled = (d: Date) => {
    if (constraints?.minDate && isBefore(d, constraints.minDate)) return true;
    if (constraints?.maxDate && isAfter(d, constraints.maxDate)) return true;
    if (constraints?.blackoutDates?.some(bd => isSameDay(d, bd))) return true;
    return false;
  };

  return (
    <div className="flex flex-col select-none">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold text-slate-700" id={`${label}-heading`}>{monthName}</h2>
        <div className="flex gap-1">
          <button
            onClick={() => onNavigate(viewingMonth - 1, viewingYear)}
            className="p-1 hover:bg-slate-100 rounded-md transition-colors"
            aria-label="Previous month"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button
            onClick={() => onNavigate(viewingMonth + 1, viewingYear)}
            className="p-1 hover:bg-slate-100 rounded-md transition-colors"
            aria-label="Next month"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>

      <div 
        ref={gridRef}
        role="grid"
        aria-labelledby={`${label}-heading`}
        onKeyDown={handleKeyDown}
        className="grid grid-cols-7 gap-1"
        tabIndex={0}
      >
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
          <div key={day} className="text-center text-[10px] font-bold text-slate-400 py-1" role="columnheader">{day}</div>
        ))}
        {days.map((item, idx) => {
          const selected = isSelected(item.date);
          const rangeIn = isInRange(item.date);
          const disabled = isDisabled(item.date);
          const isFocused = focusedIndex === idx;

          return (
            <div
              key={idx}
              role="gridcell"
              aria-selected={selected}
              aria-disabled={disabled}
              onClick={() => !disabled && onSelectDate(item.date)}
              onMouseEnter={() => setFocusedIndex(idx)}
              className={`
                relative w-9 h-9 flex items-center justify-center text-xs rounded-lg cursor-pointer transition-all
                ${!item.isCurrentMonth ? 'text-slate-300' : 'text-slate-700'}
                ${selected ? 'bg-blue-600 text-white font-bold z-10' : ''}
                ${rangeIn && !selected ? 'bg-blue-50 text-blue-700' : ''}
                ${disabled ? 'opacity-30 cursor-not-allowed line-through' : 'hover:ring-1 hover:ring-blue-300'}
                ${isFocused ? 'ring-2 ring-blue-500 ring-offset-1' : ''}
              `}
            >
              {item.date.getUTCDate()}
              {isSameDay(item.date, new Date()) && !selected && (
                 <div className="absolute bottom-1 w-1 h-1 bg-blue-400 rounded-full" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
