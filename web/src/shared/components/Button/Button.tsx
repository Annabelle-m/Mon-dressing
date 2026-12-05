import type { ButtonHTMLAttributes } from 'react';
import { TEXTS } from '@/core/constants/texts';
import { cx } from '@/core/utils/cx';
import { Icon } from '../Icon/Icon';
import type { IconName } from '../Icon/icons';
import styles from './Button.module.css';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'dangerGhost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  icon?: IconName;
  loading?: boolean;
  fullWidth?: boolean;
}

export function Button({ variant = 'primary', icon, loading = false, fullWidth = false, children, disabled, className, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      className={cx(styles.button, styles[variant], fullWidth && styles.fullWidth, className)}
      disabled={disabled || loading}
      {...rest}
    >
      {icon && !loading && <Icon name={icon} size={20} />}
      {loading ? TEXTS.common.loading : children}
    </button>
  );
}
