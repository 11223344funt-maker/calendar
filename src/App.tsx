import { useEffect, useMemo, useState } from 'react';
import type { Habit, Screen, Store, UserData } from './types';
import {
  createUser,
  getCurrentMonthKey,
  getUser,
  loadStore,
  normalizeNickname,
  saveStore,
  upsertUser,
} from './storage';
import { monthLabel } from './utils/date';
import { Layout } from './components/Layout';
import { NicknameScreen } from './components/NicknameScreen';
import { ProfileSetup } from './components/ProfileSetup';
import { HabitSetup } from './components/HabitSetup';
import { HabitCalendar } from './components/HabitCalendar';
import { MonthlySummary } from './components/MonthlySummary';

/** Гарантирует, что у пользователя есть данные для текущего месяца */
function ensureCurrentMonth(user: UserData): UserData {
  const month = getCurrentMonthKey();
  if (user.currentMonth === month && user.months[month]) {
    return user;
  }
  return {
    ...user,
    currentMonth: month,
    months: {
      ...user.months,
      [month]: user.months[month] ?? { habits: [], completions: {} },
    },
  };
}

export default function App() {
  const [store, setStore] = useState<Store>({});
  const [nickname, setNickname] = useState<string | null>(null);
  const [screen, setScreen] = useState<Screen>('nickname');

  useEffect(() => {
    setStore(loadStore());
  }, []);

  const user = nickname ? getUser(store, nickname) : undefined;
  const month = user?.months[user.currentMonth];

  const knownNicknames = useMemo(
    () => Object.values(store).map((u) => u.nickname),
    [store],
  );

  const persist = (updated: UserData) => {
    const next = upsertUser(store, updated);
    setStore(next);
    saveStore(next);
  };

  const handleStart = (rawNickname: string) => {
    const existing = getUser(store, rawNickname);
    const baseUser = existing ?? createUser(rawNickname);
    const synced = ensureCurrentMonth(baseUser);
    persist(synced);
    setNickname(synced.nickname);

    const hasHabits =
      (synced.months[synced.currentMonth]?.habits.length ?? 0) > 0;
    setScreen(existing && hasHabits ? 'calendar' : 'profile');
  };

  const handleChangeUser = () => {
    setNickname(null);
    setScreen('nickname');
  };

  const handleSaveProfile = (height: number, weight: number) => {
    if (!user) return;
    persist({ ...user, height, weight });
  };

  const handleSaveHabits = (habits: Habit[]) => {
    if (!user) return;
    const current = user.months[user.currentMonth];
    const validIds = new Set(habits.map((h) => h.id));
    const completions = Object.fromEntries(
      Object.entries(current.completions).filter(([id]) => validIds.has(id)),
    );
    persist({
      ...user,
      months: {
        ...user.months,
        [user.currentMonth]: { habits, completions },
      },
    });
  };

  const handleToggle = (habitId: string, day: string) => {
    if (!user) return;
    const current = user.months[user.currentMonth];
    const existing = current.completions[habitId] ?? [];
    const nextDays = existing.includes(day)
      ? existing.filter((d) => d !== day)
      : [...existing, day];
    persist({
      ...user,
      months: {
        ...user.months,
        [user.currentMonth]: {
          ...current,
          completions: { ...current.completions, [habitId]: nextDays },
        },
      },
    });
  };

  const checkExists = (value: string) =>
    Boolean(store[normalizeNickname(value)]);

  return (
    <Layout
      nickname={user?.nickname}
      current={screen}
      onNavigate={user ? setScreen : undefined}
      onChangeUser={handleChangeUser}
    >
      {screen === 'nickname' || !user || !month ? (
        <NicknameScreen
          knownNicknames={knownNicknames}
          onStart={handleStart}
          checkExists={checkExists}
        />
      ) : screen === 'profile' ? (
        <ProfileSetup
          nickname={user.nickname}
          height={user.height}
          weight={user.weight}
          onSave={handleSaveProfile}
          onNext={() => setScreen('habits')}
        />
      ) : screen === 'habits' ? (
        <HabitSetup
          monthLabel={monthLabel(user.currentMonth)}
          habits={month.habits}
          onSave={handleSaveHabits}
          onGoToCalendar={() => setScreen('calendar')}
        />
      ) : screen === 'calendar' ? (
        <HabitCalendar
          monthKey={user.currentMonth}
          month={month}
          onToggle={handleToggle}
          onGoToSummary={() => setScreen('summary')}
        />
      ) : (
        <MonthlySummary
          monthKey={user.currentMonth}
          month={month}
          onBackToCalendar={() => setScreen('calendar')}
        />
      )}
    </Layout>
  );
}
