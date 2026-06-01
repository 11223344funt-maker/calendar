import type { IconName } from '../icons';

export interface PresetHabit {
  name: string;
  icon: IconName;
  defaultGoal: number;
}

/** Список привычек, который предлагается пользователю по умолчанию */
export const PRESET_HABITS: PresetHabit[] = [
  { name: '2 литра воды', icon: 'water', defaultGoal: 30 },
  { name: 'Массаж лица', icon: 'face', defaultGoal: 15 },
  { name: 'Бег', icon: 'running', defaultGoal: 12 },
  { name: 'Спорт', icon: 'sport', defaultGoal: 16 },
  { name: 'Чтение', icon: 'book', defaultGoal: 20 },
  { name: 'Сон до 23:00', icon: 'catRest', defaultGoal: 25 },
  { name: 'Прогулка', icon: 'walking', defaultGoal: 20 },
  { name: 'Медитация', icon: 'meditation', defaultGoal: 15 },
  { name: 'Витамины', icon: 'vitamins', defaultGoal: 30 },
  { name: 'Уход за кожей', icon: 'skincare', defaultGoal: 28 },
];
