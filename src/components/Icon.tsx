import { ICONS, ICON_LABELS, type IconName } from '../icons';

interface IconProps {
  name: IconName;
  size?: number;
  /** Переопределить alt; по умолчанию берётся из ICON_LABELS */
  alt?: string;
  className?: string;
  /** Декоративная иконка — скрыть от скринридеров */
  decorative?: boolean;
}

export function Icon({ name, size = 28, alt, className, decorative }: IconProps) {
  return (
    <img
      src={ICONS[name]}
      width={size}
      height={size}
      alt={decorative ? '' : (alt ?? ICON_LABELS[name])}
      aria-hidden={decorative || undefined}
      className={className}
      draggable={false}
      style={{ objectFit: 'contain', display: 'inline-block', flexShrink: 0 }}
    />
  );
}
