import type { IconName } from './icons';

export interface Habit {
  /** Уникальный идентификатор привычки внутри месяца */
  id: string;
  /** Название привычки, например «2 литра воды» */
  name: string;
  /** Ключ иконки (картинка из flaticon.com) */
  icon: IconName;
  /** Цель на месяц: сколько раз нужно выполнить */
  goal: number;
}

/** Ключ месяца в формате YYYY-MM, например «2026-06» */
export type MonthKey = string;

/** Ключ дня в формате YYYY-MM-DD */
export type DayKey = string;

export interface MonthData {
  /** Привычки, выбранные на этот месяц */
  habits: Habit[];
  /**
   * Отметки выполнения.
   * completions[habitId] = массив дат (DayKey), когда привычка выполнена.
   */
  completions: Record<string, DayKey[]>;
}

export interface UserData {
  nickname: string;
  height: number | null;
  weight: number | null;
  /** Текущий выбранный месяц пользователя */
  currentMonth: MonthKey;
  /** Данные по каждому месяцу */
  months: Record<MonthKey, MonthData>;
}

/** Всё хранилище: несколько пользователей по псевдониму */
export type Store = Record<string, UserData>;

/** Экраны приложения */
export type Screen =
  | 'nickname'
  | 'profile'
  | 'habits'
  | 'calendar'
  | 'summary';
