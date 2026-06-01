import { useState } from 'react';
import { Icon } from './Icon';
import styles from './NicknameScreen.module.css';

interface NicknameScreenProps {
  /** Список уже существующих псевдонимов (для подсказки) */
  knownNicknames: string[];
  /** true, если введённый псевдоним уже есть в хранилище */
  onStart: (nickname: string) => void;
  /** Проверка существования пользователя по псевдониму */
  checkExists: (nickname: string) => boolean;
}

export function NicknameScreen({
  knownNicknames,
  onStart,
  checkExists,
}: NicknameScreenProps) {
  const [value, setValue] = useState('');
  const [error, setError] = useState<string | null>(null);

  const trimmed = value.trim();
  const exists = trimmed.length > 0 && checkExists(trimmed);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!trimmed) {
      setError('Пожалуйста, введи псевдоним, чтобы начать');
      return;
    }
    setError(null);
    onStart(trimmed);
  };

  return (
    <section className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.cats} aria-hidden="true">
          <Icon name="catCheer" size={54} decorative />
          <Icon name="profile" size={54} decorative />
          <Icon name="catHappy" size={54} decorative />
        </div>
        <h2 className={styles.heading}>Привет! Как тебя называть?</h2>
        <p className={styles.lead}>
          Введи псевдоним — под ним сохранится вся твоя история привычек.
          Вернёшься позже и продолжишь с того же места.
        </p>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <label className={styles.label} htmlFor="nickname">
            Твой псевдоним
          </label>
          <input
            id="nickname"
            className={styles.input}
            type="text"
            placeholder="Например, Солнышко"
            value={value}
            autoFocus
            onChange={(e) => {
              setValue(e.target.value);
              if (error) setError(null);
            }}
          />
          {error && <div className="field-error">{error}</div>}

          {exists && (
            <div className={styles.hintFound}>
              <Icon name="habits" size={18} decorative />
              Мы тебя помним! Загрузим сохранённый прогресс.
            </div>
          )}

          <button type="submit" className="btn btn-primary">
            <Icon name="rocket" size={20} decorative />
            Начать
          </button>
        </form>

        {knownNicknames.length > 0 && (
          <div className={styles.recent}>
            <span className={styles.recentLabel}>Недавние:</span>
            <div className={styles.chips}>
              {knownNicknames.map((name) => (
                <button
                  key={name}
                  type="button"
                  className={styles.chip}
                  onClick={() => onStart(name)}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
