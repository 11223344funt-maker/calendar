import { useMemo, useState } from 'react';
import type { MonthData, MonthKey } from '../types';
import { Icon } from './Icon';
import { HabitProgress } from './HabitProgress';
import {
  WEEKDAY_LABELS,
  dayKey,
  dayLabel,
  daysInMonth,
  firstWeekdayOffset,
  monthLabel,
  todayInMonth,
} from '../utils/date';
import styles from './HabitCalendar.module.css';

interface HabitCalendarProps {
  monthKey: MonthKey;
  month: MonthData;
  onToggle: (habitId: string, day: string) => void;
  onGoToSummary: () => void;
}

type ViewMode = 'grid' | 'list';

export function HabitCalendar({
  monthKey,
  month,
  onToggle,
  onGoToSummary,
}: HabitCalendarProps) {
  const { habits, completions } = month;
  const [view, setView] = useState<ViewMode>('grid');
  const [activeHabitId, setActiveHabitId] = useState<string>(
    habits[0]?.id ?? '',
  );

  const total = daysInMonth(monthKey);
  const offset = firstWeekdayOffset(monthKey);
  const today = todayInMonth(monthKey);

  const activeHabit =
    habits.find((h) => h.id === activeHabitId) ?? habits[0] ?? null;

  const doneCount = useMemo(() => {
    const map: Record<string, number> = {};
    for (const habit of habits) {
      map[habit.id] = completions[habit.id]?.length ?? 0;
    }
    return map;
  }, [habits, completions]);

  const isDone = (habitId: string, day: number) =>
    completions[habitId]?.includes(dayKey(monthKey, day)) ?? false;

  if (habits.length === 0) {
    return (
      <section className={styles.empty}>
        <div className={styles.emptyCat}>
          <Icon name="catRest" size={88} decorative />
        </div>
        <h2 className={styles.emptyTitle}>Пока нет привычек на этот месяц</h2>
        <p>Вернись на шаг «Привычки» и выбери, что хочешь отслеживать.</p>
      </section>
    );
  }

  const days = Array.from({ length: total }, (_, i) => i + 1);
  const blanks = Array.from({ length: offset }, (_, i) => i);

  return (
    <section className={styles.wrapper}>
      <div className={styles.head}>
        <div>
          <span className={styles.badge}>
            <Icon name="calendar" size={16} decorative />
            {monthLabel(monthKey)}
          </span>
          <h2 className={styles.title}>Отмечай выполнение каждый день</h2>
          <p>Нажми на день, чтобы поставить галочку. Прогресс сохраняется сам.</p>
        </div>
        <div className={styles.viewSwitch}>
          <button
            type="button"
            className={`${styles.viewBtn} ${view === 'grid' ? styles.viewActive : ''}`}
            onClick={() => setView('grid')}
          >
            Календарь
          </button>
          <button
            type="button"
            className={`${styles.viewBtn} ${view === 'list' ? styles.viewActive : ''}`}
            onClick={() => setView('list')}
          >
            Список по дням
          </button>
        </div>
      </div>

      {view === 'grid' && (
        <>
          <div className={styles.tabs} role="tablist">
            {habits.map((habit) => (
              <button
                key={habit.id}
                type="button"
                role="tab"
                aria-selected={habit.id === activeHabit?.id}
                className={`${styles.tab} ${
                  habit.id === activeHabit?.id ? styles.tabActive : ''
                }`}
                onClick={() => setActiveHabitId(habit.id)}
              >
                <Icon name={habit.icon} size={20} decorative />
                <span className={styles.tabName}>{habit.name}</span>
                <span className={styles.tabCount}>
                  {doneCount[habit.id]}/{habit.goal}
                </span>
              </button>
            ))}
          </div>

          {activeHabit && (
            <div className={styles.calendarCard}>
              <div className={styles.weekdays}>
                {WEEKDAY_LABELS.map((w) => (
                  <span key={w} className={styles.weekday}>
                    {w}
                  </span>
                ))}
              </div>
              <div className={styles.grid}>
                {blanks.map((b) => (
                  <span key={`b-${b}`} className={styles.blank} />
                ))}
                {days.map((day) => {
                  const done = isDone(activeHabit.id, day);
                  const isToday = today === day;
                  return (
                    <button
                      key={day}
                      type="button"
                      className={`${styles.cell} ${done ? styles.cellDone : ''} ${
                        isToday ? styles.cellToday : ''
                      }`}
                      onClick={() =>
                        onToggle(activeHabit.id, dayKey(monthKey, day))
                      }
                      aria-pressed={done}
                      aria-label={`${dayLabel(monthKey, day)}: ${
                        done ? 'выполнено' : 'не выполнено'
                      }`}
                    >
                      <span className={styles.cellNum}>{day}</span>
                      {done && <span className={styles.cellCheck}>✓</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}

      {view === 'list' && (
        <div className={styles.listCard}>
          {days.map((day) => {
            const isToday = today === day;
            return (
              <div
                key={day}
                className={`${styles.dayRow} ${isToday ? styles.dayRowToday : ''}`}
              >
                <div className={styles.dayHead}>
                  <span className={styles.dayNum}>{day}</span>
                  <span className={styles.dayName}>
                    {WEEKDAY_LABELS[(offset + day - 1) % 7]}
                    {isToday && <span className={styles.todayTag}>сегодня</span>}
                  </span>
                </div>
                <div className={styles.dayHabits}>
                  {habits.map((habit) => {
                    const done = isDone(habit.id, day);
                    return (
                      <button
                        key={habit.id}
                        type="button"
                        className={`${styles.habitChip} ${
                          done ? styles.habitChipDone : ''
                        }`}
                        onClick={() =>
                          onToggle(habit.id, dayKey(monthKey, day))
                        }
                        aria-pressed={done}
                      >
                        <Icon name={habit.icon} size={16} decorative />
                        <span className={styles.chipName}>{habit.name}</span>
                        <span className={styles.chipMark}>{done ? '✓' : '+'}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className={styles.progressPanel}>
        <h3 className={styles.progressTitle}>Прогресс месяца</h3>
        <div className={styles.progressList}>
          {habits.map((habit) => (
            <HabitProgress
              key={habit.id}
              icon={habit.icon}
              name={habit.name}
              done={doneCount[habit.id]}
              goal={habit.goal}
            />
          ))}
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={onGoToSummary}
        >
          <Icon name="trophy" size={20} decorative />
          Посмотреть итоги
        </button>
      </div>
    </section>
  );
}
