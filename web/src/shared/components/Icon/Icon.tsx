import { ICON_PATHS, type IconName } from './icons';

const VIEWBOX = '0 0 24 24';
const DEFAULT_SIZE = 24;
const STROKE_WIDTH = 1.6;

interface IconProps {
  name: IconName;
  size?: number;
  filled?: boolean;
}

export function Icon({ name, size = DEFAULT_SIZE, filled = false }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={VIEWBOX}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={STROKE_WIDTH}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}
