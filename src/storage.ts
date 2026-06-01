import type { Store, UserData, MonthKey } from './types';

const STORAGE_KEY = 'habit-calendar:v1';

/** Ключ текущего месяца в формате YYYY-MM */
export function getCurrentMonthKey(date = new Date()): MonthKey {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

/** Нормализуем псевдоним, чтобы «Аня» и « аня » были одним пользователем */
export function normalizeNickname(nickname: string): string {
  return nickname.trim().toLowerCase();
}

export function loadStore(): Store {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Store;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveStore(store: Store): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Если localStorage недоступен — тихо игнорируем, приложение продолжит работать.
  }
}

/** Создаёт пустого пользователя с уже заведённым текущим месяцем */
export function createUser(nickname: string): UserData {
  const month = getCurrentMonthKey();
  return {
    nickname: nickname.trim(),
    height: null,
    weight: null,
    currentMonth: month,
    months: {
      [month]: { habits: [], completions: {} },
    },
  };
}

/** Возвращает пользователя по псевдониму или undefined, если его нет */
export function getUser(store: Store, nickname: string): UserData | undefined {
  return store[normalizeNickname(nickname)];
}

/** Сохраняет/обновляет пользователя в хранилище и возвращает новый стор */
export function upsertUser(store: Store, user: UserData): Store {
  return { ...store, [normalizeNickname(user.nickname)]: user };
}
