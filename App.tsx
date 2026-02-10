
import React, { useState } from 'react';
import { RangePicker } from './components/RangePicker';
import { DateTimeRange, PickerConstraints } from './types';

const App: React.FC = () => {
  const [timezone, setTimezone] = useState('America/New_York');
  const [constraints, setConstraints] = useState<PickerConstraints>({
    maxDurationDays: 90,
    minDate: new Date(Date.UTC(2024, 0, 1)), // Constraint: Jan 1 2024 onwards
  });

  return (
    <div className="min-h-screen p-4 sm:p-8 flex flex-col items-center justify-center bg-slate-50">
      <header className="mb-12 text-center max-w-2xl">
        <h1 className="text-4xl font-black text-slate-800 tracking-tight mb-3">
          Accessible Range Picker
        </h1>
        <p className="text-slate-500 text-lg">
          Timezone-aware, DST-safe, and keyboard-accessible. Built from scratch with React and Tailwind CSS.
        </p>
      </header>

      <main className="w-full">
        <RangePicker
          timezone={timezone}
          onTimezoneChange={setTimezone}
          constraints={constraints}
          onChange={(range) => console.log('Range changed:', range)}
        />

        <section className="mt-16 max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 bg-white rounded-2xl border border-slate-200">
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <span className="p-1.5 bg-blue-100 text-blue-600 rounded-lg">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0012 3a10.003 10.003 0 0010.354 9.643l-4.22 4.22M12 11V3m0 8l4.22 4.22M12 11l-4.22 4.22" /></svg>
                    </span>
                    Technical Capabilities
                </h3>
                <ul className="space-y-3 text-slate-600 text-sm">
                    <li className="flex gap-2">
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        <strong>DST-Safe:</strong> Uses UTC internally to ensure transitions don't shift instants unexpectedly.
                    </li>
                    <li className="flex gap-2">
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        <strong>No coercion:</strong> Explicit error messages instead of silent auto-corrections for invalid dates.
                    </li>
                    <li className="flex gap-2">
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        <strong>Timezone conversion:</strong> Effortlessly switch between global timezones while maintaining UTC parity.
                    </li>
                </ul>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-slate-200">
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <span className="p-1.5 bg-purple-100 text-purple-600 rounded-lg">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" /></svg>
                    </span>
                    Accessibility (A11y)
                </h3>
                <ul className="space-y-3 text-slate-600 text-sm">
                    <li className="flex gap-2">
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        <strong>Keyboard Navigation:</strong> Use arrow keys to navigate the calendar grid.
                    </li>
                    <li className="flex gap-2">
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        <strong>Semantic HTML:</strong> Uses proper ARIA roles (grid, gridcell, columnheader) for screen reader parity.
                    </li>
                    <li className="flex gap-2">
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        <strong>Focus Management:</strong> Clear visual indicators and managed focus loops for intuitive use.
                    </li>
                </ul>
            </div>
        </section>
      </main>

      <footer className="mt-20 py-8 border-t border-slate-200 w-full text-center text-slate-400 text-xs">
        &copy; 2024 Timezone Picker Assignment. Built without external date libraries.
      </footer>
    </div>
  );
};

export default App;
