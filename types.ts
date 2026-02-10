
export interface DateTimeRange {
  start: Date | null;
  end: Date | null;
}

export interface PickerConstraints {
  minDate?: Date;
  maxDate?: Date;
  blackoutDates?: Date[];
  maxDurationDays?: number;
}

export interface Preset {
  label: string;
  getRange: (now: Date, timezone: string) => DateTimeRange;
}

export type PickerView = 'start' | 'end';

export interface TimezoneOption {
  value: string;
  label: string;
  offset: string;
}
