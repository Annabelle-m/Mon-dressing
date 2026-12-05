import { Icon } from '@/shared/components/Icon/Icon';
import { screenHeaderStyles } from '@/shared/components/ScreenHeader/ScreenHeader';
import { cx } from '@/core/utils/cx';

interface DislikeButtonProps {
  onClick: () => void;
  label: string;
  disabled?: boolean;
}

export const DislikeButton = ({ onClick, label, disabled = false }: DislikeButtonProps) => (
  <button type="button" className={cx(screenHeaderStyles.iconButton, screenHeaderStyles.plain)} onClick={onClick} disabled={disabled} aria-label={label}>
    <Icon name="thumbDown" />
  </button>
);
