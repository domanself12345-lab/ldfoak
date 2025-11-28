export interface Tracker {
  id: string;
  title: string;
  value: number;
  max: number;
  step: number;
  unit: string;
  color: TrackerColor;
}

export type TrackerColor = 'indigo' | 'emerald' | 'rose' | 'amber' | 'blue' | 'violet';

export const COLORS: Record<TrackerColor, string> = {
  indigo: 'bg-indigo-500',
  emerald: 'bg-emerald-500',
  rose: 'bg-rose-500',
  amber: 'bg-amber-500',
  blue: 'bg-blue-500',
  violet: 'bg-violet-500',
};

export const BG_COLORS: Record<TrackerColor, string> = {
  indigo: 'bg-indigo-50 text-indigo-700',
  emerald: 'bg-emerald-50 text-emerald-700',
  rose: 'bg-rose-50 text-rose-700',
  amber: 'bg-amber-50 text-amber-700',
  blue: 'bg-blue-50 text-blue-700',
  violet: 'bg-violet-50 text-violet-700',
};

export const BORDER_COLORS: Record<TrackerColor, string> = {
  indigo: 'border-indigo-200',
  emerald: 'border-emerald-200',
  rose: 'border-rose-200',
  amber: 'border-amber-200',
  blue: 'border-blue-200',
  violet: 'border-violet-200',
};
