import { useState } from 'react';
import type { Habit } from '../types';
import type { IconName } from '../icons';
import { PRESET_HABITS } from '../data/presetHabits';
import { Icon } from './Icon';
import styles from './HabitSetup.module.css';

interface HabitSetupProps {
  monthLabel: string;
  habits: Habit[];
  onSave: (habits: Habit[]) => void;
  onGoToCalendar: () => void;
}

function makeId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `h-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Иконки, которые можно выбрать для своей привычки */
const CUSTOM_ICONS: IconName[] = [
  'custom',
  'heart',
  'water',
  'book',
  'running',
  'meditation',
  'vitamins',
  'catHappy',
];

export function HabitSetup({
  monthLabel,
  habits,
  onSave,
  onGoToCalendar,
}: HabitSetupProps) {
  const [selected, setSelected] = useState<Habit[]>(habits);
  const [customName, setCustomName] = useState('');
  const [customIcon, setCustomIcon] = useState<IconName>('custom');
  const [customGoal, setCustomGoal] = useState('15');
  const [customError, setCustomError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const isPresetSelected = (name: string) =>
    selected.some((h) => h.name === name);

  const togglePreset = (name: string, icon: IconName, defaultGoal: number) => {
    setSaved(false);
    setSelected((prev) => {
      if (prev.some((h) => h.name === name)) {
        return prev.filter((h) => h.name !== name);
      }
      return [...prev, { id: makeId(), name, icon, goal: defaultGoal }];
    });
  };

  const updateGoal = (id: string, raw: string) => {
    setSaved(false);
    const value = Math.max(1, Math.round(Number(raw) || 0));
    setSelected((prev) =>
      prev.map((h) => (h.id === id ? { ...h, goal: value } : h)),
    );
  };

  const addCustom = () => {
    const name = customName.trim();
    if (!name) {
      setCustomError('Название привычки не может быть пустым');
      return;
    }
    if (selected.some((h) => h.name.toLowerCase() === name.toLowerCase())) {
      setCustomError('Такая привычка уже добавлена');
      return;
    }
    const goal = Math.round(Number(customGoal));
    if (!goal || goal <= 0) {
      setCustomError('Цель должна быть положительным числом');
      return;
    }
    setSelected((prev) => [
      ...prev,
      { id: makeId(), name, icon: customIcon, goal },
    ]);
    setCustomName('');
    setCustomIcon('custom');
    setCustomGoal('15');
    setCustomError(null);
    setSaved(false);
  };

  const removeHabit = (id: string) => {
    setSaved(false);
    setSelected((prev) => prev.filter((h) => h.id !== id));
  };

  const handleSave = () => {
    onSave(selected);
    setSaved(true);
  };

  const goalsValid = selected.every((h) => h.goal > 0);

  return (
    <section className={styles.wrapper}>
      <div className={styles.head}>
        <span className={styles.badge}>
          <Icon name="habits" size={16} decorative />
          Привычки на {monthLabel}
        </span>
        <h2 className={styles.title}>Выбери, что хочешь отслеживать</h2>
        <p>
          Нажми на привычку, чтобы добавить её. Затем задай цель — сколько раз
          за месяц ты хочешь её выполнить.
        </p>
      </div>

      <div className={styles.presets}>
        {PRESET_HABITS.map((preset) => {
          const active = isPresetSelected(preset.name);
          return (
            <button
              key={preset.name}
              type="button"
              className={`${styles.preset} ${active ? styles.presetActive : ''}`}
              onClick={() =>
                togglePreset(preset.name, preset.icon, preset.defaultGoal)
              }
              aria-pressed={active}
            >
              <span className={styles.presetEmoji}>
                <Icon name={preset.icon} size={30} decorative />
              </span>
              <span className={styles.presetName}>{preset.name}</span>
              <span className={styles.presetCheck}>{active ? '✓' : '+'}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.customBox}>
        <h3 className={styles.subTitle}>Добавить свою привычку</h3>
        <div className={styles.iconPicker}>
          {CUSTOM_ICONS.map((name) => (
            <button
              key={name}
              type="button"
              className={`${styles.iconChoice} ${
                customIcon === name ? styles.iconChoiceActive : ''
              }`}
              aria-label={`Иконка: ${name}`}
              aria-pressed={customIcon === name}
              onClick={() => setCustomIcon(name)}
            >
              <Icon name={name} size={24} decorative />
            </button>
          ))}
        </div>
        <div className={styles.customForm}>
          <input
            className={`${styles.input} ${styles.nameInput}`}
            placeholder="Например, пить чай без сахара"
            value={customName}
            onChange={(e) => {
              setCustomName(e.target.value);
              if (customError) setCustomError(null);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addCustom();
              }
            }}
          />
          <input
            className={`${styles.input} ${styles.goalInput}`}
            type="number"
            min="1"
            aria-label="Цель на месяц"
            value={customGoal}
            onChange={(e) => {
              setCustomGoal(e.target.value);
              if (customError) setCustomError(null);
            }}
          />
          <button type="button" className="btn btn-ghost" onClick={addCustom}>
            Добавить свою привычку
          </button>
        </div>
        {customError && <div className="field-error">{customError}</div>}
      </div>

      <div className={styles.selectedBox}>
        <h3 className={styles.subTitle}>
          Выбрано на месяц: {selected.length}
        </h3>
        {selected.length === 0 ? (
          <p className={styles.empty}>
            Пока ничего не выбрано. Выбери привычки выше.
          </p>
        ) : (
          <ul className={styles.selectedList}>
            {selected.map((habit) => (
              <li key={habit.id} className={styles.selectedItem}>
                <span className={styles.selEmoji}>
                  <Icon name={habit.icon} size={28} decorative />
                </span>
                <span className={styles.selName}>{habit.name}</span>
                <label className={styles.goalLabel}>
                  Цель:
                  <input
                    className={styles.goalEdit}
                    type="number"
                    min="1"
                    value={habit.goal}
                    onChange={(e) => updateGoal(habit.id, e.target.value)}
                  />
                  раз/мес
                </label>
                <button
                  type="button"
                  className={styles.remove}
                  aria-label={`Убрать ${habit.name}`}
                  onClick={() => removeHabit(habit.id)}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleSave}
          disabled={selected.length === 0 || !goalsValid}
        >
          Сохранить привычки
        </button>
        <button
          type="button"
          className="btn btn-accent"
          onClick={() => {
            handleSave();
            onGoToCalendar();
          }}
          disabled={selected.length === 0 || !goalsValid}
        >
          <Icon name="calendar" size={18} decorative />
          Перейти к календарю
        </button>
      </div>

      {saved && (
        <div className={styles.saved} role="status">
          <Icon name="heart" size={18} decorative />
          Привычки сохранены на {monthLabel}!
        </div>
      )}
    </section>
  );
}
