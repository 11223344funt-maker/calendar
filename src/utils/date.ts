import type { DayKey, MonthKey } from '../types';

const MONTH_NAMES = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
];

const MONTH_NAMES_NOM = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];

export const WEEKDAY_LABELS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

/** Разбирает ключ месяца YYYY-MM в год и индекс месяца (0-11) */
export function parseMonthKey(key: MonthKey): { year: number; month: number } {
  const [year, month] = key.split('-').map(Number);
  return { year, month: month - 1 };
}

/** Человекочитаемое название месяца, например «Июнь 2026» */
export function monthLabel(key: MonthKey): string {
  const { year, month } = parseMonthKey(key);
  return `${MONTH_NAMES_NOM[month]} ${year}`;
}

/** Количество дней в месяце */
export function daysInMonth(key: MonthKey): number {
  const { year, month } = parseMonthKey(key);
  return new Date(year, month + 1, 0).getDate();
}

/** Индекс дня недели первого числа (0 = понедельник) */
export function firstWeekdayOffset(key: MonthKey): number {
  const { year, month } = parseMonthKey(key);
  const jsDay = new Date(year, month, 1).getDay(); // 0 = воскресенье
  return (jsDay + 6) % 7; // сдвигаем так, чтобы понедельник = 0
}

/** Формирует ключ дня YYYY-MM-DD */
export function dayKey(monthKey: MonthKey, day: number): DayKey {
  return `${monthKey}-${String(day).padStart(2, '0')}`;
}

/** Подпись для конкретного дня, например «5 июня» */
export function dayLabel(monthKey: MonthKey, day: number): string {
  const { month } = parseMonthKey(monthKey);
  return `${day} ${MONTH_NAMES[month]}`;
}

/** Сегодняшний день месяца, если просматриваемый месяц — текущий, иначе null */
export function todayInMonth(monthKey: MonthKey): number | null {
  const now = new Date();
  const { year, month } = parseMonthKey(monthKey);
  if (now.getFullYear() === year && now.getMonth() === month) {
    return now.getDate();
  }
  return null;
}
