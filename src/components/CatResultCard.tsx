import type { IconName } from '../icons';
import { Icon } from './Icon';
import styles from './CatResultCard.module.css';

interface CatResultCardProps {
  /** Доля выполнения от 0 до 1 */
  ratio: number;
  /** Сколько целей достигнуто и сколько всего */
  reachedGoals: number;
  totalGoals: number;
}

interface CatMood {
  cat: IconName;
  title: string;
  message: string;
  tone: 'happy' | 'cheer' | 'support';
  celebrate: boolean;
}

function pickMood(ratio: number, reached: number, total: number): CatMood {
  if (total > 0 && reached === total) {
    return {
      cat: 'catHappy',
      title: 'Невероятно! Все цели достигнуты!',
      message:
        'Котик прыгает от радости! Ты выполнила всё, что задумала. Гордимся тобой!',
      tone: 'happy',
      celebrate: true,
    };
  }
  if (ratio >= 0.7) {
    return {
      cat: 'catHappy',
      title: 'Отличный месяц!',
      message:
        'Котик довольно мурлычет — ты прошла почти весь путь. Ещё чуть-чуть до полной победы!',
      tone: 'happy',
      celebrate: true,
    };
  }
  if (ratio >= 0.4) {
    return {
      cat: 'catCheer',
      title: 'Хороший старт!',
      message:
        'Котик верит в тебя. Половина дела сделана — продолжай в том же духе, у тебя получается!',
      tone: 'cheer',
      celebrate: false,
    };
  }
  return {
    cat: 'catSupport',
    title: 'Главное — ты начала',
    message:
      'Котик тебя обнимает. Не всё получилось в этот раз, и это нормально. Новый месяц — новый шанс!',
    tone: 'support',
    celebrate: false,
  };
}

export function CatResultCard({
  ratio,
  reachedGoals,
  totalGoals,
}: CatResultCardProps) {
  const mood = pickMood(ratio, reachedGoals, totalGoals);

  return (
    <div className={`${styles.card} ${styles[mood.tone]}`}>
      {mood.celebrate && (
        <>
          <Icon name="confetti" size={40} decorative className={styles.confettiLeft} />
          <Icon name="confetti" size={40} decorative className={styles.confettiRight} />
        </>
      )}
      <div className={styles.cat}>
        <Icon name={mood.cat} size={96} decorative />
      </div>
      <h3 className={styles.title}>{mood.title}</h3>
      <p className={styles.message}>{mood.message}</p>
      <div className={styles.paws} aria-hidden="true">
        <Icon name="paw" size={18} decorative />
        <Icon name="paw" size={18} decorative />
        <Icon name="paw" size={18} decorative />
      </div>
    </div>
  );
}
