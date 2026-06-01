import { useMemo } from 'react';
import type { MonthData, MonthKey } from '../types';
import { CatResultCard } from './CatResultCard';
import { Icon } from './Icon';
import { monthLabel } from '../utils/date';
import styles from './MonthlySummary.module.css';

interface MonthlySummaryProps {
  monthKey: MonthKey;
  month: MonthData;
  onBackToCalendar: () => void;
}

export function MonthlySummary({
  monthKey,
  month,
  onBackToCalendar,
}: MonthlySummaryProps) {
  const { habits, completions } = month;

  const stats = useMemo(() => {
    const rows = habits.map((habit) => {
      const done = completions[habit.id]?.length ?? 0;
      const reached = habit.goal > 0 && done >= habit.goal;
      const ratio = habit.goal > 0 ? Math.min(1, done / habit.goal) : 0;
      return { habit, done, reached, ratio };
    });

    const totalGoal = habits.reduce((sum, h) => sum + h.goal, 0);
    const totalDone = rows.reduce(
      (sum, r) => sum + Math.min(r.done, r.habit.goal),
      0,
    );
    const overallRatio = totalGoal > 0 ? totalDone / totalGoal : 0;
    const reachedGoals = rows.filter((r) => r.reached).length;

    return { rows, overallRatio, reachedGoals, totalGoals: habits.length };
  }, [habits, completions]);

  if (habits.length === 0) {
    return (
      <section className={styles.empty}>
        <div className={styles.emptyCat}>
          <Icon name="catRest" size={88} decorative />
        </div>
        <h2>Итогов пока нет</h2>
        <p>Сначала выбери привычки и отметь хотя бы несколько дней.</p>
      </section>
    );
  }

  const overallPercent = Math.round(stats.overallRatio * 100);

  return (
    <section className={styles.wrapper}>
      <div className={styles.head}>
        <span className={styles.badge}>
          <Icon name="trophy" size={16} decorative />
          Итоги — {monthLabel(monthKey)}
        </span>
        <h2 className={styles.title}>Как прошёл твой месяц</h2>
      </div>

      <div className={styles.overall}>
        <div className={styles.ring} style={ringStyle(overallPercent)}>
          <span className={styles.ringValue}>{overallPercent}%</span>
        </div>
        <div className={styles.overallText}>
          <p className={styles.overallLead}>Общий процент выполнения</p>
          <p className={styles.overallSub}>
            Достигнуто целей: <strong>{stats.reachedGoals}</strong> из{' '}
            <strong>{stats.totalGoals}</strong>
          </p>
        </div>
      </div>

      <CatResultCard
        ratio={stats.overallRatio}
        reachedGoals={stats.reachedGoals}
        totalGoals={stats.totalGoals}
      />

      <div className={styles.list}>
        {stats.rows.map(({ habit, done, reached, ratio }) => (
          <div
            key={habit.id}
            className={`${styles.row} ${reached ? styles.rowDone : ''}`}
          >
            <span className={styles.rowEmoji}>
              <Icon name={habit.icon} size={30} decorative />
            </span>
            <div className={styles.rowMain}>
              <div className={styles.rowTop}>
                <span className={styles.rowName}>{habit.name}</span>
                <span className={styles.rowCount}>
                  {done} из {habit.goal}
                </span>
              </div>
              <div className={styles.track}>
                <div
                  className={`${styles.fill} ${reached ? styles.fillDone : ''}`}
                  style={{ width: `${Math.round(ratio * 100)}%` }}
                />
              </div>
            </div>
            <span className={styles.status}>
              {reached ? 'Цель достигнута!' : 'В процессе'}
            </span>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="btn btn-accent"
        onClick={onBackToCalendar}
      >
        <Icon name="calendar" size={18} decorative />
        Вернуться к календарю
      </button>
    </section>
  );
}

function ringStyle(percent: number): React.CSSProperties {
  const color = percent >= 100 ? 'var(--mint-strong)' : 'var(--primary-strong)';
  return {
    background: `conic-gradient(${color} ${percent * 3.6}deg, var(--line) 0deg)`,
  };
}
