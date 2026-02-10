
import React from 'react';
import { TIMEZONES } from '../utils/dateUtils';

interface Props {
  value: string;
  onChange: (tz: string) => void;
}

export const TimezoneSelect: React.FC<Props> = ({ value, onChange }) => {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor="tz-select" className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
        Viewing Timezone
      </label>
      <select
        id="tz-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block w-full px-3 py-2 text-sm border border-slate-200 rounded-md bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all cursor-pointer"
      >
        {TIMEZONES.map((tz) => (
          <option key={tz} value={tz}>
            {tz.replace('_', ' ')}
          </option>
        ))}
      </select>
    </div>
  );
};
