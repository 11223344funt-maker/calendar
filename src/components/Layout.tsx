import type { ReactNode } from 'react';
import type { Screen } from '../types';
import type { IconName } from '../icons';
import { Icon } from './Icon';
import styles from './Layout.module.css';

interface StepInfo {
  id: Screen;
  label: string;
  icon: IconName;
}

const STEPS: StepInfo[] = [
  { id: 'profile', label: 'Профиль', icon: 'profile' },
  { id: 'habits', label: 'Привычки', icon: 'habits' },
  { id: 'calendar', label: 'Календарь', icon: 'calendar' },
  { id: 'summary', label: 'Итоги', icon: 'trophy' },
];

interface LayoutProps {
  nickname?: string;
  current: Screen;
  onNavigate?: (screen: Screen) => void;
  onChangeUser?: () => void;
  children: ReactNode;
}

export function Layout({
  nickname,
  current,
  onNavigate,
  onChangeUser,
  children,
}: LayoutProps) {
  const showNav = current !== 'nickname';
  const activeIndex = STEPS.findIndex((s) => s.id === current);

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <span className={styles.logo}>
            <Icon name="paw" size={38} decorative />
          </span>
          <div>
            <h1 className={styles.title}>Календарь привычек</h1>
            <p className={styles.subtitle}>Маленькие шаги — большие перемены</p>
          </div>
        </div>

        {showNav && nickname && (
          <div className={styles.userChip}>
            <span className={styles.userName}>{nickname}</span>
            {onChangeUser && (
              <button
                type="button"
                className={styles.changeUser}
                onClick={onChangeUser}
              >
                Сменить
              </button>
            )}
          </div>
        )}
      </header>

      {showNav && onNavigate && (
        <nav className={styles.stepper} aria-label="Навигация по разделам">
          {STEPS.map((step, index) => {
            const isActive = step.id === current;
            const isDone = index < activeIndex;
            return (
              <button
                key={step.id}
                type="button"
                className={`${styles.step} ${isActive ? styles.stepActive : ''} ${
                  isDone ? styles.stepDone : ''
                }`}
                onClick={() => onNavigate(step.id)}
                aria-current={isActive ? 'step' : undefined}
              >
                <span className={styles.stepEmoji}>
                  <Icon name={step.icon} size={24} decorative />
                </span>
                <span className={styles.stepLabel}>{step.label}</span>
              </button>
            );
          })}
        </nav>
      )}

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <span className={styles.footerLine}>
          <Icon name="heart" size={16} decorative className={styles.footerHeart} />
          Сделано с заботой о тебе. Прогресс хранится на твоём устройстве.
        </span>
        <span className={styles.footerCredit}>
          Иконки —{' '}
          <a
            href="https://www.flaticon.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Flaticon
          </a>
        </span>
      </footer>
    </div>
  );
}
