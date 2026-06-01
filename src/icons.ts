// Реестр иконок. Все картинки — из flaticon.com (см. ATTRIBUTION.md).
// Vite превращает импорт PNG в URL-строку, которую можно подставить в <img src>.
import water from './assets/icons/water.png';
import face from './assets/icons/face.png';
import running from './assets/icons/running.png';
import sport from './assets/icons/sport.png';
import book from './assets/icons/book.png';
import moon from './assets/icons/moon.png';
import walking from './assets/icons/walking.png';
import meditation from './assets/icons/meditation.png';
import vitamins from './assets/icons/vitamins.png';
import skincare from './assets/icons/skincare.png';
import custom from './assets/icons/custom.png';
import paw from './assets/icons/paw.png';
import profile from './assets/icons/profile.png';
import habits from './assets/icons/habits.png';
import calendar from './assets/icons/calendar.png';
import trophy from './assets/icons/trophy.png';
import catHappy from './assets/icons/cat-happy.png';
import catCheer from './assets/icons/cat-cheer.png';
import catSupport from './assets/icons/cat-support.png';
import catRest from './assets/icons/cat-rest.png';
import rocket from './assets/icons/rocket.png';
import heart from './assets/icons/heart.png';
import confetti from './assets/icons/confetti.png';

export const ICONS = {
  water,
  face,
  running,
  sport,
  book,
  moon,
  walking,
  meditation,
  vitamins,
  skincare,
  custom,
  paw,
  profile,
  habits,
  calendar,
  trophy,
  catHappy,
  catCheer,
  catSupport,
  catRest,
  rocket,
  heart,
  confetti,
} as const;

export type IconName = keyof typeof ICONS;

/** Подписи для атрибута alt (доступность) */
export const ICON_LABELS: Record<IconName, string> = {
  water: 'Вода',
  face: 'Массаж лица',
  running: 'Бег',
  sport: 'Спорт',
  book: 'Чтение',
  moon: 'Сон',
  walking: 'Прогулка',
  meditation: 'Медитация',
  vitamins: 'Витамины',
  skincare: 'Уход за кожей',
  custom: 'Привычка',
  paw: 'Лапка',
  profile: 'Профиль',
  habits: 'Привычки',
  calendar: 'Календарь',
  trophy: 'Кубок',
  catHappy: 'Радостный котик',
  catCheer: 'Игривый котик',
  catSupport: 'Котик поддерживает',
  catRest: 'Котик отдыхает',
  rocket: 'Ракета',
  heart: 'Сердечко',
  confetti: 'Конфетти',
};
