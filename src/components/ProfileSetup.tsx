import { useState } from 'react';
import { Icon } from './Icon';
import styles from './ProfileSetup.module.css';

interface ProfileSetupProps {
  nickname: string;
  height: number | null;
  weight: number | null;
  onSave: (height: number, weight: number) => void;
  onNext: () => void;
}

function toInputValue(n: number | null): string {
  return n === null || Number.isNaN(n) ? '' : String(n);
}

export function ProfileSetup({
  nickname,
  height,
  weight,
  onSave,
  onNext,
}: ProfileSetupProps) {
  const [heightInput, setHeightInput] = useState(toInputValue(height));
  const [weightInput, setWeightInput] = useState(toInputValue(weight));
  const [errors, setErrors] = useState<{ height?: string; weight?: string }>({});
  const [saved, setSaved] = useState(false);

  const validate = () => {
    const next: { height?: string; weight?: string } = {};
    const h = Number(heightInput.replace(',', '.'));
    const w = Number(weightInput.replace(',', '.'));

    if (!heightInput.trim() || Number.isNaN(h) || h <= 0) {
      next.height = 'Рост должен быть положительным числом';
    } else if (h > 260) {
      next.height = 'Проверь рост — кажется, слишком много';
    }

    if (!weightInput.trim() || Number.isNaN(w) || w <= 0) {
      next.weight = 'Вес должен быть положительным числом';
    } else if (w > 400) {
      next.weight = 'Проверь вес — кажется, слишком много';
    }

    setErrors(next);
    return Object.keys(next).length === 0 ? { h, w } : null;
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    const result = validate();
    if (!result) {
      setSaved(false);
      return;
    }
    onSave(result.h, result.w);
    setSaved(true);
  };

  const bmi =
    height && weight ? weight / Math.pow(height / 100, 2) : null;

  return (
    <section className={styles.card}>
      <div className={styles.head}>
        <span className={styles.badge}>
          <Icon name="profile" size={16} decorative />
          Профиль
        </span>
        <h2 className={styles.title}>Расскажи немного о себе, {nickname}</h2>
        <p>Эти данные помогут отслеживать твой путь. Всё хранится только у тебя.</p>
      </div>

      <form className={styles.form} onSubmit={handleSave} noValidate>
        <div className={styles.row}>
          <div className={styles.group}>
            <label className={styles.label} htmlFor="height">
              Рост, см
            </label>
            <input
              id="height"
              className={styles.input}
              type="number"
              inputMode="decimal"
              min="1"
              placeholder="165"
              value={heightInput}
              onChange={(e) => {
                setHeightInput(e.target.value);
                setSaved(false);
                if (errors.height) setErrors((p) => ({ ...p, height: undefined }));
              }}
            />
            {errors.height && <div className="field-error">{errors.height}</div>}
          </div>

          <div className={styles.group}>
            <label className={styles.label} htmlFor="weight">
              Вес, кг
            </label>
            <input
              id="weight"
              className={styles.input}
              type="number"
              inputMode="decimal"
              min="1"
              placeholder="58"
              value={weightInput}
              onChange={(e) => {
                setWeightInput(e.target.value);
                setSaved(false);
                if (errors.weight) setErrors((p) => ({ ...p, weight: undefined }));
              }}
            />
            {errors.weight && <div className="field-error">{errors.weight}</div>}
          </div>
        </div>

        {bmi && (
          <div className={styles.bmi}>
            Твой ИМТ сейчас: <strong>{bmi.toFixed(1)}</strong>
          </div>
        )}

        <div className={styles.actions}>
          <button type="submit" className="btn btn-primary">
            Сохранить профиль
          </button>
          <button type="button" className="btn btn-accent" onClick={onNext}>
            <Icon name="habits" size={18} decorative />
            Выбрать привычки
          </button>
        </div>

        {saved && (
          <div className={styles.saved} role="status">
            <Icon name="heart" size={18} decorative />
            Профиль сохранён! Можно переходить к привычкам.
          </div>
        )}
      </form>
    </section>
  );
}
