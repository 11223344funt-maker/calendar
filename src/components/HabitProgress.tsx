import type { IconName } from '../icons';
import { Icon } from './Icon';
import styles from './HabitProgress.module.css';

interface HabitProgressProps {
  icon: IconName;
  name: string;
  done: number;
  goal: number;
  /** Компактный вид для боковых панелей */
  compact?: boolean;
}

export function HabitProgress({
  icon,
  name,
  done,
  goal,
  compact = false,
}: HabitProgressProps) {
  const ratio = goal > 0 ? Math.min(1, done / goal) : 0;
  const percent = Math.round(ratio * 100);
  const reached = done >= goal && goal > 0;

  return (
    <div className={`${styles.item} ${compact ? styles.compact : ''}`}>
      <div className={styles.top}>
        <span className={styles.emoji}>
          <Icon name={icon} size={22} decorative />
        </span>
        <span className={styles.name}>{name}</span>
        <span className={`${styles.count} ${reached ? styles.countDone : ''}`}>
          {done} из {goal}
          {reached && <Icon name="trophy" size={15} decorative className={styles.countIcon} />}
        </span>
      </div>
      <div className={styles.track}>
        <div
          className={`${styles.fill} ${reached ? styles.fillDone : ''}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
