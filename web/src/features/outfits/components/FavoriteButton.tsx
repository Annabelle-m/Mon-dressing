import { Icon } from '@/shared/components/Icon/Icon';
import { screenHeaderStyles } from '@/shared/components/ScreenHeader/ScreenHeader';
import { cx } from '@/core/utils/cx';

interface FavoriteButtonProps {
  active: boolean;
  onClick: () => void;
  label: string;
}

export const FavoriteButton = ({ active, onClick, label }: FavoriteButtonProps) => (
  <button type="button" className={cx(screenHeaderStyles.iconButton, !active && screenHeaderStyles.plain)} onClick={onClick} aria-label={label} aria-pressed={active}>
    <Icon name="heart" filled={active} />
  </button>
);
