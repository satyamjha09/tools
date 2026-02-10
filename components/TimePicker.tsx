
import React, { useRef, useEffect } from 'react';

interface Props {
  value: Date | null;
  onChange: (hours: number, minutes: number) => void;
  label: string;
}

export const TimePicker: React.FC<Props> = ({ value, onChange, label }) => {
  const hoursRef = useRef<HTMLDivElement>(null);
  const minutesRef = useRef<HTMLDivElement>(null);

  const selectedHour = value ? value.getUTCHours() : 0;
  const selectedMinute = value ? value.getUTCMinutes() : 0;

  useEffect(() => {
    const hEl = hoursRef.current?.children[selectedHour] as HTMLElement;
    if (hEl) hEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    const mEl = minutesRef.current?.children[selectedMinute] as HTMLElement;
    if (mEl) mEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [selectedHour, selectedMinute]);

  const hours = Array.from({ length: 24 }, (_, i) => i);
  const minutes = Array.from({ length: 60 }, (_, i) => i);

  return (
    <div className="flex flex-col gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200">
      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{label}</span>
      <div className="flex gap-4 items-center">
        <div className="flex flex-col items-center">
          <div className="text-[10px] text-slate-400 mb-1">HH</div>
          <div ref={hoursRef} className="h-32 overflow-y-auto no-scrollbar border rounded-md bg-white w-12 flex flex-col items-center">
            {hours.map(h => (
              <button
                key={h}
                onClick={() => onChange(h, selectedMinute)}
                className={`py-2 w-full text-xs transition-colors ${h === selectedHour ? 'bg-blue-600 text-white font-bold' : 'hover:bg-blue-50'}`}
              >
                {h.toString().padStart(2, '0')}
              </button>
            ))}
          </div>
        </div>
        <div className="text-slate-400 font-bold self-end pb-4">:</div>
        <div className="flex flex-col items-center">
          <div className="text-[10px] text-slate-400 mb-1">MM</div>
          <div ref={minutesRef} className="h-32 overflow-y-auto no-scrollbar border rounded-md bg-white w-12 flex flex-col items-center">
            {minutes.map(m => (
              <button
                key={m}
                onClick={() => onChange(selectedHour, m)}
                className={`py-2 w-full text-xs transition-colors ${m === selectedMinute ? 'bg-blue-600 text-white font-bold' : 'hover:bg-blue-50'}`}
              >
                {m.toString().padStart(2, '0')}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
